import { execFile } from 'node:child_process';
import { mkdtemp, readFile, writeFile } from 'node:fs/promises';
import { type IncomingMessage, type Server, type ServerResponse, createServer } from 'node:http';
import { type AddressInfo } from 'node:net';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { promisify } from 'node:util';

import { captureOutput, runCommand as runOclifCommand } from '@oclif/test';
import { describe, expect, test, vi } from 'vitest';

import { directoryOutsideAnyProject, fetchThatWaitsForAbort } from '../test-helpers.js';
import { main } from './cli.js';

const APP_ID = '00000000-0000-4000-8000-000000000001';
const ECHO_DESCRIPTOR = {
  operations: [
    { op: 'echo', method: 'POST', path: '/api/echo', discoveredFrom: ['routes_export'] },
  ],
};

describe('main', () => {
  test('renders generated help for a mutation command', async () => {
    const dispatched = await runOclifCommand('agent-context', process.cwd(), { stripAnsi: true });
    const output = await runBinary(['apps', 'create', '--help']);

    expect(dispatched.error).toBeUndefined();
    expect(output.stdout).toContain('$ charming apps create [DIRECTORY]');
    expect(output.stdout).toContain('--dry-run');
    expect(output.stdout).toContain('--yes');
    expect(output.stderr).toBe('');
  });

  test('discovers team auth and executes bearer and cookie requests outside the source directory', async () => {
    const cwd = await mkdtemp(join(tmpdir(), 'charming-team-cli-'));
    const description = await runBinary(['api', 'describe', 'create-team-invitation'], cwd);
    expect(JSON.parse(description.stdout)).toMatchObject({ security: ['sessionCookie'] });
    expect(JSON.parse(description.stdout).description).toContain(
      'Personal access tokens are not accepted',
    );
    const list = await runBinary(['api', 'describe', 'list-teams'], cwd);
    expect(JSON.parse(list.stdout).security).toEqual(['sessionCookie', 'userToken']);
    const requests: Array<{
      method: string | undefined;
      url: string | undefined;
      authorization: string | undefined;
      cookie: string | undefined;
      body: string;
    }> = [];
    const serve = async (request: IncomingMessage, response: ServerResponse) => {
      let body = '';
      for await (const chunk of request) body += chunk;
      requests.push({
        method: request.method,
        url: request.url,
        authorization: request.headers.authorization,
        cookie: request.headers.cookie,
        body,
      });
      response.writeHead(200, { 'Content-Type': 'application/json' });
      response.end(JSON.stringify({ ok: true, fixture: 'team-result' }));
    };
    const server = createServer((request, response) => {
      serve(request, response).catch((error: unknown) => {
        if (!response.headersSent) response.writeHead(500);
        response.end(String(error));
      });
    });
    await new Promise<void>((resolve) => server.listen(0, '127.0.0.1', resolve));
    try {
      const address = server.address();
      if (!address || typeof address === 'string') throw new Error('Expected a TCP listener.');
      const base = ['--base-url', `http://127.0.0.1:${address.port}`];
      const read = await runBinary(
        [...base, '--token', 'chrm_user_fixture', 'api', 'request', 'list-teams'],
        cwd,
      );
      expect(JSON.parse(read.stdout)).toEqual({ ok: true, fixture: 'team-result' });
      const write = [
        ...base,
        'api',
        'request',
        'update-team-app-defaults',
        '--token',
        'chrm_user_fixture',
        '--param',
        'teamId=team-1',
        '--body',
        '{"templateEnabled":true}',
      ];
      const preview = await runBinary([...write, '--dry-run'], cwd);
      expect(JSON.parse(preview.stdout)).toMatchObject({
        dryRun: true,
        method: 'PATCH',
        body: { templateEnabled: true },
      });
      expect(requests).toHaveLength(1);
      expect(JSON.parse((await runBinary([...write, '--yes'], cwd)).stdout).ok).toBe(true);
      const invite = await runBinary(
        [
          ...base,
          'api',
          'request',
          'create-team-invitation',
          '--param',
          'teamId=team-1',
          '--header',
          'Cookie=better-auth.session_token=fixture-session',
          '--body',
          '{"email":"invitee@charming.test"}',
        ],
        cwd,
      );
      expect(JSON.parse(invite.stdout).ok).toBe(true);
      expect(requests).toEqual([
        {
          method: 'GET',
          url: '/api/v1/teams',
          authorization: 'Bearer chrm_user_fixture',
          cookie: undefined,
          body: '',
        },
        {
          method: 'PATCH',
          url: '/api/v1/teams/team-1/app-defaults',
          authorization: 'Bearer chrm_user_fixture',
          cookie: undefined,
          body: '{"templateEnabled":true}',
        },
        {
          method: 'POST',
          url: '/api/v1/teams/team-1/invitations',
          authorization: undefined,
          cookie: 'better-auth.session_token=fixture-session',
          body: '{"email":"invitee@charming.test"}',
        },
      ]);
      expect(preview.stdout + invite.stdout + invite.stderr).not.toContain('fixture-session');
    } finally {
      await new Promise<void>((resolve, reject) =>
        server.close((error) => (error ? reject(error) : resolve())),
      );
    }
  });

  test('includes the update description in a dry run', async () => {
    const directory = await mkdtemp(join(tmpdir(), 'charming-update-description-'));
    await writeFile(join(directory, 'module.js'), 'export default {};');
    const output = await runBinary([
      'apps',
      'update',
      APP_ID,
      directory,
      '--description',
      'Updated notes.',
      '--dry-run',
    ]);
    expect(JSON.parse(output.stdout).body.description).toBe('Updated notes.');
    expect(output.stderr).toBe('');
  });

  test('sends the update description with the source revision', async () => {
    const directory = await mkdtemp(join(tmpdir(), 'charming-update-description-'));
    await writeFile(join(directory, 'module.js'), 'export default {};');
    const fetchImpl = vi
      .fn<typeof fetch>()
      .mockResolvedValueOnce(
        Response.json({ source: { module: 'old' } }, { headers: { ETag: '"4"' } }),
      )
      .mockResolvedValueOnce(Response.json({ id: 'app-1', revision: 5 }));
    const output = await captureOutput(() =>
      main(
        [
          'apps',
          'update',
          APP_ID,
          directory,
          '--description',
          'Updated notes.',
          '--token',
          'chrm_user_test',
        ],
        { fetchImpl },
      ),
    );
    expect(output.result).toBe(0);
    const request = fetchImpl.mock.calls[1]?.[1];
    if (typeof request?.body !== 'string') throw new Error('Expected a JSON request body.');
    expect(JSON.parse(request.body).description).toBe('Updated notes.');
    expect(new Headers(request?.headers).get('If-Match')).toBe('"4"');
  });

  test('redacts secrets embedded in API errors', async () => {
    const fetchImpl = vi.fn<typeof fetch>().mockResolvedValue(
      Response.json(
        {
          error: {
            kind: 'upstream_error',
            message: 'Rejected Bearer chrm_user_secret-value',
            recovery: { token: 'chrm_app_nested-secret' },
          },
        },
        { status: 500 },
      ),
    );

    const result = await captureOutput(() =>
      main(['apps', 'list', '--token', 'chrm_user_caller'], { fetchImpl }),
    );

    expect(result.result).toBe(5);
    expect(result.stderr).not.toContain('chrm_user_secret');
    expect(result.stderr).not.toContain('chrm_app_nested');
    expect(result.stderr).toContain('[redacted]');
    expect(result.stdout).toBe('');
  });

  test('accepts the existing prefix-positioned global flags', async () => {
    const fetchImpl = vi.fn<typeof fetch>().mockResolvedValue(Response.json({ apps: [] }));

    await expect(
      main(
        ['--base-url', 'https://preview.example', '--token', 'chrm_user_caller', 'apps', 'list'],
        { fetchImpl },
      ),
    ).resolves.toBe(0);

    expect(fetchImpl).toHaveBeenCalledWith(
      'https://preview.example/app',
      expect.objectContaining({ method: 'GET' }),
    );
  });

  test('accepts equals-form repeated request flags', async () => {
    await expect(
      main([
        'api',
        'request',
        'set-app-public',
        '--param=id=app-1',
        '--body={"public":true}',
        '--dry-run',
      ]),
    ).resolves.toBe(0);
  });

  test('apps call --output compact prints single-line JSON', async () => {
    await withJsonServer(ECHO_DESCRIPTOR, async (baseUrl) => {
      const output = await runBinary([
        'apps',
        'call',
        APP_ID,
        'echo',
        '--input',
        '{"a":1}',
        '--output',
        'compact',
        '--base-url',
        baseUrl,
        '--token',
        'chrm_user_test',
        '--dry-run',
      ]);

      expect(output.stdout.trim()).toBe(
        '{"dryRun":true,"method":"POST","path":"/app/00000000-0000-4000-8000-000000000001/api/echo","body":{"a":1}}',
      );
      expect(output.stdout).not.toContain('\n  ');
    });
  });

  test('apps call without --output pretty-prints', async () => {
    await withJsonServer(ECHO_DESCRIPTOR, async (baseUrl) => {
      const output = await runBinary([
        'apps',
        'call',
        APP_ID,
        'echo',
        '--base-url',
        baseUrl,
        '--token',
        'chrm_user_test',
        '--dry-run',
      ]);

      expect(output.stdout).toContain('\n  "dryRun": true');
    });
  });

  test('apps call rejects an app name locally and points to the listed app ID', async () => {
    const fetchImpl = vi.fn<typeof fetch>();
    const result = await captureOutput(() =>
      main(['apps', 'call', 'charming-cli-hello', 'hello', '--token', 'chrm_user_test'], {
        fetchImpl,
      }),
    );

    expect(result.result).toBe(2);
    expect(result.stdout).toBe('');
    expect(result.stderr).toContain('apps list');
    expect(result.stderr).toContain('app ID');
    expect(fetchImpl).not.toHaveBeenCalled();
  });

  test.each([['describe'], ['source'], ['update'], ['delete', '--yes'], ['rename', 'new-name']])(
    'apps %s rejects an app name before any request',
    async (action, ...args) => {
      const fetchImpl = vi.fn<typeof fetch>();
      const result = await captureOutput(() =>
        main(['apps', action, 'charming-cli-hello', ...args, '--token', 'chrm_user_test'], {
          fetchImpl,
        }),
      );

      expect(result.result).toBe(2);
      expect(result.stdout).toBe('');
      expect(result.stderr).toContain('apps list');
      expect(result.stderr).toContain('app ID');
      expect(fetchImpl).not.toHaveBeenCalled();
    },
  );

  test('apps call replaces an oversized response with a truncated wrapper', async () => {
    await withJsonServer({ data: 'x'.repeat(300_000) }, async (baseUrl) => {
      const output = await runBinary([
        'apps',
        'call',
        APP_ID,
        'echo',
        '--base-url',
        baseUrl,
        '--token',
        'chrm_user_test',
      ]);

      const parsed = JSON.parse(output.stdout);
      expect(parsed.truncated).toBe(true);
      expect(parsed.originalLength).toBeGreaterThan(200_000);
      expect(parsed.preview.length).toBe(200_000);
      expect(parsed.hint).toContain('--output compact');
    });
  });

  test('apps call prints raw output at exactly the truncation boundary', async () => {
    // Pick n so JSON.stringify({data:'x'.repeat(n)}, null, 2) — the pretty
    // format `apps call` uses by default — lands exactly on
    // MAX_OUTPUT_CHARS (200_000).
    const overhead = JSON.stringify({ data: '' }, null, 2).length;
    const filler = 'x'.repeat(200_000 - overhead);

    await withJsonServer({ data: filler }, async (baseUrl) => {
      const output = await runBinary([
        'apps',
        'call',
        APP_ID,
        'echo',
        '--base-url',
        baseUrl,
        '--token',
        'chrm_user_test',
      ]);

      expect(output.stdout.trim().length).toBe(200_000);
      const parsed = JSON.parse(output.stdout);
      expect(parsed.truncated).toBeUndefined();
      expect(parsed.data).toBe(filler);
    });
  });

  test('apps call prints the truncated wrapper for output one char past the boundary', async () => {
    const overhead = JSON.stringify({ data: '' }, null, 2).length;
    const filler = 'x'.repeat(200_000 - overhead + 1);

    await withJsonServer({ data: filler }, async (baseUrl) => {
      const output = await runBinary([
        'apps',
        'call',
        APP_ID,
        'echo',
        '--base-url',
        baseUrl,
        '--token',
        'chrm_user_test',
      ]);

      const parsed = JSON.parse(output.stdout);
      expect(parsed.truncated).toBe(true);
    });
  });

  test('apps call --output compact keeps the truncated wrapper on a single line', async () => {
    await withJsonServer({ data: 'x'.repeat(300_000) }, async (baseUrl) => {
      const output = await runBinary([
        'apps',
        'call',
        APP_ID,
        'echo',
        '--output',
        'compact',
        '--base-url',
        baseUrl,
        '--token',
        'chrm_user_test',
      ]);

      expect(output.stdout).not.toContain('\n  ');
      expect(output.stdout.trimEnd().split('\n')).toHaveLength(1);
      const parsed = JSON.parse(output.stdout);
      expect(parsed.truncated).toBe(true);
      expect(parsed.hint).toContain('--output compact');
    });
  });

  test('apps source points an oversized response at --out', async () => {
    await withJsonServer({ source: { module: 'x'.repeat(300_000) } }, async (baseUrl) => {
      const output = await runBinary([
        'apps',
        'source',
        APP_ID,
        '--base-url',
        baseUrl,
        '--token',
        'chrm_user_test',
      ]);

      const parsed = JSON.parse(output.stdout);
      expect(parsed.truncated).toBe(true);
      expect(parsed.hint).toContain('--out <dir>');
      expect(parsed.hint).not.toContain('apps call');
    });
  });

  test('a bare topic prints its subcommands instead of failing as unknown', async () => {
    const profile = await runBinary(['profile']);

    expect(profile.stderr).toBe('');
    for (const subcommand of ['current', 'list', 'use']) {
      expect(profile.stdout).toMatch(new RegExp(`^\\s+profile ${subcommand}\\s`, 'm'));
    }

    const withFlag = await runBinary(['profile', '--base-url', 'https://charming.test']);
    expect(withFlag.stdout).toBe(profile.stdout);

    const unknown = await captureOutput(() => main(['profil']));
    expect(unknown.result).toBe(2);
    expect(unknown.stderr).toContain('Unknown command: profil');
  });

  test('auth status accepts --json and prints the same JSON', async () => {
    await withJsonServer({}, async (baseUrl) => {
      const args = ['auth', 'status', '--base-url', baseUrl, '--token', 'chrm_user_test'];
      const plain = await runBinary(args);
      const json = await runBinary([...args, '--json']);

      expect(json.stderr).toBe('');
      expect(JSON.parse(json.stdout)).toEqual(JSON.parse(plain.stdout));
      expect(JSON.parse(json.stdout)).toMatchObject({ authenticated: true });
    });
  });

  describe('builds followed with --wait', () => {
    async function packageDirectory(): Promise<string> {
      const directory = await mkdtemp(join(tmpdir(), 'charming-wait-'));
      await writeFile(join(directory, 'package.json'), '{"name":"notes"}');
      await writeFile(join(directory, 'server.js'), 'export const routes = [];');
      return directory;
    }

    async function withCharming(
      buildState: string,
      use: (baseUrl: string, requests: string[]) => Promise<void>,
    ): Promise<void> {
      const requests: string[] = [];
      const server: Server = createServer((request, response) => {
        const path = new URL(request.url ?? '/', 'http://localhost').pathname;
        requests.push(`${request.method} ${path}`);
        const reply = (body: unknown, status = 200, headers: Record<string, string> = {}) => {
          response.writeHead(status, { 'Content-Type': 'application/json', ...headers });
          response.end(JSON.stringify(body));
        };
        if (path === '/.well-known/openapi.json') {
          const schema = { properties: { files: {} } };
          const requestBody = { content: { 'application/json': { schema } } };
          reply({
            paths: {
              '/app': { post: { operationId: 'create-app', requestBody } },
              '/app/{id}': { put: { operationId: 'update-app', requestBody } },
            },
          });
        } else if (path === `/app/${APP_ID}/source`) {
          reply({ source: { module: 'm' } }, 200, { ETag: '"4"' });
        } else if (path.endsWith('/revisions')) {
          reply({ ok: true, currentRevision: 4, items: [] });
        } else if (request.method === 'PUT' || request.method === 'POST') {
          reply({ buildId: 'build_9', state: 'queued' }, 202);
        } else {
          reply({
            ok: true,
            buildId: 'build_9',
            state: buildState,
            revision: 5,
            error: { kind: 'dependency_unresolved', message: 'Cannot resolve zod' },
          });
        }
      });
      await new Promise<void>((resolve) => server.listen(0, '127.0.0.1', resolve));
      try {
        const { port } = server.address() as AddressInfo;
        await use(`http://127.0.0.1:${port}`, requests);
      } finally {
        await new Promise<void>((resolve, reject) =>
          server.close((error) => (error ? reject(error) : resolve())),
        );
      }
    }

    const waitArgs = (directory: string, baseUrl: string) => [
      'apps',
      'update',
      APP_ID,
      '--files',
      directory,
      '--wait',
      '--base-url',
      baseUrl,
      '--token',
      'chrm_user_test',
    ];

    test('prints the published build instead of the 202 acknowledgement', async () => {
      const directory = await packageDirectory();
      await withCharming('published', async (baseUrl, requests) => {
        const output = await runBinary(waitArgs(directory, baseUrl));

        expect(JSON.parse(output.stdout)).toMatchObject({ state: 'published', revision: 5 });
        expect(requests.slice(-2)).toEqual([
          `PUT /app/${APP_ID}`,
          'GET /api/v1/app-builds/build_9',
        ]);
      });
    });

    test('exits 6 with the finished build on stderr when it does not publish', async () => {
      const directory = await packageDirectory();
      await withCharming('failed', async (baseUrl) => {
        const failure = await runBinary(waitArgs(directory, baseUrl)).catch(
          (error: { code: number; stderr: string; stdout: string }) => error,
        );

        expect(failure).toMatchObject({ code: 6, stdout: '' });
        const envelope = JSON.parse(failure.stderr.slice(failure.stderr.indexOf('{\n')));
        expect(envelope.error).toMatchObject({
          kind: 'build_failed',
          build: { buildId: 'build_9', error: { kind: 'dependency_unresolved' } },
        });
      });
    });

    test('names the accepted build on stderr before it polls, for create as well as update', async () => {
      const directory = await packageDirectory();
      await withCharming('published', async (baseUrl, requests) => {
        const output = await runBinary([
          'apps',
          'create',
          '--files',
          directory,
          '--yes',
          '--wait',
          '--base-url',
          baseUrl,
          '--token',
          'chrm_user_test',
        ]);

        expect(output.stderr).toContain('{"event":"build_accepted","buildId":"build_9"}');
        expect(JSON.parse(output.stdout)).toMatchObject({ state: 'published' });
        expect(requests.slice(-2)).toEqual(['POST /app', 'GET /api/v1/app-builds/build_9']);
      });
    });

    test('--dry-run --wait previews the save and polls nothing', async () => {
      const directory = await packageDirectory();
      await withCharming('published', async (baseUrl, requests) => {
        const output = await runBinary([...waitArgs(directory, baseUrl), '--dry-run']);

        expect(JSON.parse(output.stdout)).toMatchObject({ dryRun: true, method: 'PUT' });
        expect(requests).toEqual([]);
      });
    });

    test('apps history restore --wait prints the published build', async () => {
      await withCharming('published', async (baseUrl, requests) => {
        const output = await runBinary([
          'apps',
          'history',
          'restore',
          APP_ID,
          '3',
          '--yes',
          '--wait',
          '--base-url',
          baseUrl,
          '--token',
          'chrm_user_test',
        ]);

        expect(JSON.parse(output.stdout)).toMatchObject({ state: 'published', revision: 5 });
        expect(requests.slice(-3)).toEqual([
          `GET /api/v1/apps/${APP_ID}/revisions`,
          `POST /api/v1/apps/${APP_ID}/revisions/3/restore`,
          'GET /api/v1/app-builds/build_9',
        ]);
      });
    });

    test('refuses --wait without --files before any request', async () => {
      const fetchImpl = vi.fn<typeof fetch>();

      const result = await captureOutput(() =>
        main(['apps', 'update', APP_ID, '--wait', '--token', 'chrm_user_test'], { fetchImpl }),
      );

      expect(result.result).toBe(2);
      expect(result.stderr).toContain('--wait follows a package build');
      expect(fetchImpl).not.toHaveBeenCalled();
    });
  });

  describe('apps history', () => {
    const run = (argv: string[], fetchImpl: typeof fetch) =>
      main([...argv, '--base-url', 'https://charming.test', '--token', 'chrm_user_test'], {
        cwd: process.cwd(),
        fetchImpl,
      });

    test('list passes --limit and --before through to the route', async () => {
      const fetchImpl = vi.fn<typeof fetch>(async () => Response.json({ ok: true, items: [] }));

      await expect(
        run(['apps', 'history', 'list', APP_ID, '--limit', '5', '--before', '9'], fetchImpl),
      ).resolves.toBe(0);
      expect(fetchImpl.mock.calls[0]?.[0]).toBe(
        `https://charming.test/api/v1/apps/${APP_ID}/revisions?limit=5&before=9`,
      );
    });

    test('get --out writes the revision source into the directory', async () => {
      const out = await mkdtemp(join(tmpdir(), 'charming-history-cli-'));
      const source = { files: { 'package.json': '{"name":"notes"}', 'server.js': 'old' } };
      const fetchImpl = vi.fn<typeof fetch>(async () => Response.json({ ok: true, source }));

      await expect(
        run(['apps', 'history', 'get', APP_ID, '3', '--out', out], fetchImpl),
      ).resolves.toBe(0);
      expect(await readFile(join(out, 'server.js'), 'utf8')).toBe('old');
    });

    test('the bare topic and agent-context name the three subcommands', async () => {
      const topic = await runBinary(['apps', 'history']);
      for (const subcommand of ['get', 'list', 'restore']) {
        expect(topic.stdout).toMatch(new RegExp(`^\\s+apps history ${subcommand}\\s`, 'm'));
      }

      const context = JSON.parse((await runBinary(['agent-context'])).stdout);
      expect(context.commands.apps).toEqual(
        expect.arrayContaining(['history list', 'history get', 'history restore']),
      );
    });
  });

  test('rejects a --timeout that is not a positive number', async () => {
    const fetchImpl = vi.fn<typeof fetch>();
    const result = await captureOutput(() =>
      main(['apps', 'list', '--timeout', 'soon', '--token', 'chrm_user_test'], { fetchImpl }),
    );

    expect(result.result).toBe(2);
    expect(result.stderr).toContain('--timeout must be a positive number');
    expect(fetchImpl).not.toHaveBeenCalled();
  });

  test('maps an aborted request to the timeout error kind and exit code', async () => {
    const fetchImpl = vi.fn<typeof fetch>().mockImplementation(fetchThatWaitsForAbort);

    const result = await captureOutput(() =>
      main(['apps', 'list', '--timeout', '5', '--token', 'chrm_user_test'], { fetchImpl }),
    );

    expect(result.result).toBe(8);
    expect(result.stderr).toContain('"kind": "timeout"');
    expect(result.stderr).toContain('5ms');
    expect(result.stderr).toContain('--timeout');
  });

  test('rejects an unknown flag before making a request', async () => {
    const fetchImpl = vi.fn<typeof fetch>();
    const result = await captureOutput(() =>
      main(['apps', 'list', '--limt', '1', '--token', 'chrm_user_caller'], { fetchImpl }),
    );

    expect(result.result).toBe(2);
    expect(result.stderr).toContain('Unknown option --limt');
    expect(result.stdout).toBe('');
    expect(fetchImpl).not.toHaveBeenCalled();
  });

  test('discovers and executes published app management operations from outside the source tree', async () => {
    const directory = await mkdtemp(join(tmpdir(), 'charming-cli-app-management-'));
    const ids = [
      'list-app-shares',
      'create-app-share',
      'update-app-share',
      'accept-app-share',
      'decline-app-share',
      'revoke-app-share',
      'update-app-share-by-id',
      'revoke-app-share-by-id',
      'update-app-signed-in-access',
      'get-app-template-listing',
      'update-app-template-listing',
      'disable-app-template',
      'enable-app-template',
      'publish-app-template-listing',
      'unpublish-app-template-listing',
      'get-widget-runtime-issue-handoff',
    ];
    const listed = JSON.parse((await runBinary(['api', 'list'], directory)).stdout);
    expect(listed.operations).toEqual(
      expect.arrayContaining(ids.map((id) => expect.objectContaining({ id }))),
    );
    const described = JSON.parse(
      (await runBinary(['api', 'describe', 'get-widget-runtime-issue-handoff'], directory)).stdout,
    );
    expect(described).toMatchObject({
      method: 'GET',
      parameters: expect.arrayContaining([
        expect.objectContaining({ name: 'appId', required: true }),
        expect.objectContaining({ name: 'token', required: true }),
      ]),
    });

    const requests: Array<{
      method?: string;
      path?: string;
      authenticated: boolean;
      body: string;
    }> = [];
    const serve = async (request: IncomingMessage, response: ServerResponse) => {
      let body = '';
      for await (const chunk of request) body += chunk;
      requests.push({
        method: request.method,
        path: request.url,
        authenticated: request.headers.authorization === 'Bearer chrm_user_fixture',
        body,
      });
      response.writeHead(200, { 'Content-Type': 'application/json' });
      response.end(
        JSON.stringify(
          request.method === 'GET'
            ? { ok: true, shares: [] }
            : { ok: true, signedInAccess: 'viewer' },
        ),
      );
    };
    const server = createServer((request, response) => {
      serve(request, response).catch((error: unknown) => {
        if (!response.headersSent) response.writeHead(500);
        response.end(String(error));
      });
    });
    await new Promise<void>((resolve) => server.listen(0, '127.0.0.1', resolve));
    try {
      const address = server.address();
      if (!address || typeof address === 'string')
        throw new Error('Expected a listening fixture server');
      const flags = [
        '--base-url',
        `http://127.0.0.1:${address.port}`,
        '--token',
        'chrm_user_fixture',
        '--param',
        'appId=app-1',
      ];
      const read = await runBinary(['api', 'request', 'list-app-shares', ...flags], directory);
      expect(JSON.parse(read.stdout)).toEqual({ ok: true, shares: [] });
      const write = [
        'api',
        'request',
        'update-app-signed-in-access',
        ...flags,
        '--body',
        '{"signedInAccess":"viewer"}',
      ];
      const preview = await runBinary([...write, '--dry-run'], directory);
      expect(JSON.parse(preview.stdout)).toEqual({
        dryRun: true,
        method: 'PATCH',
        path: '/api/v1/apps/app-1/signed-in-access',
        body: { signedInAccess: 'viewer' },
      });
      expect(requests).toHaveLength(1);
      expect(JSON.parse((await runBinary(write, directory)).stdout)).toEqual({
        ok: true,
        signedInAccess: 'viewer',
      });
      expect(requests).toEqual([
        { method: 'GET', path: '/api/v1/apps/app-1/shares', authenticated: true, body: '' },
        {
          method: 'PATCH',
          path: '/api/v1/apps/app-1/signed-in-access',
          authenticated: true,
          body: '{"signedInAccess":"viewer"}',
        },
      ]);
    } finally {
      await new Promise<void>((resolve, reject) =>
        server.close((error) => (error ? reject(error) : resolve())),
      );
    }
  });

  test('runs every discovered command through the compiled CLI', async () => {
    const directory = await mkdtemp(join(tmpdir(), 'charming-cli-command-'));
    await writeFile(join(directory, 'module.js'), 'export default {};');
    const fetchImpl = vi.fn<typeof fetch>().mockImplementation(() =>
      Promise.resolve(
        Response.json({
          info: { version: '1.0.0' },
          openapi: '3.1.0',
          paths: {},
          source: { module: 'export default {};' },
        }),
      ),
    );

    for (const [argv, expectedExitCode] of [
      [['agent-context'], 0],
      [['api', 'list'], 0],
      [['api', 'describe', 'list-apps'], 0],
      [
        [
          'api',
          'request',
          'set-app-public',
          '--param=id=app-1',
          '--body={"public":true}',
          '--dry-run',
        ],
        0,
      ],
      [['apps', 'list', '--token', 'chrm_user_test'], 0],
      [['apps', 'create', directory, '--description', 'A test app.', '--dry-run'], 0],
      [['apps', 'describe', APP_ID, '--token', 'chrm_app_test'], 0],
      [['apps', 'source', APP_ID, '--token', 'chrm_app_test'], 0],
      [['apps', 'update', APP_ID, directory, '--dry-run'], 0],
      [['apps', 'call', APP_ID, 'echo', '--token', 'chrm_app_test', '--dry-run'], 0],
      [
        [
          'apps',
          'call',
          APP_ID,
          'echo',
          '--output',
          'compact',
          '--token',
          'chrm_app_test',
          '--dry-run',
        ],
        0,
      ],
      [['apps', 'delete', APP_ID, '--dry-run'], 0],
      [['apps', 'rename', APP_ID, 'new-name', '--dry-run'], 0],
      [['auth', 'login', '--no-open'], 2],
      [['auth', 'logout', '--token', 'chrm_user_test'], 2],
      [['auth', 'status', '--token', 'chrm_user_test'], 0],
      [['doctor'], 0],
    ] as const) {
      await expect(
        main([...argv], { cwd: await directoryOutsideAnyProject(), fetchImpl }),
      ).resolves.toBe(expectedExitCode);
    }

    expect(fetchImpl).toHaveBeenCalled();
  });
});

