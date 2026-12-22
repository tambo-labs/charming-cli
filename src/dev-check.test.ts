import { spawn } from 'node:child_process';
import { existsSync } from 'node:fs';
import { mkdtemp, writeFile } from 'node:fs/promises';
import { tmpdir } from 'node:os';
import { join } from 'node:path';

import { afterAll, describe, expect, test } from 'vitest';

import { checkApp, recordProcessFailures } from './dev-check.js';
import { startDevServer } from './dev.js';

const originalFetch = globalThis.fetch;
const vendoredDevHost = join(import.meta.dirname, '..', 'vendor', 'dev-host.js');

const CHECK_MODULE = `export const manifest = {
  $schema: 'https://charm.ing/schema/app-manifest/2026-10-16.json',
  id: 'in-process-dev',
  meta: { name: 'In-process dev' },
  capabilities: { imports: ['charming:storage/kv@1.0'] },
};
export const routes = [
  {
    op: 'boom',
    method: 'POST',
    handler: () => {
      throw new Error('server exploded');
    },
  },
  {
    op: 'later',
    method: 'POST',
    handler: () => {
      setTimeout(() => {
        throw new Error('host exploded');
      }, 0);
      return { ok: true };
    },
  },
  {
    op: 'laterReject',
    method: 'POST',
    handler: () => {
      setTimeout(() => {
        void Promise.reject(new Error('host rejected'));
      }, 0);
      return { ok: true };
    },
  },
  {
    op: 'slow',
    method: 'POST',
    handler: async () => {
      await new Promise((resolve) => setTimeout(resolve, 6_000));
      return { ok: true };
    },
  },
  {
    op: 'poll',
    method: 'POST',
    handler: async () => {
      await new Promise((resolve) => setTimeout(resolve, 400));
      return { ok: true };
    },
  },
  {
    op: 'wrongShape',
    method: 'POST',
    outputSchema: { type: 'object', properties: { count: { type: 'number' } }, required: ['count'] },
    handler: () => ({ count: 'many' }),
  },
  {
    op: 'visit',
    method: 'GET',
    handler: async (_input, { env }) => {
      const visits = ((await env.storage.get('visits')) ?? 0) + 1;
      await env.storage.put('visits', visits);
      return { visits, label: 'first' };
    },
  },
];
`;

afterAll(() => {
  globalThis.fetch = originalFetch;
});

async function runCheck(ui: string, clicks: string[] = [], runOp: string[] = []) {
  const directory = await mkdtemp(join(tmpdir(), 'charming-dev-check-'));
  await writeFile(join(directory, 'module.js'), CHECK_MODULE);
  await writeFile(join(directory, 'ui.js'), ui);
  await writeFile(join(directory, 'styles.css'), 'body { color: teal; }');
  const logLines: string[] = [];
  const failures = recordProcessFailures();
  let server: Awaited<ReturnType<typeof startDevServer>> | undefined;
  try {
    server = await startDevServer({
      directory,
      host: '127.0.0.1',
      port: 0,
      log: (line) => logLines.push(line),
      runOp,
    });
    return await checkApp(server, { clicks, logLines, failures });
  } finally {
    failures.stop();
    await server?.close();
  }
}

