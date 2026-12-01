// CRUD template UI. Rename the api() argument to match manifest.id, then
// adapt the markup and fields to the app's real data model.

const api = window.charming.api('my-app');

let items = [];
let shellReady = false;

function escapeHtml(value) {
  return String(value).replace(
    /[&<>"']/g,
    (char) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[char],
  );
}

async function refresh() {
  items = await api.list({});
  render();
}

// The stable shell keeps the toast and active input intact across refreshes.
function ensureShell() {
  if (shellReady) return;
  const app = document.querySelector('#app');
  app.innerHTML = `
    <div class="min-h-screen bg-stone-50">
      <div id="app-content"></div>
      <div id="toast" role="status" class="hidden fixed bottom-6 left-1/2 -translate-x-1/2 bg-stone-900 text-white text-sm rounded-md px-4 py-2 flex items-center gap-3"></div>
    </div>
  `;
  shellReady = true;
}

function render() {
  ensureShell();
  const content = document.querySelector('#app-content');

  const input = content.querySelector('#add-input');
  const draft = input?.value ?? '';
  const focused =
    document.activeElement === input ? { selectionStart: input.selectionStart } : null;

  content.innerHTML = `
    <header class="sticky top-0 bg-stone-50/90 backdrop-blur border-b border-stone-200 px-6 py-4">
      <h1 class="text-lg font-semibold text-stone-900">My App</h1>
      <p class="text-sm text-stone-500">${items.length} item${items.length === 1 ? '' : 's'}</p>
    </header>
    <main class="px-6 py-6">
      <form id="add-form" class="flex gap-2 mb-6">
        <input
          id="add-input"
          type="text"
          placeholder="Add an item"
          class="flex-1 rounded-md border border-stone-200 px-3 py-2 text-sm"
        />
        <button
          type="submit"
          class="rounded-md bg-sky-600 text-white text-sm font-semibold px-4 py-2"
        >
          Add
        </button>
      </form>
      <ul class="space-y-2">
        ${items
          .map(
            (item) => `
          <li
            data-id="${escapeHtml(item.id)}"
            class="flex items-center gap-3 bg-white border border-stone-200 rounded-md px-4 py-3"
          >
            <input type="checkbox" class="toggle" ${item.done ? 'checked' : ''} />
            <span class="flex-1 text-sm ${item.done ? 'line-through text-stone-400' : 'text-stone-900'}">
              ${escapeHtml(item.text)}
            </span>
            <button class="remove text-sm text-stone-400 hover:text-red-600">Remove</button>
          </li>
        `,
          )
          .join('')}
      </ul>
    </main>
  `;
  bind();

  const restored = content.querySelector('#add-input');
  restored.value = draft;
  if (focused) {
    restored.focus();
    restored.setSelectionRange(focused.selectionStart, focused.selectionStart);
  }
}

function bind() {
  const content = document.querySelector('#app-content');

  content.querySelector('#add-form').addEventListener('submit', (event) => {
    event.preventDefault();
    const input = content.querySelector('#add-input');
    const text = input.value.trim();
    if (!text) return;
    input.value = '';
    save(
      () => api.add({ text }),
      () => {
        const draft = document.querySelector('#add-input');
        if (!draft.value) draft.value = text;
      },
    );
  });

  content.querySelectorAll('li').forEach((row) => {
    const id = row.dataset.id;

    row.querySelector('.toggle').addEventListener('change', () => {
      save(() => api.toggle({ id }));
    });

    row.querySelector('.remove').addEventListener('click', () => {
      const removed = items.find((item) => item.id === id);
      items = items.filter((item) => item.id !== id);
      render();
      save(async () => {
        await api.remove({ id });
        showUndoToast(removed);
      });
    });
  });
}

// A failed save says so, then reloads the list so the page matches what was stored.
function save(change, onFailure) {
  change()
    .catch(() => {
      onFailure?.();
      showMessage("Couldn't save that change. Try again.");
    })
    .then(reload);
}

let toastTimer;

function showToast() {
  const toast = document.querySelector('#toast');
  toast.classList.remove('hidden');
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => toast.classList.add('hidden'), 6000);
}

function showMessage(text) {
  document.querySelector('#toast').textContent = text;
  showToast();
}

function showUndoToast(removedItem) {
  const toast = document.querySelector('#toast');
  toast.innerHTML = `
    <span>Removed</span>
    <button class="font-semibold underline" id="undo">Undo</button>
  `;
  showToast();

  toast.querySelector('#undo').addEventListener('click', () => {
    toast.classList.add('hidden');
    save(() => api.restore({ item: removedItem }));
  });
}

function reload() {
  refresh().catch(() => showMessage("Couldn't load your latest data."));
}

reload();

// Refresh from agent or peer changes without replacing the stable shell.
window.charming.onStateChange?.(reload);