test('charming dev <app-id> reports a failed source read with the API error and its exit code', async () => {
  const server = createServer((_request, response) => {
    response.writeHead(404, { 'Content-Type': 'application/json' });
    response.end(
      JSON.stringify({
        ok: false,
        error: { kind: 'app_not_found', message: 'No such app.', recovery: { next: 'apps list' } },
      }),
    );
  });
  await new Promise<void>((resolve) => server.listen(0, '127.0.0.1', resolve));
  try {
    const { port } = server.address() as AddressInfo;
    const out = join(await mkdtemp(join(tmpdir(), 'charming-dev-pull-cli-')), 'app');

    const failure = (await runBinary([
      '--base-url',
      `http://127.0.0.1:${port}`,
      '--token',
      'chrm_user_fixture',
      'dev',
      APP_ID,
      '--out',
      out,
    ]).catch((caught: unknown) => caught)) as { code?: number; stderr: string };

    expect(failure.code).toBe(3);
    expect(JSON.parse(failure.stderr)).toMatchObject({
      ok: false,
      error: { kind: 'app_not_found', status: 404, recovery: { next: 'apps list' } },
    });
  } finally {
    await new Promise<void>((resolve) => server.close(() => resolve()));
  }
});

test('charming dev <app-id> times out while reading an unfinished source response', async () => {
  const server = createServer((_request, response) => {
    response.writeHead(200, { 'Content-Type': 'application/json' });
    response.write('{');
  });
  await new Promise<void>((resolve) => server.listen(0, '127.0.0.1', resolve));
  try {
    const { port } = server.address() as AddressInfo;
    const out = join(await mkdtemp(join(tmpdir(), 'charming-dev-pull-cli-')), 'app');

    const failure = (await runBinary([
      '--base-url',
      `http://127.0.0.1:${port}`,
      '--token',
      'chrm_user_fixture',
      '--timeout',
      '200',
      'dev',
      APP_ID,
      '--out',
      out,
    ]).catch((caught: unknown) => caught)) as { code?: number; stderr: string };

    expect(failure.code).toBe(8);
    expect(JSON.parse(failure.stderr)).toMatchObject({
      ok: false,
      error: { kind: 'timeout', timeoutMs: 200 },
    });
  } finally {
    server.closeAllConnections();
    await new Promise<void>((resolve) => server.close(() => resolve()));
  }
});

async function runBinary(
  args: string[],
  cwd = process.cwd(),
): Promise<{ stderr: string; stdout: string }> {
  return promisify(execFile)(
    process.execPath,
    [join(import.meta.dirname, '../bin/run.js'), ...args],
    { cwd },
  );
}

/** Serves `body` as JSON on a loopback port for the duration of `use`, then shuts down. */
async function withJsonServer(
  body: unknown,
  use: (baseUrl: string) => Promise<void>,
): Promise<void> {
  const server: Server = createServer((_request, response) => {
    response.writeHead(200, { 'Content-Type': 'application/json' });
    response.end(JSON.stringify(body));
  });
  await new Promise<void>((resolve) => server.listen(0, '127.0.0.1', resolve));
  try {
    const { port } = server.address() as AddressInfo;
    await use(`http://127.0.0.1:${port}`);
  } finally {
    await new Promise<void>((resolve, reject) =>
      server.close((error) => (error ? reject(error) : resolve())),
    );
  }
}