// These checks never raise process-wide uncaught exceptions or unhandled rejections,
// so they can overlap their happy-dom settle waits safely.
describe.skipIf(!existsSync(vendoredDevHost)).concurrent('--check', () => {
  test('counts --run-op boom and wrongShape failures at startup as operation errors', async () => {
    const report = await runCheck(
      "document.querySelector('#app').innerHTML = '<p>x</p>';",
      [],
      ['boom', 'wrongShape'],
    );

    expect(report.ok).toBe(false);
    expect(report.errors).toContainEqual({
      source: 'operation',
      message: expect.stringMatching(/^operation_failed for /),
    });
    expect(report.errors).toContainEqual({
      source: 'operation',
      message: expect.stringMatching(/^invalid_output for op wrongShape: /),
    });
  });

  test('reports ui operation failures, schema violations, error events, console errors, and runtime throws', async () => {
    const report = await runCheck(
      `document.querySelector('#app').innerHTML = '<p>x</p>';
window.charming.api('in-process-dev').boom().catch(() => {});
window.charming.api('in-process-dev').wrongShape().catch(() => {});
window.dispatchEvent(new ErrorEvent('error', { message: 'script error in ui.js' }));
console.error('logged failure');
throw new Error('ui exploded');`,
    );

    expect(report.ok).toBe(false);
    expect(report.errors).toContainEqual({
      source: 'operation',
      message: expect.stringMatching(/^operation_failed for /),
    });
    expect(report.errors).toContainEqual({
      source: 'operation',
      message: expect.stringMatching(/^invalid_output for op wrongShape: /),
    });
    expect(report.errors).toContainEqual({
      source: 'runtime',
      message: expect.stringMatching(/^browser diag\/report: .*ui exploded/),
    });
    expect(report.errors).toContainEqual({ source: 'page', message: 'script error in ui.js' });
    expect(report.errors).toContainEqual({ source: 'page', message: 'logged failure' });
    expect(report.errors.map((error) => error.message)).not.toContain('undefined');
  });

  test('fails a check that ends with an operation still running', async () => {
    const report = await runCheck(
      "document.querySelector('#app').innerHTML = '<p>x</p>'; window.charming.api('in-process-dev').slow().catch(() => {});",
    );

    expect(report.ok).toBe(false);
    expect(report.errors).toContainEqual({
      source: 'operation',
      message: expect.stringMatching(/\/api\/slow was still running when the check ended/),
    });
  }, 20_000);

  test('clicks in order and reports malformed and unmatched selectors without stopping', async () => {
    const report = await runCheck(
      "document.querySelector('#app').innerHTML = '<button id=\"go\">Go</button>'; document.querySelector('#go').onclick = () => { document.querySelector('#go').textContent = 'Gone'; };",
      ['button[', '#go', '#missing'],
    );

    expect(report.render.empty).toBe(false);
    expect(report.clicks).toEqual([
      { selector: 'button[', ok: false, message: expect.stringMatching(/^Invalid selector: /) },
      { selector: '#go', ok: true },
      { selector: '#missing', ok: false, message: 'No element matches the selector.' },
    ]);
    expect(report.ok).toBe(false);
  });

  test('waits for an async click handler before the next click, and for a late operation failure', async () => {
    const report = await runCheck(
      `document.querySelector('#app').innerHTML = '<button id="go">Go</button>';
document.querySelector('#go').onclick = async () => {
  await new Promise((resolve) => setTimeout(resolve, 600));
  const { visits } = await window.charming.api('in-process-dev').visit();
  document.querySelector('#app').innerHTML = '<button id="next">' + visits + '</button>';
  document.querySelector('#next').onclick = () => {
    setTimeout(() => window.charming.api('in-process-dev').boom().catch(() => {}), 600);
  };
};`,
      ['#go', '#next'],
    );

    expect(report.clicks).toEqual([
      { selector: '#go', ok: true },
      { selector: '#next', ok: true },
    ]);
    expect(report.errors.some((error) => error.source === 'operation')).toBe(true);
  });

  test('waits for an operation the page calls after it renders, with no clicks', async () => {
    const report = await runCheck(
      "document.querySelector('#app').innerHTML = '<p>x</p>'; setTimeout(() => window.charming.api('in-process-dev').boom().catch(() => {}), 300);",
    );

    expect(report.ok).toBe(false);
    expect(report.errors.some((error) => error.source === 'operation')).toBe(true);
  });

  test('answers an image, frame, fetch, XHR, sync XHR, or beacon to another origin without reaching it', async () => {
    const pagePaths = ['/img.png', '/frame', '/fetch', '/xhr', '/sync', '/beacon'];
    const sentinel = spawn(process.execPath, [
      '-e',
      `const paths = new Set(${JSON.stringify(pagePaths)});
require('node:http').createServer((request, response) => {
  if (paths.has(request.url)) process.stdout.write('reached ' + request.url + '\\n');
  response.end('ok');
}).listen(0, '127.0.0.1', function () { process.stdout.write('port ' + this.address().port + '\\n'); });`,
    ]);
    let output = '';
    sentinel.stdout.setEncoding('utf8').on('data', (chunk: string) => (output += chunk));
    try {
      const port = await new Promise<string>((resolve, reject) => {
        sentinel.stdout.on('data', () => {
          const match = /port (\d+)\n/.exec(output);
          if (match) resolve(match[1]);
        });
        sentinel.on('exit', (code) => reject(new Error(`The sentinel exited with ${code}`)));
      });
      const elsewhere = `http://127.0.0.1:${port}`;
      const report = await runCheck(
        `document.querySelector('#app').innerHTML = '<p>x</p><img src="${elsewhere}/img.png"><iframe src="${elsewhere}/frame"></iframe>';
fetch('${elsewhere}/fetch').catch(() => {});
const xhr = new XMLHttpRequest(); xhr.open('GET', '${elsewhere}/xhr'); xhr.send();
const sync = new XMLHttpRequest(); sync.open('GET', '${elsewhere}/sync', false); sync.send();
if (navigator.sendBeacon) navigator.sendBeacon('${elsewhere}/beacon', 'x');`,
      );

      expect(report.render.empty).toBe(false);
      expect(report.errors.filter((error) => error.message.includes('/sync'))).toEqual([]);
      expect(output).not.toContain('reached');
    } finally {
      sentinel.kill();
    }
  });

  test('settles promptly after a request to the dev server that the page aborts', async () => {
    const started = performance.now();
    const report = await runCheck(
      `document.querySelector('#app').innerHTML = '<button id="go">Go</button>';
setTimeout(() => {}, 10_000);
const controller = new AbortController();
fetch(location.origin + '/app/in-process-dev/api/visit', { signal: controller.signal }).catch(() => {});
controller.abort();`,
    );

    expect(report.ok).toBe(true);
    expect(performance.now() - started).toBeLessThan(4_500);
  });

  test('passes an App that renders, runs operations, and reports embed-breakers without failing', async () => {
    const report = await runCheck(
      `window.charming.api('in-process-dev').visit().then((r) => {
  document.querySelector('#app').innerHTML = '<p id="n">' + r.visits + '</p><a href="https://x.test" target="_blank">x</a>';
});
if (false) confirm('?');`,
    );

    expect(report).toMatchObject({ ok: true, render: { empty: false }, errors: [] });
    expect(report.findings.map((finding) => finding.rule).sort()).toEqual([
      'blocking-dialog',
      'new-tab-link',
      'new-tab-link',
    ]);
  });

  test('passes an App that polls an operation on an interval', async () => {
    const report = await runCheck(
      `const api = window.charming.api('in-process-dev');
let polls = 0;
document.querySelector('#app').innerHTML = '<p id="n">0</p>';
setInterval(() => api.poll().then(() => { document.querySelector('#n').textContent = String(++polls); }), 300);`,
    );

    expect(report).toMatchObject({ ok: true, render: { empty: false }, errors: [], findings: [] });
  }, 20_000);

  test('fails an App that renders nothing', async () => {
    const report = await runCheck('void 0;');

    expect(report.ok).toBe(false);
    expect(report.render.empty).toBe(true);
  });
});

