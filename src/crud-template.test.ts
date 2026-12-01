// @vitest-environment happy-dom
import { join } from 'node:path';

import { afterEach, expect, test, vi } from 'vitest';

const templateUi = join(
  import.meta.dirname,
  '..',
  'skills',
  'charming',
  'templates',
  'crud',
  'ui.js',
);

type Item = { id: string; text: string; done: boolean };

async function startTemplate(operations: Record<string, (input: unknown) => Promise<unknown>>) {
  document.body.innerHTML = '<div id="app"></div>';
  Object.assign(window, { charming: { api: () => operations } });
  vi.resetModules();
  await import(templateUi);
  await vi.waitFor(() => expect(document.querySelector('#add-form')).not.toBeNull());
}

afterEach(() => {
  document.body.innerHTML = '';
});

test('a remove the server refuses puts the item back and says the change did not save', async () => {
  const stored: Item[] = [{ id: 'a', text: 'Keep me', done: false }];
  await startTemplate({
    list: () => Promise.resolve(stored),
    remove: () => Promise.reject(new Error('storage_unavailable')),
  });
  await vi.waitFor(() => expect(document.querySelector('li')).not.toBeNull());

  document.querySelector<HTMLButtonElement>('.remove')!.click();

  await vi.waitFor(() => {
    expect(document.querySelector('#toast')!.textContent).toBe(
      "Couldn't save that change. Try again.",
    );
    expect(document.querySelector('li')?.textContent).toContain('Keep me');
  });
});

test('an add the server refuses keeps the typed text', async () => {
  await startTemplate({
    list: () => Promise.resolve([]),
    add: () => Promise.reject(new Error('storage_unavailable')),
  });
  document.querySelector<HTMLInputElement>('#add-input')!.value = 'Draft';

  document.querySelector<HTMLButtonElement>('#add-form button')!.click();

  await vi.waitFor(() =>
    expect(document.querySelector('#toast')!.textContent).toBe(
      "Couldn't save that change. Try again.",
    ),
  );
  expect(document.querySelector<HTMLInputElement>('#add-input')!.value).toBe('Draft');
});

test('a second submit while an add is saving adds nothing', async () => {
  let finish!: (value: unknown) => void;
  const add = vi.fn(() => new Promise((resolve) => (finish = resolve)));
  await startTemplate({ list: () => Promise.resolve([]), add });
  document.querySelector<HTMLInputElement>('#add-input')!.value = 'Once';
  const form = document.querySelector<HTMLFormElement>('#add-form')!;

  form.requestSubmit();
  form.requestSubmit();
  finish({ id: 'a', text: 'Once', done: false });

  await vi.waitFor(() => expect(add).toHaveBeenCalledTimes(1));
  expect(add).toHaveBeenCalledWith({ text: 'Once' });
});
