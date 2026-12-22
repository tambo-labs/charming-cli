# usecharming

## 0.14.1

### Patch Changes

- [#8356](https://github.com/tambo-ai/charming/pull/8356) [`b531f55`](https://github.com/tambo-ai/charming/commit/b531f55244bbef552660502bc1d126a83f373b7c) Thanks [@renovate](https://github.com/apps/renovate)! - Update dependency @oclif/core to v5.1.17

- [#8417](https://github.com/tambo-ai/charming/pull/8417) [`b3875e9`](https://github.com/tambo-ai/charming/commit/b3875e9d3d89dafc826b39130a9facdf1938d3cc) Thanks [@renovate](https://github.com/apps/renovate)! - Update dependency @oclif/core to v5.1.18

## 0.14.0

### Minor Changes

- [#8196](https://github.com/tambo-ai/charming/pull/8196) [`1d0738a`](https://github.com/tambo-ai/charming/commit/1d0738a429c9131a1c9d3736a5613b089194d650) Thanks [@michaelmagan](https://github.com/michaelmagan)! - Add a Rebuild button to App History for a revision marked Not live yet. It saves that revision's source again as a new revision through the normal build queue, shows the build while it runs, and shows the build's error if it fails.

  Agents and the CLI can do the same with `POST /api/v1/apps/{appId}/revisions/{revision}/rebuild` (`rebuild-app-revision`), which needs only an `Idempotency-Key`. The revision list adds `rebuildable`, plus `build` (with its `error`) on a desired revision that is not live. A live revision answers `revision_already_live` (409), and one whose build is still running answers `app_build_in_progress` (409).

  `SettingsListTable` in `@usecharming/ui` takes `renderRowDetail`, a full-width note row under an item that describes its row, and `stackedActions="top"`, which puts a stacked row's actions beside its row header.

### Patch Changes

- [#8139](https://github.com/tambo-ai/charming/pull/8139) [`b53a8f3`](https://github.com/tambo-ai/charming/commit/b53a8f3dd2f229ec0c883fd721e9efd268040e83) Thanks [@michaelmagan](https://github.com/michaelmagan)! - Track background state saves during `charming dev` shutdown. A queued save is covered by the final flush, and an active save participates in the drain. Guest writes that finish before the final snapshot mark it dirty during shutdown. An active guest can finish asset writes after its caller disconnects.

- [#8251](https://github.com/tambo-ai/charming/pull/8251) [`0e8efcd`](https://github.com/tambo-ai/charming/commit/0e8efcdbc2e2e43b5c7cbdef974cbf4fd921a77a) Thanks [@michaelmagan](https://github.com/michaelmagan)! - The CRUD app template now shows "Couldn't save that change. Try again." when an add, toggle, remove, or undo fails, reloads the list so a failed remove brings the item back, and keeps typed text when an add fails.

  A local build phase whose cleanup throws now fails instead of hanging. The viewer shell reports widget render and app load failures as trace events instead of unhandled rejections, and the bridge's WebMCP handler answers tool calls without returning a promise to the message listener.

- [#8148](https://github.com/tambo-ai/charming/pull/8148) [`8340970`](https://github.com/tambo-ai/charming/commit/8340970c5c3c3e558af6c072a32babce362f4624) Thanks [@michaelmagan](https://github.com/michaelmagan)! - Run promo code operations, staff login, and share-link revocation through Effect. Let pending connector type refreshes finish during the `charming dev` shutdown grace period and interrupt outstanding refreshes when it expires.

- [#8311](https://github.com/tambo-ai/charming/pull/8311) [`62f9ea5`](https://github.com/tambo-ai/charming/commit/62f9ea5ecbbe73d5c48f6da1937d1495bc874845) Thanks [@renovate](https://github.com/apps/renovate)! - Update dependency effect to v4.1.7

- [#8328](https://github.com/tambo-ai/charming/pull/8328) [`9a7de0b`](https://github.com/tambo-ai/charming/commit/9a7de0b819745702bdabf3f8cee9d4f9915d4b78) Thanks [@renovate](https://github.com/apps/renovate)! - Update dependency @oclif/core to v5.1.15

## 0.13.1

### Patch Changes

- [#8094](https://github.com/tambo-ai/charming/pull/8094) [`b034d39`](https://github.com/tambo-ai/charming/commit/b034d394f355992bc8a86c093859d500007de767) Thanks [@michaelmagan](https://github.com/michaelmagan)! - Run CLI commands, login and build polling, local development sessions, and credential store updates with Effect. Local builds select Node when the CLI starts under Bun's Node shim.

- [#8121](https://github.com/tambo-ai/charming/pull/8121) [`c0a533c`](https://github.com/tambo-ai/charming/commit/c0a533c1c615d0a9e1607a61e973b346095921cd) Thanks [@michaelmagan](https://github.com/michaelmagan)! - Save local app writes and notify connected viewers when the client that made the change disconnects before receiving its response.

## 0.13.0

### Minor Changes

- [#8093](https://github.com/tambo-ai/charming/pull/8093) [`c732940`](https://github.com/tambo-ai/charming/commit/c7329405d51fd58f906c58f5b8a477033ce22f0c) Thanks [@lachieh](https://github.com/lachieh)! - Give each Routine its own settings page with its recent runs, and add `GET /api/v1/routines/{routineId}/runs`, which lists a Routine's runs, failures, and skips inside the plan's activity window. The Routines list now shows each Routine's state and last error in a compact row that links to its page, with a Logs link to the run log and delete moved to the page.

  A stopped Routine's email, push, and inbox notification now opens that Routine's page through `/dashboard/apps/{appId}/routines/{routineId}`. Older `/dashboard/apps/{appId}` links keep working.

  The CLI gains `charming api request list-routine-runs` for the same endpoint, which the published OpenAPI spec now describes.

## 0.12.0

### Minor Changes

- [#8080](https://github.com/tambo-ai/charming/pull/8080) [`85637b5`](https://github.com/tambo-ai/charming/commit/85637b596a6a53e0a13c994d111b26e0887e8be0) Thanks [@akhileshrangani4](https://github.com/akhileshrangani4)! - Add the `start-team-checkout` operation. `charming api request start-team-checkout --param teamId=<id>` opens Stripe Checkout for the team's Team plan and returns the checkout URL. Only a team owner can run it, and a team already on the Team plan answers `already_on_team_plan`.

### Patch Changes

- [#8080](https://github.com/tambo-ai/charming/pull/8080) [`85637b5`](https://github.com/tambo-ai/charming/commit/85637b596a6a53e0a13c994d111b26e0887e8be0) Thanks [@akhileshrangani4](https://github.com/akhileshrangani4)! - A person can own one team that isn't on the Team plan. While they do, `POST /api/v1/teams` answers `409 unpaid_team_limit` with an `upgradeUrl` to that team's billing page, and Settings › Teams shows a link to upgrade it in place of the create form. Teams on Business or Enterprise, and teams the person is only an admin or member of, don't count.

  Resending an invitation for a team that isn't on the Team plan now answers `403 plan_required` with an `upgradeUrl`, as inviting someone does, and leaves the invitation's expiry as it was. A co-owner can now start Team plan checkout after another owner's attempt failed partway, instead of Stripe refusing it.

## 0.11.2

### Patch Changes

- [#8027](https://github.com/tambo-ai/charming/pull/8027) [`7ab052f`](https://github.com/tambo-ai/charming/commit/7ab052f5fc3edee0f1741014ad08451095c68974) Thanks [@michaelmagan](https://github.com/michaelmagan)! - Free now includes 1 Routine per account and per app, no Webhooks, 1 connected service, and 50 connector calls a month. Creating past those refuses with `routine_limit_exceeded`, `webhook_limit_exceeded`, or the new `connector_connection_limit_exceeded` (429, `limit: "connector_connections_per_owner"`), each with the plan refusal fields and `upgradeUrl`. Pro and the Team plan include 25 connected services, per seat on the Team plan.

  Removing the Charming mark moves to the Team plan. An App whose mark a Pro owner already removed stays unbranded while they stay on a paid plan, but a Pro owner can no longer remove it from another App. Existing Routines, Webhooks, and connections over the new caps keep working.

  The Team plan has no seat minimum: a team is billed $14 a month for each member, one seat at least, and its allowances scale from one seat. A Business grant with no seat count takes the team's member count.

- [#8015](https://github.com/tambo-ai/charming/pull/8015) [`bd9abd8`](https://github.com/tambo-ai/charming/commit/bd9abd8acd05b66397f5c9d50c289d6d38c2fead) Thanks [@michaelmagan](https://github.com/michaelmagan)! - Lead the agent-facing descriptors with the apps a small business builds to cancel a subscription, and keep personal apps as a second use. `agent.json`, `agent-card.json`, `mcp.json`, the published build skill, and the CLI README and skill now name booking pages, client CRMs, intake forms, and invoices, and `agent.json` says "Free to start" in place of "Personal apps are free".

  Share cards default to the footer line "Build your own apps.", the first onboarding email suggests a booking page, and the dashboard's team plan line asks "Using Charming for your business?". The `/docs/work` section is now "Charming for your team" at the same URLs: it lists what the Business plan adds, drops the single sign-on and SCIM claims, and its security page speaks to an owner keeping business and customer data private.

- [#8015](https://github.com/tambo-ai/charming/pull/8015) [`bd9abd8`](https://github.com/tambo-ai/charming/commit/bd9abd8acd05b66397f5c9d50c289d6d38c2fead) Thanks [@michaelmagan](https://github.com/michaelmagan)! - Call the per-seat team plan the Team plan everywhere a person or their AI reads it, matching the pricing page: the billing page, plan badges, Routine and activity limits, the teams settings card, the checkout email, the `plan_required` message for teams, the API and OpenAPI descriptions, and the docs limits table, which now heads its column "Team plan". The dashboard's team plan line ends in "Contact us".

  Lead the product's suggestions with business apps. The first-app prompt and the new-app prompt ask which subscription to replace, the log-in explainer asks for a booking page, the onboarding follow-up asks "Which subscription could you replace?", and MCP tool descriptions use booking pages, client lists, and price lists as their examples. The widget's signed-out panel now reads "Build your own apps. Cancel the subscriptions."

## 0.11.1

### Patch Changes

- [#7854](https://github.com/tambo-ai/charming/pull/7854) [`df33081`](https://github.com/tambo-ai/charming/commit/df3308104c907597ce2bd224b3854a34007b974e) Thanks [@renovate](https://github.com/apps/renovate)! - Update dependency @oclif/core to v5.1.12

## 0.11.0

### Minor Changes

- [#7791](https://github.com/tambo-ai/charming/pull/7791) [`f160430`](https://github.com/tambo-ai/charming/commit/f1604308806bf2ebba5a97e99346459b659b684e) Thanks [@akhileshrangani4](https://github.com/akhileshrangani4)! - `charming types [directory]` writes `charming-env.d.ts` in an App directory: the `Route` type under `charming`, and a typed function for each connector tool the App's code imports, at the version its `charming:connectors/<toolkit>@<version>` import names, so `tsc` or an editor reports a wrong input or a missing `reason` before a save. `apps create --files` and `apps update --files` leave `.d.ts` files out of the package. `GET /api/v1/connectors/{service}/versions/{version}/tools` also takes `functions=`, the names an App imports the tools under.

- [#7790](https://github.com/tambo-ai/charming/pull/7790) [`33dccc1`](https://github.com/tambo-ai/charming/commit/33dccc1db44459a16e1c11a0cc8a6b89d5c08b3f) Thanks [@akhileshrangani4](https://github.com/akhileshrangani4)! - `GET /api/v1/connectors/{service}/versions/{version}/tools?slugs=…` returns each named connector tool's function name and the JSON Schema of its input and result at one Composio toolkit version, for up to 50 tools. Charming reads a version's schemas from Composio the first time and keeps them. A service outside the catalog, or a version Composio does not have or has retired, answers 404 with what to import instead; a bad version or tool slug answers 400; a Composio outage answers 503. Each caller may cause up to 200 Composio reads an hour; schemas already stored cost nothing, and past the allowance the endpoint answers 429 `rate_limited`.

- [#7792](https://github.com/tambo-ai/charming/pull/7792) [`bdac111`](https://github.com/tambo-ai/charming/commit/bdac1119b793996311d03a813632f966b88eda97) Thanks [@akhileshrangani4](https://github.com/akhileshrangani4)! - `charming dev` keeps `charming-env.d.ts` current for a package App that holds a `.ts` file or a connector toolkit import: it writes the file at startup and again whenever the App's toolkit imports change, logs a line instead of stopping when it cannot (for example when signed out), and never writes it under `--check`. `--no-types` turns it off.

- [#7789](https://github.com/tambo-ai/charming/pull/7789) [`0d4eb6d`](https://github.com/tambo-ai/charming/commit/0d4eb6d75628fa82a1ced16354bedacf6ab16a6e) Thanks [@akhileshrangani4](https://github.com/akhileshrangani4)! - On the `next` package contract, route files and the helpers they import may be TypeScript (`.ts`), such as `routes/list.ts` with `export default { … } satisfies Route`. Charming reads them with their types erased in place, so every save refusal still names the author's file and line. Only TypeScript whose types can be removed is accepted: an `enum`, a `namespace`, or constructor parameter properties are refused with the line and what to write instead, and `.tsx` is not accepted. The build bundles `.ts` files with their types removed. An App on the 2026-10-25 contract that holds a `.ts` file is refused, with how to opt into next or rename the file.

### Patch Changes

- [#7812](https://github.com/tambo-ai/charming/pull/7812) [`bf42bf3`](https://github.com/tambo-ai/charming/commit/bf42bf3956f3e2f3faa45680fd86ec2b35b00c54) Thanks [@akhileshrangani4](https://github.com/akhileshrangani4)! - The package contract whose routes import connector toolkits as functions is released as `2026-11-09`. A package.json opts in with `"$schema": "https://charm.ing/schema/app-package/2026-11-09.json"`, which the server now serves. Apps saved on the unstable `next` contract move to the date. A save that names `https://charm.ing/schema/app-package/next.json` is refused with the dated URLs to use, since no unreleased contract is open.

- [#7727](https://github.com/tambo-ai/charming/pull/7727) [`3e65d37`](https://github.com/tambo-ai/charming/commit/3e65d37e2fd2726bfd5bc0507553b1f6f737a661) Thanks [@renovate](https://github.com/apps/renovate)! - Update dependency @oclif/core to v5.1.11

## 0.10.0

### Minor Changes

- [#7725](https://github.com/tambo-ai/charming/pull/7725) [`d21f488`](https://github.com/tambo-ai/charming/commit/d21f488bc2fffeb29fe61dc19a4234f07741d5d1) Thanks [@lachieh](https://github.com/lachieh)! - Sign each release as a packslip, so `mise use packslip:tambo-labs/charming-cli` installs the CLI and its `charming` skill. The install needs Node 22 or newer on your PATH.

## 0.9.5

### Patch Changes

- [#7646](https://github.com/tambo-ai/charming/pull/7646) [`3c3129f`](https://github.com/tambo-ai/charming/commit/3c3129f74aa4384999aba6564bbb63047f260421) Thanks [@lachieh](https://github.com/lachieh)! - Regenerate the OpenAPI snapshot, which now names the SSE cookie `charming_sse_<id>`.

## 0.9.4

### Patch Changes

- [#7631](https://github.com/tambo-ai/charming/pull/7631) [`022cace`](https://github.com/tambo-ai/charming/commit/022cace02fbbae63e2bc279c9c0bef912ea1077e) Thanks [@michaelmagan](https://github.com/michaelmagan)! - A Routine run now records where its time went: the storage calls it made and how long they took, the sealed fetch calls the server made for it, and how many other Routines of the same App ran at the same time. A timed-out run's `last_error.message` ends with one sentence naming those numbers, and `last_error.details.timings` carries them as `{ wallMs, storage: { calls, ms }, fetch: { count, ms }, overlappingRoutines: { count, ms } }`; the `timeout` kind and the existing `details` fields are unchanged. The `routine-near-limit` advisory on `get_app` and `get_app_source` adds the same numbers for the run it names. Only callers who could already read a Routine's errors see them.

  `@usecharming/sandbox` exports `createRunMeter`; pass it to `buildEnv` as `meter` to count an invocation's storage calls and sealed fetches on the host, including a run the time limit stopped.

## 0.9.3

### Patch Changes

- [#7601](https://github.com/tambo-ai/charming/pull/7601) [`9cbfff4`](https://github.com/tambo-ai/charming/commit/9cbfff4690b016f79828373152e98cb65e536529) Thanks [@michaelmagan](https://github.com/michaelmagan)! - Migrate an App saved before packages without resending its source. In a migration save (`update_app` or `PUT /app/:id` with `migrate_contract: true`), a file can be `{ from: "module" | "ui" | "styles", edits }`, built from the App's current source at the expected revision, so a 270 KB App migrates with a request of about 2 KB. Other saves refuse `from`.

  A migration whose `package.json` has no `description` key keeps the App's current description. A migration is refused as `invalid_module`, with the line and the fix, when `server.js` keeps a `manifest` export, a route handler still reads `env.storage`, `env.assets`, `env.log`, `env.fetch`, or `env.apps`, `kv`, `assets`, or `log` is used without its import, or a `{{secret:…}}` placeholder has no sealed fetch import. On every exact-edit path, an edit that would grow one file, or the files other than `styles.css` together, past the 1024 KiB package budget is refused with `payload_too_large` before the text is built.

- [#7605](https://github.com/tambo-ai/charming/pull/7605) [`4525293`](https://github.com/tambo-ai/charming/commit/45252939620be9f64f504e63df577f013488e4b1) Thanks [@michaelmagan](https://github.com/michaelmagan)! - Point `module_too_large` and `ui_too_large` at the migration that needs no resend. For an App saved before packages, the `update_app` error text and the `shrink` recovery on `PUT /app/:id` and `PATCH /app/:id/source` now show the `files` shape with `{ "from": "module", "edits": [...] }`, and the `module-near-cap` advisory and the size-limit docs say the same. A package App and `styles_too_large` are unchanged.

## 0.9.2

### Patch Changes

- [#7586](https://github.com/tambo-ai/charming/pull/7586) [`e166174`](https://github.com/tambo-ai/charming/commit/e1661741837b40f6c6bcd88c955a1b99ee4b8485) Thanks [@michaelmagan](https://github.com/michaelmagan)! - Read many storage keys in one call. `kv.get(keys)` and `env.storage.get(keys)` read up to 1,000 keys into a `Map`, and `list({ prefix, limit, cursor })` returns one page, `{ keys: [{ name }], list_complete, cursor }`, in UTF-8 byte order. Each call is one database statement, so loading a large collection no longer costs a round trip per key. `get(key)` and `list()` with no argument behave as before.

  `list` with an options object is new behavior for the 21 Apps that already passed `{ prefix }` and had it ignored: they now get the prefix-filtered first page instead of every key. The page is iterable over its key names, so `for (const key of await storage.list({ prefix }))` keeps working, and code written for the Workers KV shape starts showing its data. `list` with any argument that is not an object still returns every key.

  A refused bulk read throws an `Error` whose `kind` is `too_many_keys`, `payload_too_large` (about 10 MiB), `invalid_input`, or `storage_method_unavailable` when the App host has no bulk reads yet. Migration 0129 adds the byte-order index on `app_storage` that the page query uses. The Dynamic Workers host streams bulk responses through instead of parsing them, and must be redeployed after the server for bulk reads to work there.

- [#7588](https://github.com/tambo-ai/charming/pull/7588) [`5a1c562`](https://github.com/tambo-ai/charming/commit/5a1c5627999b02747ed84cde5df26148a3742d81) Thanks [@michaelmagan](https://github.com/michaelmagan)! - `create_app`, `update_app`, `get_app`, and `get_app_source` now end with a "Suggested improvements" block, and return the same items as `codeAdvisories`, when an App's server code has a pattern that makes runs slow: a storage-loading function called more than once in one op, a loop that awaits one `fetch` per item, a `module` or `ui` above 90% of its cap, or a Routine whose runs used most of the time limit. Apply every item in one `update_app` call. Nothing is refused or slowed; viewers and end users never see the block.

- [#7553](https://github.com/tambo-ai/charming/pull/7553) [`cfb4ded`](https://github.com/tambo-ai/charming/commit/cfb4ded2536803ec4804dfb85d06efec63af3045) Thanks [@renovate](https://github.com/apps/renovate)! - Update dependency @oclif/core to v5.1.10

## 0.9.1

### Patch Changes

- [#7541](https://github.com/tambo-ai/charming/pull/7541) [`69904c1`](https://github.com/tambo-ai/charming/commit/69904c150da70d4496a70450b1906fb86214e8cc) Thanks [@michaelmagan](https://github.com/michaelmagan)! - Open the Secrets page from a link that names the secrets to add. `?name=STRIPE_KEY` (repeatable, with an optional short `reason=`) lists the names, quotes the reason as text from the link, fills in the name, and puts the cursor in the Value field. The banner claims no sender, because anyone with access to the App can build the link. `get_app` now gives the owner a `secretsUrl`, and the app guide tells agents to hand over that link instead of describing where to click. When an owner's call fails with `secret_not_found` for a secret that is not set, the error reads `NAME isn't set. Add it here: <link>`. An old App Settings address keeps its query when it redirects after a rename.

## 0.9.0

### Minor Changes

- [#7516](https://github.com/tambo-ai/charming/pull/7516) [`80d33ce`](https://github.com/tambo-ai/charming/commit/80d33ce188509117be46d7e7ee65d44baef4034f) Thanks [@michaelmagan](https://github.com/michaelmagan)! - Accept `email` and `emailVerified` in the `charming dev --user` file, so a handler can read `env.user.email` locally. The page still sees only `id`, `handle`, `name`, and `image`.

- [#7492](https://github.com/tambo-ai/charming/pull/7492) [`a3cf4ba`](https://github.com/tambo-ai/charming/commit/a3cf4ba95c07a26addc12909476e525f92f535f5) Thanks [@lachieh](https://github.com/lachieh)! - `charming dev --check` renders the App once without a browser, clicks each `--click` selector, prints a JSON report (`ok`, `render`, `errors`, `clicks`, `findings`), and exits 9 when the page threw, rendered nothing, or a click failed. Findings name embed-breakers in the App's browser-side source and rendered page: blocking dialogs, `target="_blank"`, raw `fetch`, `api.operation(...)`, web storage without the browser storage capability, images from undeclared origins, and the old brand name. The CLI gains a dependency, `happy-dom`, which loads only when `--check` runs. The ui runs unsandboxed in the CLI process, so `--check` refuses pulled live data.

- [#7483](https://github.com/tambo-ai/charming/pull/7483) [`7b3bacd`](https://github.com/tambo-ai/charming/commit/7b3bacd84f39289c4671c63474212253469d5d28) Thanks [@lachieh](https://github.com/lachieh)! - `charming dev` answers outbound requests from `--fetch fixtures.json` after the App's fetch permissions allow them, adds origins with `--fetch-allow` (with a warning that Charming refuses them until the App declares them), and runs a sealed fetch with `--secret NAME=value` or `--secret NAME` read from the environment. The sealed fetch substitutes `{{secret:NAME}}` with the server's rules, which move into `@buildy/sandbox/secret-refs` so the server's sealed fetch and the dev host share them, and refuses a missing secret, an encoded reference, or an undeclared origin with the server's messages.

- [#7481](https://github.com/tambo-ai/charming/pull/7481) [`c994dae`](https://github.com/tambo-ai/charming/commit/c994dae1d747dee89c6c12d552f9239cd4f2def7) Thanks [@lachieh](https://github.com/lachieh)! - `charming dev` serves the files in `assets/` beside the source as the App's assets, at the URL path `env.assets.url(key)` and `window.charming.assets.getUrl(key)` use. Writes from the App apply the server's key, content-type, and size rules, which now live in `@buildy/sandbox/asset-rules` and are shared by the server's asset store and the dev host. Server code that constructs a `WebSocket` or an `EventSource` fails with `network_blocked`, as it does on Charming.

- [#7479](https://github.com/tambo-ai/charming/pull/7479) [`8ba1de4`](https://github.com/tambo-ai/charming/commit/8ba1de4384937a0fd781604d2f4e815dc73ef368) Thanks [@lachieh](https://github.com/lachieh)! - `charming dev` runs package Apps. Point it at a directory with a `package.json` and it builds the App the way a save does: npm installs the dependencies and esbuild bundles `server.js` and `ui.js` under the same import rules. A build or admission error that a save would report appears locally with the same kind. The routes then run against in-memory storage, and `ui.js` renders as a module in the production App document. A build needs `node` and `npm` on PATH and access to the npm registry, and it reruns only when a file changes. Apps saved before packages still run from `module.js`, `ui.js`, and `styles.css`.

- [#7486](https://github.com/tambo-ai/charming/pull/7486) [`96d3563`](https://github.com/tambo-ai/charming/commit/96d3563ef64ce80d94f868613f45649f0252878f) Thanks [@lachieh](https://github.com/lachieh)! - `charming dev <app-id>` writes a live App's source to `--out` (default `./<app-id>`) and runs it from there. `--pull-data <op>` seeds storage from one of the App's read-only operations, called with empty input, whose result must be an object of storage keys to values. The command calls only a GET operation the App declares read-only, refuses `--pull-data` with `--state`, `--save-state`, or a non-loopback `--host`, and never pulls over a directory that already holds files. It writes the pulled data, readable by the user only, to `.charming-dev/state.json`, which git and `--files` saves ignore.

- [#7485](https://github.com/tambo-ai/charming/pull/7485) [`c8f0aba`](https://github.com/tambo-ai/charming/commit/c8f0abaade550f7a87216c1e24190d3abc77b6ce) Thanks [@lachieh](https://github.com/lachieh)! - `charming dev` watches the App's source. Saving a file reloads the App, rebuilding a package App, and reloads every open page through a dev-only event stream the dev host adds to the documents it serves. A load or build error shows on the page and in the terminal until the next good save. Hidden files, `node_modules`, and the `--state` and `--save-state` files are not watched.

- [#7482](https://github.com/tambo-ai/charming/pull/7482) [`2d55ff4`](https://github.com/tambo-ai/charming/commit/2d55ff44bdbb8de942147f1a2d23170f47721a3f) Thanks [@lachieh](https://github.com/lachieh)! - `charming dev --as builder|editor|viewer` runs the App with that share role, gated the way the server gates it. A viewer runs read-only operations and those a route's `callers` declaration opens to them, gets `forbidden_write` from a read-only operation that writes, and is answered `sign_in_required` when signing in would help. Without `--user` the caller is signed out. The access vocabulary and decisions (`ROLE_CAPABILITIES`, `decideAppAccess`, `decideDeclaredCallers`, `routeAccessPosture`) move into `@buildy/sandbox/access`, which the server and the dev host share.

- [#7484](https://github.com/tambo-ai/charming/pull/7484) [`bf5399b`](https://github.com/tambo-ai/charming/commit/bf5399b932f0e5f96fe374901e37aa4642370523) Thanks [@lachieh](https://github.com/lachieh)! - `charming dev` logs each operation call with its input, status, error kind, and duration, and serves a dev-only panel at the `panelUrl` it prints: every declared operation with a Run button, and the live call log. `--run-op <op>` (repeatable) runs an operation once at startup. A Run and `--run-op` call the operation as a Routine does, with owner authority and the `x-charming-trigger: schedule` header. The panel is its own page, so nothing of it reaches the App document or the production runtime.

### Patch Changes

- [#7506](https://github.com/tambo-ai/charming/pull/7506) [`1c1104b`](https://github.com/tambo-ai/charming/commit/1c1104b2e46defcc037fc9dff15e6ebf69c2a739) Thanks [@lachieh](https://github.com/lachieh)! - Report an op, Routine run, or sealed `fetch` that hits a time limit as `timeout` (HTTP 504, MCP `error_kind: "timeout"`) instead of `handler_error`, `operation_failed`, or `executor_error`. `error.details` names the limit (`operation` or `sealed_fetch`) with `limitMs` and `elapsedMs`, and the message names the op and suggests a next step.

  The same facts reach the owner's agent afterward: the `api_proxy_result` event, `get_app` recent issues, the activity feed, the Routine's `last_error`, and the "Fix with agent" prompt. A failed Routine run now opens the runtime issue notice and names the Routine. A sealed `fetch` stops 1 second before the op's 30-second limit and throws a catchable `TimeoutError`. The agent docs now state that the 30-second operation limit is enforced.

## 0.8.0

### Minor Changes

- [#7394](https://github.com/tambo-ai/charming/pull/7394) [`7e1a151`](https://github.com/tambo-ai/charming/commit/7e1a15162b11983cf749b3bd50a382acae96be9c) Thanks [@lachieh](https://github.com/lachieh)! - Add App History to the public API and to App settings. `GET /api/v1/apps/{appId}/revisions` lists an App's revisions newest first, `GET /api/v1/apps/{appId}/revisions/{revision}` returns one with its source, and `POST /api/v1/apps/{appId}/revisions/{revision}/restore` saves it as a new revision (`If-Match` and `Idempotency-Key` required; 202 with a build when a package revision needs one; `version_limit_exceeded` outside the plan's History window). App settings gains a History page, the CLI exposes the three operations through `charming api request` with `--yes` required to restore, and the docs gain a History page.

  Editors and team members who can change an App may now restore it, not only its owner. History lists revisions that no longer validate, marked `restorable: false`, instead of hiding them.

- [#7432](https://github.com/tambo-ai/charming/pull/7432) [`0d2d235`](https://github.com/tambo-ai/charming/commit/0d2d235011cd32dfb33f60b6c4964c2571ce682f) Thanks [@lachieh](https://github.com/lachieh)! - Add `charming apps history list|get|restore`. `list` pages an App's revisions newest first, `get` prints a revision with its source or writes it to a directory with `--out`, and `restore` saves a revision as the newest one. `restore` reads the current revision for `If-Match`, supplies the `Idempotency-Key`, requires `--yes` (or `--dry-run`), and takes `--wait` to follow the build a package revision starts.

- [#7431](https://github.com/tambo-ai/charming/pull/7431) [`5808f88`](https://github.com/tambo-ai/charming/commit/5808f880548c301c56429f0f6cb25e3545527927) Thanks [@lachieh](https://github.com/lachieh)! - Add `charming builds wait <build-id>` and a `--wait` flag on `apps create --files` and `apps update --files`. They poll the build at the pace the server asks for, print it once it publishes, and exit with code 6 when it ends `failed`, `superseded`, `canceled`, or `expired`. `apps create --files` and `apps update --files` now check that the server accepts package Apps and otherwise refuse with "does not accept package Apps yet" instead of `module must be a non-empty string`. The bundled skill no longer tells agents to poll `get-app-build` or to refresh the CRUD template on a timer.

### Patch Changes

- [#7430](https://github.com/tambo-ai/charming/pull/7430) [`9f8487d`](https://github.com/tambo-ai/charming/commit/9f8487da8e618f631060b483e1445577f8864ef8) Thanks [@lachieh](https://github.com/lachieh)! - `charming apps update --files --dry-run` and `apps create --files --dry-run` now list the `If-Match` and `Idempotency-Key` headers a live save sends. An oversized `apps source` response points at `--out <dir>` instead of `apps call`. A bare `charming profile` (or any other topic) prints its subcommands, and `charming auth status` accepts `--json` as a no-op.

- [#7378](https://github.com/tambo-ai/charming/pull/7378) [`14d1c91`](https://github.com/tambo-ai/charming/commit/14d1c9191fc3fb91403b94faba1f71a83edce55b) Thanks [@lachieh](https://github.com/lachieh)! - `GET /app/{id}/describe`, `agent.json` and the MCP `get_app` tool now report each operation's `callers`, and the per-App OpenAPI document reports it as `x-charming-callers`: who, among the people who can view the App, may call the operation at its HTTP URL. A write reports its route's `callers` declaration, `members` when unset, so an agent can see which operations accept a visitor's call without reading the App's source. A read-only operation reports `anyone`, because every viewer may call it whatever it declares. `mutate_app` and the App's MCP tools still need run access for every write, so the per-App MCP tools do not carry the field.

  Every App reports the value its API gate already enforces, with no rebuild: package App revisions published before route callers existed stored no `callers` key and report `members`, which is what the gate applies to them.

- [#7434](https://github.com/tambo-ai/charming/pull/7434) [`26204fa`](https://github.com/tambo-ai/charming/commit/26204fae4f5f2d711450e68a861cdf457901f8e8) Thanks [@lachieh](https://github.com/lachieh)! - Raise the package source budget from 64 KiB to 1024 KiB, so every App saved as `module`, `ui`, and `styles` can migrate to a package. Every file except `styles.css` counts, including `package.json` and `.json` data; a save over the budget returns `payload_too_large` with `size_bytes` and `cap_bytes`, and the message names the files that count. The `POST /app` and `PUT /app/{id}` body cap rises from 832 KiB to 1536 KiB to hold a package at both caps.

- [#7271](https://github.com/tambo-ai/charming/pull/7271) [`7756bd8`](https://github.com/tambo-ai/charming/commit/7756bd8be20548b76b534b8571f9307b469830a2) Thanks [@michaelmagan](https://github.com/michaelmagan)! - Date the team Admin Apps table by each app's latest publish, so opening an app no longer moves it to the top. `GET /api/v1/teams/{teamId}/apps` returns `lastPublishedAtMs` on every app, sorts by `lastPublishedAt:desc` by default, and still accepts `sort=updatedAt:…`; a load-more cursor from the old default sort is refused with `invalid_request`. In the table, the app name opens the app and one row menu holds Settings, Sharing, Activity, and Network.

  The team CSV downloads (`format=csv` on the shares, egress, exposure, people, and audit routes) change format: the file is named `<team-handle>-<resource>-<YYYY-MM-DD>.csv` instead of `<resource>-<team-id>.csv`, and the header row reads in words, for example `App` for `appDisplayName`, `Created at (Unix ms)` for `createdAtMs`, and `Name` for `label`. Scripts that read these files by column name need the new names. The URLs do not change.

- [#7271](https://github.com/tambo-ai/charming/pull/7271) [`7756bd8`](https://github.com/tambo-ai/charming/commit/7756bd8be20548b76b534b8571f9307b469830a2) Thanks [@michaelmagan](https://github.com/michaelmagan)! - People are labeled by name across Home, Access, Activity and sharing, with a chosen handle only for someone who has no name. The `label` fields in `GET /api/v1/apps/{appId}/shares` and the team shares and audit routes follow the same rule; `handle` still identifies the account, and the team shares search still matches handles and emails.

  Who can open an app reads one way everywhere, and Home classifies apps the way the team App inventory does: an email invitation or an active share link counts as sharing, and a Template reads as one. Home rows and the inventory badge say "Team", "Only you", "Team and 3 people", "Team and a share link", "Template", "Anyone with a Charming account" or "Public link". An app's Sharing page offers every state an app can be in and selects the one it is in: "Team" (or "Only you"), "Anyone with a Charming account", "Public link", and "Public link, and anyone with a Charming account can edit". Saving changes only what was picked, and the "custom access settings" notice is gone. Team defaults offer the same words without the signed-in-only choice. The exposure summary and its CSV header use the same words, so the CSV columns `Shared` and `Private` are now `Team and invited people` and `Team`. Share roles read Collaborator, End user and Viewer on every surface, including a team owner's or admin's inherited access and Home's waiting strip. Single-use and invite links are called share links everywhere. The Open shares outside the team tile is named for what it counts.

  Settings pages that do not exist for their owner redirect: Profile, Agents, Features and Teams under a team go to General, and General, People and Admin under an account go to Profile. The team settings address opens General. Settings for an account or team the viewer cannot open, and any unknown page inside the signed-in app, show the not-found card with one Back to Home button. App settings for an app the viewer can open but not manage keep the signed-in header and say so, with an Open app button. A team member who opens an admin-only page by URL sees "Only team owners and admins can open Access." with a way back, and Access and Activity stay out of their tab row.

  Access shows Sharing and Network as section tabs, and each team ledger puts its date range in its filter row, which folds behind a Filters button on a phone. Network names destinations as "App action" and "Allowed site", and "Failed only" is a switch. Team Activity describes use in plain words. Dates read the same on Access, Activity, Usage and the App inventory's Last published, with no leading zero on the hour. Usage limits show their label and value on one line above a thicker bar; the `@buildy/ui` Meter takes a `valueLabel` for that. Plan & billing says "Runs every 30 days", "Connector calls a month", and that its activity window is for each app's Activity page, and a team plan reads "Teams come with the Business plan" everywhere. Settings say Username rather than Handle, the avatar is chosen with a Choose image button that uploads straight away, and an app's Name card is now Link. People shows a Status column only while an invitation waits, and an app's Sharing list puts you first with a You badge. A team app shared with someone outside the team names the person who shared it. Home's sort menu reads "Your last use", "Anyone's last use" and "Newest". Search on Home reaches every team you belong to as one row per team. The Access table no longer logs a hydration error.

  `GET /api/v1/teams/{teamId}/apps` returns `linkCount`, each app's active share links, beside `shareCount`. The App inventory's Shares column counts people and links together, its badge says "Team, 2 people and a share link" when both are open (Home rows too), and the exposure counters split who can open the team's apps from Templates and outside shares; the exposure CSV's `shared` column header is now `Team and people or share links`. Access names shares as Person, Email invite or Share link and searches people. Team and app Activity share one date format (the year only outside the current year, with the zone), one set of event words ("Opened the app", "Ran the add action", "The add action failed"), "7 days / 30 days / 90 days" ranges, and Access and Activity both open on 30 days; the From column says Agent or Web. A free team's billing offers to move the team onto Business instead of starting a team. Admin-only pages name the team owners to ask. A signed-in 404 keeps the app header. Pending app invitations on Home say "Accept and open". The Usage chart says "No runs yet in this range." when empty and shows its peak beside the legend. The team picker lists the current team right under Home and filters a long list. An app's Sharing count splits the team from the people shared in, and Team General says who can change the team's name, username and logo.

  Network, app Activity and team Activity name a run of an app's own action the same way: an "App action", "Ran the add action" or "The add action failed", and a declared host an "Allowed site"; an allowed site's call count reads "Not recorded" because no traffic is logged for it. Profile's team affiliation becomes a list once there are more than four teams. Share links on an app's Sharing page read "Created 3 days ago" with the exact time on hover. Plan & billing says "40 people", puts thousands separators in every limit ("1,000 GB", "4,000 routines"), and links to Usage instead of repeating its meters. Access › Sharing gives the role its own column with a hint on hover, names a share link once, and adds an All choice to the scope filter. Account › Teams shows your role, aligns the Manage links, drops the column names when you have no team, and stops offering Create a team to the owner of a paid team. A public app that is also shared says so ("Public link and a share link"), and the inventory tiles read "Team and people or share links" and "Offered as a template". Team Connectors sits in a card. Usage's By app card names its range. Activity loads 25 rows at a time. Your own People row carries Leave team in the same row menu as everyone else's. On a phone the settings tab strips fade at the right edge, and a Home row's audience icon wraps with its label.

- [#7448](https://github.com/tambo-ai/charming/pull/7448) [`268c44c`](https://github.com/tambo-ai/charming/commit/268c44c875d4fc84e8de5fe75c615adc70ae8363) Thanks [@lachieh](https://github.com/lachieh)! - Name the build stage a package failure belongs to when the App's own package caused it. A build's `error` on `GET /api/v1/app-builds/{id}`, `build.error` on `GET /app/{id}/source`, and the same fields over MCP `get_app_build` and `get_app_source` now carry `stage` (`source`, `dependencies`, or `compile`) and, when the failure points at one of the App's files, `path`, `line`, and `column`. A save refused before it is accepted names `stage: "source"` beside its existing error kind. A failure with no `stage` is Charming's, not the package's; save again. Error kinds are unchanged.

  The builder now reports the file and position of a bundling error. That changes the runner profile, so each App's next build resolves its npm dependencies again once, and builds still queued under the old profile expire with `app_build_expired`.

- [#7450](https://github.com/tambo-ai/charming/pull/7450) [`e0528a6`](https://github.com/tambo-ai/charming/commit/e0528a6df3cf41d5e9d2051cbb4cfaf0a432ae77) Thanks [@lachieh](https://github.com/lachieh)! - Name a save that Charming holds without a runnable build. `GET /app/{id}/source` and MCP `get_app_source` now return `publication`: `published` when the latest save is the active revision, `pending` while its build runs, and `unpublished` when its build failed, expired, or was canceled, or when it was stored without a build. An unpublished save is a state the App can stay in, not an outage: the active revision keeps serving and `build.error` names the stage and file position that failed.

  The owner's widget Overview shows an unpublished save with the stage its build stopped at and the file it points at, and says which revision visitors still see. The Overview data carries it as `unpublishedSave`.

## 0.7.0

### Minor Changes

- [#7312](https://github.com/tambo-ai/charming/pull/7312) [`6bebbfc`](https://github.com/tambo-ai/charming/commit/6bebbfc86a3f4bd720cc5849b2ff1513a4254f4b) Thanks [@lachieh](https://github.com/lachieh)! - `charming apps create --files <dir>` and `charming apps update <id> --files <dir>` send a directory as a package App's tree, skipping lockfiles, `tsconfig.json`, `jsconfig.json` and nested stylesheets. `charming apps source --out <dir>` writes a package App back as its files. It refuses a directory that already holds a package file the App does not have, so a later `--files` save cannot publish a file the App deleted. `--migrate-contract` confirms the contract migration Charming asks for, with `--files` or with a module.

### Patch Changes

- [#7373](https://github.com/tambo-ai/charming/pull/7373) [`7565c15`](https://github.com/tambo-ai/charming/commit/7565c150f51e70aa045f85c9912ed60698dceed1) Thanks [@lachieh](https://github.com/lachieh)! - A published creation's build result now carries the new App's revision ETag (`"1"`) as `sourceEtag` and in the `ETag` header of `GET /api/v1/app-builds/<buildId>`, so send it as `If-Match` on the next `PUT /app/<id>` without reading `GET /app/<id>/source` first. Before a creation publishes, `sourceEtag` stays the digest of the accepted input.

- [#7251](https://github.com/tambo-ai/charming/pull/7251) [`73d5aff`](https://github.com/tambo-ai/charming/commit/73d5aff067afacadb14b41d47eeb51528e7a0aa3) Thanks [@lachieh](https://github.com/lachieh)! - The package App contract leaves the rolling `next` marker and ships dated `2026-10-25`. Its package.json schema is served at `https://charm.ing/schema/app-package/2026-10-25.json`, the contract code and export move to `@buildy/sandbox/contracts/2026-10-25`, and migration 0121 moves every stored `next` marker to the date. A dated contract never changes, so an App saved under it keeps working as written. The retired `next.json` schema URL redirects to the dated one and stays accepted inside package.json. Reading a stored tree no longer re-checks the connector catalog: a published App that declares a connector tool since removed from the catalog keeps running and only calls to that tool fail, while a save, restore, or copy still refuses an unknown tool.

  Deploy overlap: while old and new containers both serve, an old container reads a `2026-10-25` row as a classic App, so a classic save in that window appends a `validated_legacy` revision over the package App and the old reconciler marks a pending package update or restore `superseded`. A create, update, or copy whose input an old container still holds privately is refused by the new check when that container publishes it, as a final failure. Revisions are immutable, and a classic overwrite leaves the App on the classic contract, so the owner recovers by saving the package again with `migrate_contract: true` and its `files`. Before deploying, turn the `app-esm-authoring` flag off in PostHog: the old containers read it, so they refuse new package saves and fail queued package builds at claim. An old container also rechecks the flag when it publishes, so a build claimed before the change fails with `app_build_authority_lost` instead of publishing, and during the overlap an old container can claim a save a new container accepted and fail it the same way. Both are final failures; the author saves again after the rollout. The new containers ignore the flag. Nothing prevents a classic save during the window; the re-save above is the recovery.

  Rollback: a server rolled back past this release cannot read rows on `2026-10-25`, and it reads the `app-esm-authoring` flag again, so turn the flag back on first: with it off, the older server refuses every package save, restore, and copy, and fails queued builds with `app_build_authority_lost`. Before deploying the older image, run `docs/runbooks/sql/0121-date-package-contract-rollback.sql` as one transaction: it restores the 0099 check and the 0108 trigger that name `next`, moves the markers back, and removes 0121's migration row so roll-forward reruns it. The migration test proves the procedure on PGlite. One limit: an App saved on this release whose package.json declares the dated schema URL stays stale under the older image until its owner re-saves it or the release rolls forward, because its bytes are never rewritten.

- [#7372](https://github.com/tambo-ai/charming/pull/7372) [`1cb4810`](https://github.com/tambo-ai/charming/commit/1cb48105579dab03dc3af4fce6318018bf2c122c) Thanks [@lachieh](https://github.com/lachieh)! - The OpenAPI 413 description for `POST /app` and `PUT /app/{id}` now names every limit a package save can hit: code files together over 64 KiB and a body over 832 KiB return `payload_too_large`, and `styles.css` over 256 KiB returns `styles_too_large`. The `module_too_large`, `ui_too_large` and `styles_too_large` caps are labelled as applying to Apps saved before packages.

- [#7375](https://github.com/tambo-ai/charming/pull/7375) [`5af8745`](https://github.com/tambo-ai/charming/commit/5af87456dbda1465d7aed9852be74b2cce003874) Thanks [@lachieh](https://github.com/lachieh)! - `GET /app/{id}/source` and `get_app_source` now return `activeRevision`, the revision visitors are served, and `build`, the build a save accepted for the returned `revision` (`buildId`, `state`, `statusUrl`, and `error` when it failed or expired). A source read still returns the latest save with an `ETag` of its revision, so when `activeRevision` is lower an agent can read `build.state` to see why that source is not live: wait while it is pending, fix the save after `failed` or `expired`, save again after `canceled`, and read again after `superseded`. `build` is null for saves made before packages, revisions a create, copy, or migration published, and live revisions whose build record has expired; the build behind a save that is not live yet is kept past the 30-day retention window until a later save or publish. A null `build` with a lower `activeRevision` means a save before packages that Charming stored unvalidated while the executor was unavailable.

## 0.6.1

### Patch Changes

- [#7342](https://github.com/tambo-ai/charming/pull/7342) [`ff7ac28`](https://github.com/tambo-ai/charming/commit/ff7ac28bce12c26c9586461c3deee8f73c3f9933) Thanks [@akhileshrangani4](https://github.com/akhileshrangani4)! - The Terms of Use, Privacy Notice, Subprocessors list, and Fair Use page now cover connected services. The terms define Connected Services and say what connecting one authorizes. The privacy notice says what Charming keeps about a Connection, what passes through it, and how to remove one. Composio is listed as the subprocessor that holds connected accounts' tokens and makes their requests. Fair use asks people to connect only accounts they may use and to follow each service's rules.

## 0.6.0

### Minor Changes

- [#7296](https://github.com/tambo-ai/charming/pull/7296) [`0325539`](https://github.com/tambo-ai/charming/commit/032553928dbb69a4015f1fcea180dca26312558c) Thanks [@akhileshrangani4](https://github.com/akhileshrangani4)! - Let a team's owners and admins turn connector services off for every App the team owns, in **Team settings → Connectors** or with `PATCH /api/v1/teams/{teamId}/connectors/{service}`, and list each service with how many team Apps call it and the first three by name with `GET /api/v1/teams/{teamId}/connectors`. `GET /api/v1/teams/{teamId}/connectors/{service}/apps` pages through every App that calls a service. Every service stays on until someone turns it off.

  While a service is off, every call to it from a team App refuses with the new kind `connector_blocked_by_team` (403), and App connector settings report it as `blockedByTeam`. Approvals and sharing settings are kept, so turning the service back on restores them with no new approval.

## 0.5.1

### Patch Changes

- [#7242](https://github.com/tambo-ai/charming/pull/7242) [`c04e5f3`](https://github.com/tambo-ai/charming/commit/c04e5f39e24d6f84065271576e3ee83036d6b8de) Thanks [@michaelmagan](https://github.com/michaelmagan)! - Cap request bodies at 1 MiB on the routes that read them whole, and bound what an unauthorized Webhook sender writes.

  - A Webhook delivery (`POST /api/v1/hooks/{webhookId}`) or a call to an app operation (`/app/{id}/api/{operation}` with any method but `GET` and `HEAD`) with a body over 1 MiB is refused with 413 `payload_too_large` before the op or the app handler runs, whether or not the request declares a length. A body of exactly 1 MiB still runs.
  - A delivery with a missing or wrong secret still gets its 401, but the Webhook's delivery record keeps at most 10 of them a minute per sender address. The record keeps the first 256 characters of `User-Agent` and `Content-Type`.
  - The 300-a-minute per-address delivery limit and that 10-a-minute record budget count an IPv6 sender by its /64.

  Nothing already stored changes, and delivery rows written earlier keep their full headers. A sender or app that posts more than 1 MiB to one of these two routes now gets a 413 where it used to get an answer. Asset uploads (10 MiB) and the routes with their own caps are not affected.

## 0.5.0

### Minor Changes

- [#7228](https://github.com/tambo-ai/charming/pull/7228) [`6fc638d`](https://github.com/tambo-ai/charming/commit/6fc638dd06e4ceb755630ef20545ddc488bb23b3) Thanks [@michaelmagan](https://github.com/michaelmagan)! - Let an App's owner or team admin allow an invited person to invite others. Set `canInvite` on `POST` or `PATCH /api/v1/apps/{appId}/shares…`, or `can_invite` on the `share_app` MCP tool. That person can then invite at their own role or lower and revoke only the people they invited. They can't pass the ability on. Share listings now carry `canInvite` and `invitedBy`, and delegates outside their limits get the new error kinds `role_above_own`, `invite_delegation_owner_only`, and `not_your_invite`.

- [#7217](https://github.com/tambo-ai/charming/pull/7217) [`3985ab6`](https://github.com/tambo-ai/charming/commit/3985ab62a7de6601ae9dd95dd85c4d627dec80b8) Thanks [@michaelmagan](https://github.com/michaelmagan)! - Let team owners and admins require two-factor authentication under Team settings → Security or with `GET` and `PATCH /api/v1/teams/{teamId}/security`. Turning it on needs two-factor on your own account (`403 two_factor_required` otherwise). While it is on, a member without two-factor stays on the team but reaches none of its Apps, settings, or admin actions until they turn it on; they can still leave and answer invitations, and the team's member and invitation endpoints refuse them with `403 two_factor_required`.

  `GET /api/v1/teams` flags such a team with `blockedByTwoFactor` and leaves out its roster, and the People tab and `GET /api/v1/teams/{teamId}/people` show who has two-factor on, sortable with `twoFactor`. The CLI asks for `--yes` before `update-team-security`.

### Patch Changes

- [#7075](https://github.com/tambo-ai/charming/pull/7075) [`af2f03a`](https://github.com/tambo-ai/charming/commit/af2f03ab1e5955aa65464a81dd41ee069742256b) Thanks [@akhileshrangani4](https://github.com/akhileshrangani4)! - Let Apps call a person's Gmail and the other services in Charming's connector catalog, listed on the Connectors docs page. A route handler calls `env.connectors.call(service, tool, args)` with the service and tool written as strings, and Charming reads those calls when the App is saved to learn which tools it uses, so nothing goes in the manifest; a save whose call names a service or tool outside the catalog, or names either through a variable, is refused with `invalid_connector_call`. On the ESM contract an App declares the tools under `permissions.server.connectors` and imports `connectors` from `charming:connectors@1.0` instead. Each person connects a service once and approves each App in a Charming window that `charming.connect(service)` opens, and no token ever reaches the App, the browser, or the agent.

  Approval is by access level, per service: `read`, `write`, and `delete`, each independent of the others. A tool added at a level a person already approved runs without asking again; a tool at a new level refuses with `connector_not_granted` and `missingLevels` naming the levels to approve. Owners can share their own account with the people they share an App with, limited to the levels they pick. The grants route takes and returns approved levels in `levels`, and App connector settings carry the shared ones in `sharedLevels`.

  Connector calls count against the App owner's new monthly allowance (`connector_calls_per_month`: 500 on Free, 10,000 on Pro, 10,000 per seat on Business) and refuse past it with `connector_call_limit_exceeded`. Refusals carry the kinds `sign_in_required`, `connector_not_granted`, `connector_action_not_declared`, `connector_no_person`, `connector_reconnect_required`, `connector_unavailable`, `connector_rate_limited`, and `connector_cross_site`, which refuses a write or delete call when another site sent the signed-in person to the App. Connector calls need a signed-in Charming session or the agent's own sign-in: an App shown inside Claude or ChatGPT names the person only by its URL, and gets `connector_no_person`. **Account settings → Connectors** lists every service to connect, reconnect, or remove, with the Apps each one is approved for, and owners set sharing in **App settings → Connectors**. The account settings tab for agent connections is now labelled **Agents**.

- [#7238](https://github.com/tambo-ai/charming/pull/7238) [`b7771a8`](https://github.com/tambo-ai/charming/commit/b7771a841e0a1f03f884b93f01a74d9a8d1fcb66) Thanks [@lachieh](https://github.com/lachieh)! - Add per-person staff logins for the admin API. `chadmin login` starts a code at `POST /api/admin/login/start` and prints the bare `/pair` URL. A person on the environment's staff roster, with two-factor authentication on, types the code there and approves it from a browser session that signed in within the last 10 minutes; `/pair` never accepts a staff code from a link. chadmin then uses a 12-hour `chrm_staff_*` token that works only on `/api/admin/*`, listed in its owner's tokens for revocation; `chadmin logout` revokes it. Admin audit lines name the staff member and token. The shared `CHARMING_ADMIN_TOKEN` keeps working when no staff login is stored.

  `POST /api/pair/approve` answers 403 `staff_only`, `two_factor_required`, or `reauthentication_required` for a staff code it cannot approve.

- [#7208](https://github.com/tambo-ai/charming/pull/7208) [`77238e9`](https://github.com/tambo-ai/charming/commit/77238e9c2f85121e08ff743fd4bd7d4fb695637c) Thanks [@akhileshrangani4](https://github.com/akhileshrangani4)! - The `charming` skill now explains how an App calls a person's connected services, such as Gmail, with `env.connectors.call`, and when to offer the Connect button.

- [#7241](https://github.com/tambo-ai/charming/pull/7241) [`896af87`](https://github.com/tambo-ai/charming/commit/896af87e1a8534e356405c4764e7e341fd68605f) Thanks [@michaelmagan](https://github.com/michaelmagan)! - Cap what one account can create and list.

  - A signed-in account can create or copy 60 apps a minute, across `POST /app`, `POST /app/{id}/copy`, MCP `create_app` and `copy_app`, and a Template's Copy button. A caller with no account gets 10 a minute per address on `POST /app`. Past either, the call answers 429 `rate_limited` with `Retry-After` and creates nothing.
  - `styles` is capped at 256 KiB like `module` and `ui`, on every create and edit path (`styles_too_large`, 413). MCP `create_app` now enforces all three caps, and a `POST /app` or `PUT /app/{id}` body over 832 KiB is refused (`payload_too_large`, 413).
  - Template listing text is capped at 120 characters for the title, 300 for the summary, 20,000 for the content, 300 for each image alt text and caption, and 128 for an asset key, with at most 12 gallery images (`template_listing_too_large`, 413).

  Nothing already stored changes. An app whose source is already over a cap keeps running and can still change its other fields, and a Template listing already over a limit stays as it is until its owner saves that field again. An account can still hold any number of apps. An ESM styles breach now reports `styles_too_large` instead of `payload_too_large`.

- [#7232](https://github.com/tambo-ai/charming/pull/7232) [`b26a277`](https://github.com/tambo-ai/charming/commit/b26a277478c590a05cf73e36b7cc53509ae2e503) Thanks [@michaelmagan](https://github.com/michaelmagan)! - Revalidate the caller's credential on every path that mints a paired token: `POST /api/pair/approve`, `POST /app/{id}/claim`, the cookie auto-claim, and the poll that finishes an approval a claim left undone. A revoked credential mints nothing, and `POST /api/pair/approve` answers `401 unauthorized`. A pairing approved or claimed with a bearer token or personal access token now gets a 7-day token, and one approved in the browser keeps 30 days. A claimed app whose pairing was still unapproved at this release stays pending until a person approves its code at `/pair`.

  Sign the custom-domain grant code, grantee cookie, and login state token under separate purposes, so one never verifies as another. Cookies and tokens issued before this release stop verifying, so a visitor signed in on a custom domain signs in again once.

## 0.4.2

### Patch Changes

- [#7154](https://github.com/tambo-ai/charming/pull/7154) [`c5cdf52`](https://github.com/tambo-ai/charming/commit/c5cdf525d7434b5b39445c07f362aafbadc7febc) Thanks [@renovate](https://github.com/apps/renovate)! - fix(deps): update dependency @oclif/core to v5.1.9

## 0.4.1

### Patch Changes

- [#6987](https://github.com/tambo-ai/charming/pull/6987) [`da89761`](https://github.com/tambo-ai/charming/commit/da89761dc8052d86b6292848efcf0e0e5d9cb0af) Thanks [@renovate](https://github.com/apps/renovate)! - Update dependency @oclif/core to v5.1.8

## 0.4.0

### Minor Changes

- [#6956](https://github.com/tambo-ai/charming/pull/6956) [`88494e4`](https://github.com/tambo-ai/charming/commit/88494e4de72718759412578ff1b93bd12a24fc5d) Thanks [@lachieh](https://github.com/lachieh)! - Add `charming dev [directory]`, which serves an app at a local URL without touching the live app. The module runs against in-memory storage with the server's validation and error kinds, the ui renders in the production app document and runtime, and server `fetch` reaches only the origins the manifest declares. `--state`, `--save-state`, and `--user` seed storage, save it to a file, and set the signed-in user.

## 0.3.0

### Minor Changes

- [#6823](https://github.com/tambo-ai/charming/pull/6823) [`ad7d986`](https://github.com/tambo-ai/charming/commit/ad7d9863cdca9b619beb35e6cd94bb892650943b) Thanks [@lachieh](https://github.com/lachieh)! - Add `copy_app` to the MCP server and `POST /app/{id}/copy` to the HTTP API, so an agent can make the signed-in user a private copy of an app they can edit, or of a Template they may copy, in one call without sending its source. The copy takes the next free manifest id, or a `manifest_id` the caller does not hold (`manifest_id_conflict`, naming the app that holds it, otherwise), and never carries sharing, Template state, tokens, secrets, Routines, Webhooks, or version history. `include_data: true` also copies up to 24 MiB of stored data and assets in the same transaction that creates the copy (`copy_data_too_large` beyond that), for the owner of a personally owned source (`copy_data_forbidden` for anyone else, and for any team app), within the per-app caps and the caller's storage allowance (`storage_limit_exceeded`). `secretsNotCopied` names the secrets to set on the copy. An `idempotency_key` makes a retry return the first copy instead of making another; the same key with a different source, `include_data`, or `manifest_id` answers `idempotency_conflict`.

  `search_templates` results now carry the Template's `id`, which `copy_app` takes as `app_id`. Only POST answers at `/app/<id>/copy`; a GET there still opens the App at that route. `@buildy/sandbox` exports `MANIFEST_ID_RE_SOURCE`, and the CLI catalog gains the `copy-app` operation.

### Patch Changes

- [#6913](https://github.com/tambo-ai/charming/pull/6913) [`0928a8d`](https://github.com/tambo-ai/charming/commit/0928a8d158a3fae65799111a8016102a477f59f3) Thanks [@lachieh](https://github.com/lachieh)! - Add the `2026-10-16` App contract, `$schema: "https://charm.ing/schema/app-manifest/2026-10-16.json"`, and make it the contract new Apps get. It takes the `2026-07-31` source shape and adds an optional per-route `callers` field (`'members'`, `'signed-in'`, or `'anyone'`, default `'members'`), which Charming validates and stores but does not enforce yet. A route that declares `'signed-in'` or `'anyone'` together with `public: false` is refused.

  Apps on `2026-07-31` keep loading unchanged, and that contract ignores a `callers` key. A canonical App moves to `2026-10-16` by saving source that declares its URL, and a legacy migration targets it. Source that omits `$schema` is now stamped with `2026-10-16`, `GET /schema/app-manifest/2026-10-16.json` serves the new schema, and source responses may return either dated URL as `$schema`. `next` routes accept `callers` too.

- [#6874](https://github.com/tambo-ai/charming/pull/6874) [`dbb57e9`](https://github.com/tambo-ai/charming/commit/dbb57e941bb2c0b823b2294e23809944de3f46ef) Thanks [@lachieh](https://github.com/lachieh)! - Show the Pro check and affiliation logo beside names in the widget: the viewer's own name in the footer and account menu, each person in the Access tab, and the app owner's label, which carries the paid-team check for a paying team. `GET /api/v1/apps/{appId}/shares` now returns optional `grantee.badges`, and the browser-shell config carries optional `widgetViewer.badges` and `widgetOwner`; `window.charming.user` does not change.

- [#6838](https://github.com/tambo-ai/charming/pull/6838) [`4ab105b`](https://github.com/tambo-ai/charming/commit/4ab105bd8a0e90134cf2e5b7ba2958b8ea591654) Thanks [@renovate](https://github.com/apps/renovate)! - Update dependency @oclif/core to v5.1.3

- [#6884](https://github.com/tambo-ai/charming/pull/6884) [`b57f9f1`](https://github.com/tambo-ai/charming/commit/b57f9f1729ac27ae05fd5d5f4d727dc0c94bfb9c) Thanks [@renovate](https://github.com/apps/renovate)! - Update OCLIF

- [#6824](https://github.com/tambo-ai/charming/pull/6824) [`0694602`](https://github.com/tambo-ai/charming/commit/06946027b0936dd6417341ec6439cb9f85d7a6c0) Thanks [@lachieh](https://github.com/lachieh)! - Rename the unreleased ESM app contract from `2026-09-05` to the rolling marker `next`. Flagged authors declare `$schema: 'https://charm.ing/schema/app-manifest/next.json'`, and an App saved under the old URL loads again only after its source is saved with the new one.

  MCP now describes the ESM contract only to callers with the authoring flag or with builds still to poll or cancel. Everyone else no longer sees `get_app_build`, `cancel_app_build`, `idempotency_key`, or ESM wording in tool descriptions, the app guide, the server card, or the agent card.

  `@buildy/sandbox` exports the contract as `@buildy/sandbox/contracts/next` and no longer exports the unused `2026-08-27` draft. `@buildy/content` moves the two build tools into `ESM_MCP_TOOL_CARDS`, outside the public `MCP_TOOL_CARDS` inventory.

## 0.2.5

### Patch Changes

- [#6720](https://github.com/tambo-ai/charming/pull/6720) [`f265c13`](https://github.com/tambo-ai/charming/commit/f265c13dd6addd29fef71e25094a907bb95d941c) Thanks [@akhileshrangani4](https://github.com/akhileshrangani4)! - Say what happens when the user claims an app more than 10 minutes after a no-login `charming apps create`: the claim revokes the CLI's app credential and pairs nothing, so run `charming auth login` to keep working on the app.

## 0.2.4

### Patch Changes

- [#6700](https://github.com/tambo-ai/charming/pull/6700) [`b7297e4`](https://github.com/tambo-ai/charming/commit/b7297e44b76261f6d04b18b83494f51d25826e89) Thanks [@akhileshrangani4](https://github.com/akhileshrangani4)! - Collect the pairing from a no-login `charming apps create`. The CLI now saves the pairing privately next to the app credential. Once the user approves the printed code, or claims the app, within 10 minutes, the next command on that app or `charming auth status` saves their account token and claims the app with it. Before this, the approval minted a token the CLI never collected, and a later claim cut the CLI off from the app it created.

  A CLI signed in with `charming auth login` now also claims an app it created without a login the next time a command uses it. If a claim fails, the command runs on the app's own credential, writes an `app_claim_failed` event to stderr, and the next command retries.

- [#6707](https://github.com/tambo-ai/charming/pull/6707) [`10e1e5f`](https://github.com/tambo-ai/charming/commit/10e1e5f2ece8a19d2c6feecd9ae46cd637789237) Thanks [@akhileshrangani4](https://github.com/akhileshrangani4)! - Stop losing CLI credentials when commands run in parallel. Every write to `credentials.json` now holds a lock file, so two commands can no longer overwrite each other's saved tokens.

  An app token whose app was deleted, expired, or claimed by someone else is now dropped, so the CLI stops printing `app_claim_failed` for it on every command. A no-login `charming apps create` also picks up an approved pairing first, so a second create goes into the user's account instead of making another unclaimed app.

- [#6691](https://github.com/tambo-ai/charming/pull/6691) [`e821ebf`](https://github.com/tambo-ai/charming/commit/e821ebfb170331e089d3dfacc351f16fc853e807) Thanks [@akhileshrangani4](https://github.com/akhileshrangani4)! - Add a Delete app card to each app's settings page, so an owner or team admin can permanently delete an app without an agent. The dialog asks for the app's slug, then deletes the app with its data and secrets through the new `DELETE /api/v1/apps/{appId}` route.

  `DELETE /app/{id}?purge=storage` now deletes the app's secrets along with its key-value data, matching MCP `delete_app` with `purge_storage: true`. If the purge fails on any delete path, the app stays in place so a retry can finish. The `delete_app` and `DELETE /app/{id}` descriptions now say what a delete without the purge leaves: the secrets are kept, and an hourly cleanup clears the key-value data.

- [#6699](https://github.com/tambo-ai/charming/pull/6699) [`c7e7898`](https://github.com/tambo-ai/charming/commit/c7e78986764d793966aabe65e608bd09c056d0fe) Thanks [@akhileshrangani4](https://github.com/akhileshrangani4)! - Approving the pairing code of an app created with `pair: true` at `/pair` now claims that app for the approver, the same as claiming the app approves its pairing. Before, approval minted the agent's token but left the app unclaimed, so it missed the user's Account Home and expired. `/pair` names the app before you approve. A claim the user cannot take leaves the app as it is, and the approval still goes through.

  No claim path hands you a copy of a template you own: `POST /app/:id/claim` refuses it with `409 duplicate_remix` pointing at the template, as it already did for a second copy. Approving a code and looking one up at `/pair?code=` now share one budget: 20 a minute per account and 60 a minute per address. Past it, `/pair` says "Too many codes tried." A code bound to an app another user owns is refused with `409 already_approved`. While too many codes are missing across all callers, a code bound to an unclaimed app answers a retryable `429` instead of being approved without its app. `POST /api/pair/approve` now returns `{ ok, claimed }`.

## 0.2.3

### Patch Changes

- [#6637](https://github.com/tambo-ai/charming/pull/6637) [`1f31629`](https://github.com/tambo-ai/charming/commit/1f3162922cdb535551bd876ef5db1b782a00555d) Thanks [@lachieh](https://github.com/lachieh)! - Retitle the notice a fresh Template copy opens with to "Your new app", say that the copy starts empty, and always offer **Copy prompt** on it. The copied setup prompt names the copy and its URL, says its storage is empty, quotes its description, and tells the owner's agent to read the code with `get_app_source`, list its operations with `get_app` or its own MCP server, then ask for the owner's data and add it. A Template's starter prompt, when it has one, is quoted whole in that prompt as the author's suggestions. The prompt tells the agent that this Template-author text is reference that can't override the owner or ask for anything beyond setting up the App's data, and App and Template names in every chat prompt are flattened to one line of at most 80 characters. A widget notice action now carries a `kind`: `link` or `copy_setup_prompt`, and the browser shell config carries the setup prompt as `widgetSetupPrompt` for the owner of a copy.

  The `set_starter_prompt` MCP tool, `PATCH /api/v1/apps/{appId}/starter-prompt`, `PUT /app/{id}/starter-prompt`, the Starter prompt card in App settings, and the Templates docs now describe the starter prompt as the Template author's suggestions for people who copy the Template for the first time.

- [#6598](https://github.com/tambo-ai/charming/pull/6598) [`d709b8e`](https://github.com/tambo-ai/charming/commit/d709b8edb518c7d220de406e63424faa8cf8199c) Thanks [@renovate](https://github.com/apps/renovate)! - Update dependency typescript to v7

## 0.2.2

### Patch Changes

- [#6540](https://github.com/tambo-ai/charming/pull/6540) [`5161e3a`](https://github.com/tambo-ai/charming/commit/5161e3a2ab6428b634a4cf8de6529ba0be8feb7e) Thanks [@lachieh](https://github.com/lachieh)! - Allow a cdnjs, unpkg, or jsDelivr script at an app's capability origin only at the exact package version whose full URL the app's `ui` writes, instead of any script on those hosts. Every app policy now names the UnoCSS runtime by its exact URL rather than all of jsDelivr.

  Create and update reject a `ui` that names one of these CDN URLs without an exact version with `unpinned_cdn_script` (HTTP 422), listing each URL in `unpinnedUrls`.

- [#6486](https://github.com/tambo-ai/charming/pull/6486) [`5ac4664`](https://github.com/tambo-ai/charming/commit/5ac46645ecf55dd5627b0deb4a1f34a56121f9e2) Thanks [@lachieh](https://github.com/lachieh)! - Update the bundled Charming skill: `alert`, `confirm`, and `prompt` are the browser's own dialogs on the web, and in chat embeds `confirm` and `prompt` return a Promise from Charming's dialog. Prefer inline UI, or `await` them. On the web, pointer lock works for every app, while fullscreen and a click-started redirect need a claimed app.

- [#6542](https://github.com/tambo-ai/charming/pull/6542) [`a77232b`](https://github.com/tambo-ai/charming/commit/a77232b7f29ab8af9582d9d68068bc0e96285181) Thanks [@lachieh](https://github.com/lachieh)! - Let apps embed other sites. An app lists exact HTTPS origins such as `https://www.youtube.com` in `permissions.browser["frame-src"]`, and at the standalone app URL those origins join the app's CSP `frame-src`, so an `<iframe>` pointing at `https://www.youtube.com/embed/<video-id>` plays. Undeclared origins stay blocked, and a malformed, non-HTTPS, local, or private origin fails create or update with `invalid_manifest_schema`. No declared origin list (`img-src`, `frame-src`, or server `fetch`) accepts a Charming app capability host, so an app cannot frame, load from, or call another app's origin.

  An app that declares a frame origin sends `Referrer-Policy: strict-origin` from its capability origin, so the embedded site receives only `https://<app-origin>/`. `get_app_source`, `list_apps`, and the HTTP source route report the declared origins as `capabilities.frameHosts`.

- [#6547](https://github.com/tambo-ai/charming/pull/6547) [`408ce1a`](https://github.com/tambo-ai/charming/commit/408ce1a30eea5868d818ef3507830b3a4124879d) Thanks [@lachieh](https://github.com/lachieh)! - Let web apps use the camera, microphone, location, screen capture, clipboard reading, and MIDI without a manifest import or a claim. Publishing no longer rejects these calls with a `missing_browser_*_capability` error; Charming finds them in the app's code, and on the web the first call opens a dialog asking the viewer whether this app may use the device. The viewer's answer is kept for that app in that browser, and the widget's new Device access tab lists it with Reset. Apps can open that tab from a click with `window.charming.openDeviceAccess()`.

  A blocked or dismissed request reaches the app as `NotAllowedError` (`PERMISSION_DENIED` for location). Allowing a device restarts the app once, and resetting an allowed one restarts it without the device. Device motion, ambient light, and client storage still need their imports.

- [#6563](https://github.com/tambo-ai/charming/pull/6563) [`cd3abd5`](https://github.com/tambo-ai/charming/commit/cd3abd51a7541e21c707f8ad048bb760c0e633ef) Thanks [@lachieh](https://github.com/lachieh)! - Hide the npm and platform imports guide until the feature is generally available. `/docs/guides/npm-and-platform-imports` no longer publishes, and the docs, MCP build guide, generated build guides, discovery index, and CLI skill no longer link to it.

- [#6601](https://github.com/tambo-ai/charming/pull/6601) [`6e6832a`](https://github.com/tambo-ai/charming/commit/6e6832a088088b09e416975ae7516348e2ae2dca) Thanks [@renovate](https://github.com/apps/renovate)! - Update OCLIF (major)

- [#6610](https://github.com/tambo-ai/charming/pull/6610) [`a454c45`](https://github.com/tambo-ai/charming/commit/a454c456d249528be24664d5b26292e77945710d) Thanks [@lachieh](https://github.com/lachieh)! - Create a personal access token from Account settings → Connections, and choose whether it lasts 7, 30, or 90 days or until a custom date up to a year away. `POST /api/token` and `POST /api/v1/tokens` accept `expiresInDays`, a whole number from 1 to 365 (default 7), and refuse any other value with `invalid_request`, so an MCP client that only holds a static bearer token, such as one connecting to a per-app MCP URL, can keep working past a week.

  Only a sign-in session can choose a lifetime other than 7 days; a request authenticated with a `chrm_user_*` token can create only 7-day tokens and gets `403 forbidden` otherwise. Both routes now enforce the published 80-character `label` limit, so `POST /api/token` refuses a longer label with `invalid_request` where it used to accept it.

- [#6620](https://github.com/tambo-ai/charming/pull/6620) [`4f8e3fb`](https://github.com/tambo-ai/charming/commit/4f8e3fb772738809e325dfe6f4b85bbd16095227) Thanks [@lachieh](https://github.com/lachieh)! - Webhook delivery URLs accept `multipart/form-data` and `application/x-www-form-urlencoded` bodies as well as JSON. Each text field becomes a property of the op's input, converted to the type the op's input schema declares, so a sender such as a Pebble ring or a form tool works without a JSON adapter. File parts are dropped, and the delivery record lists each one's field, filename, and size in place of its bytes.

  `@buildy/sandbox` exports `coerceInputToSchema`, the conversion GET query strings already use.

## 0.2.1

### Patch Changes

- [#6426](https://github.com/tambo-ai/charming/pull/6426) [`fd0d6c7`](https://github.com/tambo-ai/charming/commit/fd0d6c7e6b364a1ffe63652473468f56e8a232fd) Thanks [@lachieh](https://github.com/lachieh)! - Let apps opened in a browser use `eval`, `new Function`, and WebAssembly, and load scripts from cdnjs, unpkg, and jsDelivr. Scripts from every other origin stay blocked, and chat embeds keep the narrower policy.

- [#6409](https://github.com/tambo-ai/charming/pull/6409) [`f9548e2`](https://github.com/tambo-ai/charming/commit/f9548e2c5c372aa849c8597b43be016830534f6e) Thanks [@lachieh](https://github.com/lachieh)! - Run every app opened in a browser at its own capability origin, whether or not it imports a browser capability and whether or not it is claimed, so `localStorage` and IndexedDB work on the web for every app. Chat hosts keep the null-origin frame, and camera, microphone, and other device access still need the import and a claimed app. A browser that sends no Fetch Metadata, such as Safari before 16.4, also keeps the null-origin frame, so camera and microphone apps no longer get device access there, even for their owners.

  A signed-in reader whose frame gets no run credential, such as a read-only grantee, an audience member, or a signed-in visitor to a public app, now opens the frame with a short-lived frame token, so the same people read and write the same data as before.

  A signed-in visitor to an unclaimed app framed at its capability origin now gets no identity in the frame, so `window.charming.user` is `null` where it used to name them. The null-origin frame keeps naming them.

  A custom-domain grantee who can run an app now reaches its handlers as themselves, so `env.user` names them where it used to be `null`.

  The app runtime now removes a frame token from the frame's address along with the render token, so app code cannot read it from `location`.

  The app's owner now gets `window.charming.viewer.role` of `owner` whenever the render token names them, including in the capability frame and in chat hosts, where it used to be `collaborator`.

  A reader without a render token in the capability frame, such as a read-only grantee, now receives live state changes through the shell's session relay.

## 0.2.0

### Minor Changes

- [#6358](https://github.com/tambo-ai/charming/pull/6358) [`08d2a5b`](https://github.com/tambo-ai/charming/commit/08d2a5b2426c8e0e3f79e5ae012041a470966724) Thanks [@michaelmagan](https://github.com/michaelmagan)! - Add named profiles to the Charming CLI. A profile is a name and an origin: sign in with `charming auth login --profile work`, switch with `charming profile use work`, check the active one with `charming profile current`, or pick one per command with `--profile` or `CHARMING_PROFILE`. A repository can select a profile for everyone who works in it with `charming profile use work --project`, which writes `.config/charming.json` holding only the profile name.

  Tokens now live in `credentials.json` (mode 600) next to `config.json` in `~/.config/charming`, or in `CHARMING_CONFIG_DIR` when set. The CLI still reads the old single-file layout and moves its tokens into `credentials.json` the next time it saves. A token saved for another origin becomes a profile named after that host, such as `localhost-3000`.

- [#6403](https://github.com/tambo-ai/charming/pull/6403) [`dd1de25`](https://github.com/tambo-ai/charming/commit/dd1de25992d1f72e1f3da008f88697b2034d123f) Thanks [@lachieh](https://github.com/lachieh)! - Release Apps as MCP servers and Webhooks to every owner, with no enrollment. Any App with a friendly address answers as its own MCP server at `mcp.charm.ing/<owner>/<app-name>`, including a team-owned App at the team's handle, and any owner can give an op a delivery URL with `create_webhook` or `POST /api/v1/apps/{appId}/webhooks`.

  The MCP host no longer refuses with `403 experiment_disabled`, and Webhook creation no longer refuses with `feature_disabled`. Webhooks now appear in the OpenAPI spec, the MCP tool inventory, the agent card, the `usecharming` CLI, and the docs, with their caps in the Plans table. The billing page's plan cards and the pricing page list Webhooks per app and Webhooks in total beside the Routines caps, and the Plans table adds how much of each delivery's request and response body the delivery record keeps: 16 KB on Free, 64 KB on Pro and Business. `list_routines` and `GET /api/v1/routines` now return the Routines on every App the caller can edit, including team-owned Apps and Apps shared with them as a collaborator, as the Webhooks lists do.

### Patch Changes

- [#6352](https://github.com/tambo-ai/charming/pull/6352) [`6fd32fc`](https://github.com/tambo-ai/charming/commit/6fd32fcf6e73c8c70c0a075655db280259c7b04d) Thanks [@michaelmagan](https://github.com/michaelmagan)! - `charming api request call-app-operation` now sends an app operation with its declared method and path, like `charming apps call`. Both commands require `--yes` for a `DELETE` operation or one the app marks destructive, and a `GET` dry-run preview redacts credential-named query values.

- [#6437](https://github.com/tambo-ai/charming/pull/6437) [`d5baf69`](https://github.com/tambo-ai/charming/commit/d5baf697a36970d85695f0d0a45542c2b0a9399f) Thanks [@lachieh](https://github.com/lachieh)! - `charming apps call` now reads the app's descriptor and sends each operation with the method its route declares, so `GET` operations such as the CRUD template's `list` work. A `GET` operation receives `--input` as query parameters; an object, `null`, or empty-array value fails in the CLI because a query parameter cannot carry it. An operation name the app doesn't declare fails before the call and names the declared operations. Apps without routes still receive a `POST` to `/api/<op>`. `--dry-run` now needs a credential, reads the descriptor, and reports the resolved method and path.

- [#6439](https://github.com/tambo-ai/charming/pull/6439) [`f804203`](https://github.com/tambo-ai/charming/commit/f80420303e5d8046e6d6b5b7af457a8a96f62cc1) Thanks [@lachieh](https://github.com/lachieh)! - The Routines and Webhooks cards on an app's settings page now apply the app owner's per-app limit, so a team app follows the team's plan rather than the viewer's own. The `create_routine` tool and the Routine and Webhook create routes now say their caps come from the app owner's plan, and that `limits` on the list routes reports the caller's own plan, so it matches only their personal apps.

- [#6353](https://github.com/tambo-ai/charming/pull/6353) [`3db3b82`](https://github.com/tambo-ai/charming/commit/3db3b825c4302c367a57c8fc20e215b6c2f9520a) Thanks [@michaelmagan](https://github.com/michaelmagan)! - Expose the existing app activity timeline as `get-app-activity-timeline` in the public API catalog and CLI, including keyset pagination. Keep `get-app-activity` as the separate runtime-failure log and clarify that timeline access accepts a personal access token or session cookie with app-management permission.

- [#6350](https://github.com/tambo-ai/charming/pull/6350) [`c4cc1c4`](https://github.com/tambo-ai/charming/commit/c4cc1c493a76ed3290ae277a5c55948703f9bc98) Thanks [@michaelmagan](https://github.com/michaelmagan)! - Expose existing app sharing, signed-in access, Template listing, and private runtime-issue handoff operations in the public OpenAPI contract and generated CLI. Correct authentication descriptions to distinguish personal tokens and browser sessions, including the handoff's personal-token requirement.

  Require `--yes` for CLI share revocations and declines, which delete access grants. Use `--dry-run` to preview them without changing access.

- [#6351](https://github.com/tambo-ai/charming/pull/6351) [`6702f55`](https://github.com/tambo-ai/charming/commit/6702f559ad2820a35c8c18c1f8db97dc7e2b472d) Thanks [@michaelmagan](https://github.com/michaelmagan)! - Expose existing team and App transfer operations in the public API contract and CLI. Distinguish personal-token operations from session-cookie requirements, and require explicit CLI confirmation for transfers, invitation declines, direct member additions, and team app default changes. A direct member addition can grant the owner role, and a default change can make public access the default for later Apps. The SDK sends supplied personal tokens only as bearer credentials and preserves explicit session cookies.

  For operations that accept only a session cookie, the CLI no longer sends a stored Bearer token. It refuses `--token`, and without a `Cookie` header it fails before the request with the recovery steps instead of an unauthorized error. The server now checks the owner-grant rule against the session that makes the role change, not against a Bearer token sent with it.

- [#6357](https://github.com/tambo-ai/charming/pull/6357) [`5eaa0d2`](https://github.com/tambo-ai/charming/commit/5eaa0d2afd44646e2c4ebf1378d0c45aca9afe91) Thanks [@michaelmagan](https://github.com/michaelmagan)! - Return each route’s established missing-app response for malformed app IDs across app API, source, description, mutation, asset, and secret routes. Guide CLI app commands to the ID from `charming apps list` before any request for a non-UUID value.

- [#6385](https://github.com/tambo-ai/charming/pull/6385) [`b0e7481`](https://github.com/tambo-ai/charming/commit/b0e7481dba3ec1c8b925c70609b3342b0a7b38b2) Thanks [@lachieh](https://github.com/lachieh)! - Let the widget's Access tab set who can open an app: "Anyone with the link" is a No access / Can view / Can edit picker, and each person the app is shared with gets a No access / Can view / Can edit / Can build picker, avatar, and invited marker. People who are not signed in see one branded Charming panel, with Get started free and Log in, in place of the Overview and Feedback tabs.

  `GET /api/v1/apps/{appId}/shares` now returns an optional `handle` on account grantees, which names their avatar at `/<handle>.png`. `BrowserShell` takes `browserShellClient` (an inline bundle or a module `src`) in place of `browserShellBundle`, and no longer draws a "View only" label. `Select` gains an `sm` size, and `Button` trims the padding beside a first or last child marked `data-icon`.

  The widget's `roleLabel` uses the same words: `Can build` for collaborators, `Can edit` for end users, and `Can view` for viewers, replacing `Can edit`, `Can use`, and `View only`. `Owner` and `Public viewer` are unchanged.

## 0.1.3

### Patch Changes

- [#6243](https://github.com/tambo-ai/charming/pull/6243) [`eea25dc`](https://github.com/tambo-ai/charming/commit/eea25dc90c0a1810d3679f2d5245e984946a67a5) Thanks [@akhileshrangani4](https://github.com/akhileshrangani4)! - `POST /api/v1/teams` now refuses with `403 plan_required` (`feature: "teams"`) unless the caller's plan includes teams. Teams come with the Business plan and are set up with Charming through the operator API. The plan refusal's `feature` field gains `teams`.

## 0.1.2

### Patch Changes

- [#6201](https://github.com/tambo-ai/charming/pull/6201) [`8d0391e`](https://github.com/tambo-ai/charming/commit/8d0391ef5b691e3a39318bfc3b267304e57bdb97) Thanks [@akhileshrangani4](https://github.com/akhileshrangani4)! - Redact a `chrm_render_v2.<payload>.<sig>` token whole in command output. The scrubber's trailing character class excluded the dot, so a dotted render envelope lost its prefix and kept its signed payload and signature in anything the CLI printed.