// These checks intentionally emit process-level uncaughtException / unhandledRejection
// events, so they run sequentially after the concurrent checks finish.
describe.skipIf(!existsSync(vendoredDevHost))('--check process failure isolation', () => {
  test('reports uncaught exceptions and unhandled rejections from server code as host errors', async () => {
    const uncaught = process.listeners('uncaughtException');
    const rejected = process.listeners('unhandledRejection');
    process.removeAllListeners('uncaughtException');
    process.removeAllListeners('unhandledRejection');
    try {
      const report = await runCheck(
        `document.querySelector('#app').innerHTML = '<p>x</p>';
window.charming.api('in-process-dev').later();
window.charming.api('in-process-dev').laterReject();`,
      );

      expect(report.ok).toBe(false);
      expect(report.errors).toContainEqual({ source: 'host', message: 'host exploded' });
      expect(report.errors).toContainEqual({ source: 'host', message: 'host rejected' });
    } finally {
      for (const listener of uncaught) process.on('uncaughtException', listener);
      for (const listener of rejected) process.on('unhandledRejection', listener);
    }
  });

  test('reports rejected click handlers and happy-dom page errors as page errors', async () => {
    const report = await runCheck(
      `document.querySelector('#app').innerHTML = '<button id="reject">Reject</button><button id="query">Query</button><button id="abort">Abort</button>';
document.querySelector('#reject').onclick = async () => {
  await null;
  throw new Error('click rejected');
};
document.querySelector('#query').onclick = async () => {
  await null;
  document.querySelector('[');
};
document.querySelector('#abort').onclick = async () => {
  const controller = new AbortController();
  const answer = fetch(location.origin + '/app/in-process-dev/api/visit', { signal: controller.signal });
  controller.abort();
  await answer;
};`,
      ['#reject', '#query', '#abort'],
    );

    expect(report.ok).toBe(false);
    expect(report.errors).toEqual([
      { source: 'page', message: 'click rejected' },
      { source: 'page', message: expect.stringContaining('is not a valid selector') },
      { source: 'page', message: expect.stringContaining('aborted') },
    ]);
  });
});
