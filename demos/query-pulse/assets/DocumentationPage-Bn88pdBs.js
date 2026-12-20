import{r,j as e}from"./react-DmYa3LCg.js";import{l as A,L as f}from"./tanstack-DLV04uZE.js";import{D as y,s as k,B as m,a as _,L as x,u as E,b as I,I as D,c as b}from"./index-D_LDYSRu.js";import{B as N,K as O,N as L,O as R,A as S,r as C,M as Q,Q as M,X as q,h as B,i as U}from"./vendor-PsZKZLCf.js";const j=`Query Pulse is an open-source database performance intelligence tool for PostgreSQL and
MongoDB, created by **Rishabh Pandey**.

This guide describes **version {{VERSION}}**. The API schema in \`openapi.json\` is authoritative
for the running build; this page is the task-oriented guide.

## Source

| Repository                                                                  | What it contains                                                               |
| --------------------------------------------------------------------------- | ------------------------------------------------------------------------------ |
| [query-pulse-backend](https://github.com/zykosince94/query-pulse-backend)   | FastAPI API, collector, adapters, rules, AI, demo stack and the demo checklist |
| [query-pulse-frontend](https://github.com/zykosince94/query-pulse-frontend) | This React app, including this documentation page                              |

The two repositories are independent. The backend's committed \`openapi.json\` is the only
contract between them. The frontend generates its TypeScript types from it and talks to the API
on the same origin.

## Documentation

| Where                                                                                            | What                                                                                                        |
| ------------------------------------------------------------------------------------------------ | ----------------------------------------------------------------------------------------------------------- |
| This guide                                                                                       | Getting started, user guide, concepts, API summary, configuration, deployment, security and troubleshooting |
| [Demo checklist](https://github.com/zykosince94/query-pulse-backend/blob/main/DEMO_CHECKLIST.md) | A step-by-step script that walks through every screen with the demo stack                                   |
| [Backend README](https://github.com/zykosince94/query-pulse-backend#readme)                      | Setup, commands and what works today                                                                        |
| [Frontend README](https://github.com/zykosince94/query-pulse-frontend#readme)                    | The UI, commands and API type generation                                                                    |

## License

Query Pulse is licensed under the **Apache License 2.0**. Copyright 2026 Rishabh Pandey.

If you redistribute the project or a derivative of it, keep the \`NOTICE\` file with it, as
section 4(d) of the license requires.

The source repositories contain the full license and notice files:

- [Backend license](https://github.com/zykosince94/query-pulse-backend/blob/main/LICENSE)
- [Backend notice](https://github.com/zykosince94/query-pulse-backend/blob/main/NOTICE)
- [Frontend license](https://github.com/zykosince94/query-pulse-frontend/blob/main/LICENSE)
- [Frontend notice](https://github.com/zykosince94/query-pulse-frontend/blob/main/NOTICE)

## Author

Rishabh Pandey

- <https://github.com/zykosince94>
- <https://zykosince94.github.io>

## A note on the docs

The documentation is part of the frontend, served at \`/documentation\`, and is public. It makes
no API calls. The API's own Swagger UI lives at \`/docs\` and is linked from **API reference**.
`,W='The backend generates its OpenAPI schema from code and commits `openapi.json`. This page\nsummarizes the conventions and endpoint groups; the authoritative, always-current reference is\nthe interactive **Swagger UI**.\n\n- **OpenAPI JSON:** [Download the schema]({{OPENAPI_URL}})\n\nThe frontend talks to the API on the same origin under `/api`. In the local setup, Vite proxies\n`/api`, `/docs` and `/openapi.json` to the backend. In production, the reverse proxy should do\nthe same; see **Self-hosting**.\n\n## Authentication and sessions\n\n- Sign-in creates a signed session cookie named `qp_session`. It is `HttpOnly` and\n  `SameSite=Lax`, and `Secure` when the backend runs with HTTPS-only cookies.\n- The cookie holds only the user id. The server loads the user on every request, so a deleted\n  user is signed out immediately.\n- Sessions last 12 hours by default.\n- The sign-in endpoint returns **429** after 10 failed attempts from one client within 5\n  minutes, with `Retry-After`. Successful sign-ins never count.\n- Every state-changing request with an `Origin` header from another site is refused with\n  **403** before the route runs. Requests without an `Origin` (scripts, curl) are not browser\n  cross-site requests and pass.\n\nThe sign-in endpoints are public. Every other endpoint requires a session; write endpoints also\nrequire a writer (the demo user is read-only).\n\n```http\nPOST /api/auth/login\nContent-Type: application/json\n\n{"username": "admin", "password": "…"}\n```\n\nThe user object:\n\n```json\n{ "username": "admin", "role": "admin", "read_only": false }\n```\n\n| Method and path         | Access  | Purpose                                         |\n| ----------------------- | ------- | ----------------------------------------------- |\n| `GET /api/auth/config`  | Public  | Whether the demo is enabled                     |\n| `POST /api/auth/login`  | Public  | Start a session                                 |\n| `POST /api/auth/demo`   | Public  | Start a read-only demo session; 404 if disabled |\n| `POST /api/auth/logout` | Public  | End the session                                 |\n| `GET /api/auth/me`      | Session | The current user                                |\n\n## Conventions\n\n- Request and response bodies are JSON.\n- Errors use FastAPI\'s shape: `{"detail": "message"}`. Validation errors return **422** with a\n  list of field errors in `detail`.\n- Path ids are PostgreSQL integers; an id outside 1…2,147,483,647 is a **422**, not a server\n  error.\n- Every response carries `X-Request-ID`; the same id appears on the request\'s log line.\n- A time window is either `minutes` (the last N minutes) or `start` with an optional `end`\n  (ISO 8601; UTC when no zone is given). A window must be between one minute and 31 days. An\n  observation belongs to the window when its interval **ended** inside it.\n\n## Ops\n\n| Method and path | Access | Purpose                                                                   |\n| --------------- | ------ | ------------------------------------------------------------------------- |\n| `GET /health`   | Public | Liveness: the process is up                                               |\n| `GET /ready`    | Public | Readiness: `SELECT 1` against the app database; 503 when it cannot answer |\n\n## Data sources\n\n| Method and path                       | Access  | Purpose                                        |\n| ------------------------------------- | ------- | ---------------------------------------------- |\n| `GET /api/sources`                    | Session | List sources                                   |\n| `GET /api/sources/{source_id}`        | Session | One source with its capability checklist       |\n| `POST /api/sources/test`              | Admin   | Test a connection; never saves                 |\n| `POST /api/sources`                   | Admin   | Create a source (only after a successful test) |\n| `PUT /api/sources/{source_id}`        | Admin   | Update a source                                |\n| `POST /api/sources/{source_id}/check` | Admin   | Re-check with the stored settings              |\n| `DELETE /api/sources/{source_id}`     | Admin   | Delete a source                                |\n| `GET /api/collector/status`           | Session | Whether the collector is running               |\n\nA failed connection test is a normal `200` result with `ok: false`; it is not an HTTP error.\nThe error codes are:\n\n| Code                  | Meaning                                              |\n| --------------------- | ---------------------------------------------------- |\n| `unreachable`         | Nothing listening, connection refused or DNS failure |\n| `timeout`             | No answer within the connect timeout                 |\n| `auth_failed`         | Wrong username or password                           |\n| `tls`                 | TLS required/refused, or a certificate problem       |\n| `database_not_found`  | The database does not exist                          |\n| `permission_denied`   | The role cannot read what is needed                  |\n| `unsupported_version` | The server is too old for the requested feature      |\n| `unknown`             | Anything else, with a message that avoids secrets    |\n\nCredentials are never returned. A source response has `has_password`, not the password. A saved\npassword is only sent to the engine, host, port and username it was saved for.\n\n## Workload and collector\n\n| Method and path                                 | Access  | Purpose                                                |\n| ----------------------------------------------- | ------- | ------------------------------------------------------ |\n| `GET /api/workload/health?minutes=60`           | Session | One entry per source with calls, total time and points |\n| `GET /api/sources/{source_id}/trend?minutes=60` | Session | Calls and total time per minute                        |\n| `GET /api/sources/{source_id}/server`           | Session | The latest MongoDB `serverStatus` sample, or null      |\n| `GET /api/collector/status`                     | Session | Collector heartbeat and source count                   |\n\n`minutes` is 5–1440 for trends and health. Every minute in the window has a point, zeros\nincluded; the unfinished current minute is excluded.\n\n## Explorer and plans\n\n| Method and path                            | Access  | Purpose                                                |\n| ------------------------------------------ | ------- | ------------------------------------------------------ |\n| `GET /api/operations`                      | Session | Ranked operations over a window                        |\n| `GET /api/operations/{operation_id}`       | Session | One operation with its metric history                  |\n| `GET /api/operations/{operation_id}/plan`  | Session | The latest plan, or why there is none                  |\n| `POST /api/operations/{operation_id}/plan` | Admin   | Capture a PostgreSQL plan now                          |\n| `GET /api/plans/{plan_id}`                 | Session | One stored plan by id (the exact plan a finding cites) |\n\nList parameters: `sort` = `total_time` (default), `mean_time` or `calls`; `source_id`; `q`\n(literal, case-insensitive, up to 200 characters); `limit` 1–200 (default 50). Ties are ordered\nby operation id, so the order is stable.\n\nA plan response has a `status`:\n\n| Status         | Meaning                                                     |\n| -------------- | ----------------------------------------------------------- |\n| `captured`     | A plan is stored, with the raw JSON and a parsed tree       |\n| `failed`       | EXPLAIN ran and gave no plan; `reason` says why             |\n| `not_captured` | Plans work here, but none has been captured yet             |\n| `unavailable`  | The source cannot produce plans; `reason` and `fix` say why |\n\nPostgreSQL plans are generic plans. MongoDB plans use `queryPlanner` verbosity and are redacted.\nThe admin\'s capture button for a MongoDB operation returns the stored plan unchanged; only the\ncollector holds the command needed to explain one.\n\n## Findings\n\n| Method and path                    | Access  | Purpose                                                                               |\n| ---------------------------------- | ------- | ------------------------------------------------------------------------------------- |\n| `GET /api/findings`                | Session | Findings and status counts; filters: status, source, rule, operation                  |\n| `GET /api/findings/{finding_id}`   | Session | One finding                                                                           |\n| `PATCH /api/findings/{finding_id}` | Admin   | Set status to `open`, `dismissed` or `resolved`                                       |\n| `GET /api/rules`                   | Session | The rule catalogue: id, title, description, evidence strength, confidence, thresholds |\n\nA finding includes its rule, target, title, summary, confidence, evidence strength, suggested\naction, action SQL or `mongosh` command (never executed), facts, evidence items, status and\ntimestamps. Evidence items are operations (a fingerprint and a window), plans (a plan id and a\nnode path) or relation samples, each with an `available` flag for retention.\n\n## AI and settings\n\n| Method and path                             | Access  | Purpose                                                   |\n| ------------------------------------------- | ------- | --------------------------------------------------------- |\n| `GET /api/ai/settings`                      | Session | Provider, model, masked key, provider call count          |\n| `PUT /api/ai/settings`                      | Admin   | Save the provider, model, key and on/off state            |\n| `DELETE /api/ai/settings/key`               | Admin   | Remove the key and turn AI off                            |\n| `GET /api/settings`                         | Session | Collection interval, rules interval and window, retention |\n| `GET /api/findings/{finding_id}/ai/bundle`  | Session | Exactly what would be sent to the provider                |\n| `GET /api/findings/{finding_id}/ai`         | Session | The latest explanation and draft, or null                 |\n| `POST /api/findings/{finding_id}/ai/{kind}` | Admin   | Ask for `explain` or `draft`                              |\n\nAn answer has a `status` of `ok` or `rejected`. Claim text, cited evidence ids and a `cited`\nflag are returned for each claim. A rejected answer includes the reason and is never shown as\nadvice. Answers are cached by a stable hash of the evidence bundle.\n\n## Pagination and limits\n\n- The explorer returns the top 50 by default and reports `total_count` and the window total.\n- `q` is matched literally; `%` and `_` are not wildcards.\n- Source names are unique ignoring case.\n- A connection test gives up within `QP_SOURCE_CONNECT_TIMEOUT_SECONDS` (default 5 seconds) plus\n  a small margin.\n\n## Interactive API docs\n\nOpen the **Swagger UI** link above. It loads the OpenAPI schema and lets you send requests with\nthe browser\'s session cookie, so sign in to the app first. The API itself still enforces\nauthentication and the read-only demo rule.\n',F=`Query Pulse has two processes from one backend codebase, one PostgreSQL database for its own
data, and read-only connections to the databases it monitors.

\`\`\`
React app ──/api──▶ FastAPI API ──────────────────────▶ PostgreSQL
                       │    │                          (sources, observations, plans, findings)
                       │    └─ optional, admin-enabled ─▶ AI provider
                       │                                  (redacted evidence only)
                       │ test connection, capabilities
                       ▼
                   adapters ◀──────────── collector (asyncio, one task per source)
                       │                    PostgreSQL: pg_stat_statements → deltas
                       ▼                    MongoDB: profiler → query shapes
        monitored PostgreSQL / MongoDB       plans, rules → findings
        (read-only credentials)
\`\`\`

## The API

FastAPI serves the UI and the JSON API. It owns:

- Session authentication, the admin/demo roles, the Origin check, the login rate limit and
  request IDs.
- Data-source CRUD and connection tests, with capability checks and encrypted credentials.
- Workload read endpoints: source health, trends, the explorer, operation detail, plans and
  collector status.
- Findings endpoints and status changes.
- AI settings, evidence bundles, answers and citation checks.

The API never writes to a monitored database. It opens a monitored connection only to test it,
re-check capabilities, or capture a plan on demand.

Every write endpoint depends on a writer guard. The frontend hides write actions from the demo
user, and the API returns 403 for them regardless.

## The collector

\`python -m query_pulse.collector\` runs **one instance**, with one asyncio task per enabled
source. It:

- Starts each source at a random offset so they do not all poll at once.
- Picks up added, removed and disabled sources every 30 seconds.
- Gives each cycle a time limit and backs off exponentially (with jitter) after failures.
  Recovery is automatic.
- Re-checks capabilities every 15 minutes, so enabling an extension later turns its feature on.
- Deletes data older than the retention setting once a day.
- Writes a heartbeat, which the container healthcheck and the UI use.

For PostgreSQL it snapshots \`pg_stat_statements\`, computes deltas against a persisted baseline,
stores observations, samples relation statistics, captures generic plans for the busiest
operations and runs the rules.

For MongoDB it reads \`system.profile\` after a persisted cursor, normalizes entries into shapes,
stores one observation per shape per cycle, samples \`serverStatus\`, explains busy read shapes
from in-memory commands, and runs the rules.

Collecting and planning are separated by timeouts: planning gets at most a third of a cycle,
and a planning failure never fails collection. The collector never cancels an app-database
flush halfway.

## Adapters

A thin shared contract covers connection parameters, a probe result and capabilities. Everything
else is engine-specific:

- PostgreSQL: \`pg_stat_statements\`, relation statistics, generic plans.
- MongoDB: \`serverStatus\`, the profiler, shape normalization, \`queryPlanner\` explains.

There is no generic adapter that hides engine differences, and MongoDB operations are never
presented as SQL. Driver errors become codes (\`auth_failed\`, \`timeout\`, \`unreachable\`, \`tls\`,
\`database_not_found\`, \`permission_denied\`, \`unsupported_version\`, \`unknown\`) with a message
saying what to fix.

Monitoring sessions are read-only. PostgreSQL sets \`default_transaction_read_only\`, a
five-second \`statement_timeout\` and \`application_name=query-pulse\`; every monitoring query
carries a \`/* query-pulse */\` comment, which is how the collector excludes its own statements.
MongoDB connects directly to the given node and excludes its own operations by \`appName\`.

## The app database

One PostgreSQL database stores users, sources, credentials (encrypted), capabilities, collector
state, observations, relation samples, plans, findings and AI settings. Plain tables,
time-indexed; no separate telemetry store.

| Entity             | Holds                                                                                                                                                                      |
| ------------------ | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| User               | Admin or read-only demo; argon2id hash; sessions                                                                                                                           |
| DataSource         | Engine, name (unique ignoring case), host, port, database, username, encrypted credential, TLS mode, enabled, version, status, last checked, last error                    |
| SourceCapability   | Source, feature, label, available, reason, fix, checked at                                                                                                                 |
| CollectorState     | Source, last raw snapshot, stats reset, dealloc, last attempt/success, last error, consecutive failures, evictions                                                         |
| CollectorHeartbeat | Started, last beat, host, last retention run                                                                                                                               |
| Fingerprint        | Source, PostgreSQL \`(dbid, userid, queryid, toplevel)\` or MongoDB shape hash, representative text or shape, first and last seen                                            |
| Observation        | Fingerprint, source, interval start/end, Δcalls, Δtotal time, mean, Δrows or documents, Δblocks; indexed on \`(fingerprint, interval_start)\` and \`(source, interval_start)\` |
| RelationStat       | Source, table or index (or collection), time, scans, live/dead rows, size                                                                                                  |
| Plan               | Fingerprint, engine, raw plan JSON, captured at                                                                                                                            |
| Finding            | Rule id, fingerprint or relation, evidence, confidence, suggested action, status                                                                                           |
| AISettings         | Provider, model, encrypted key, masked display, enabled                                                                                                                    |

PostgreSQL and MongoDB share the \`fingerprints\` table; an engine column separates them and
PostgreSQL identity columns are null for MongoDB shapes.

## Read path

The explorer aggregates observations in SQL. A window is either relative (\`minutes\`) or
absolute (\`start\`, optional \`end\`). An observation belongs to a window when its interval ended
inside it: \`(start, end]\` on \`interval_end\`.

- Mean time is \`Σtotal ÷ Σcalls\` over the window, never an average of averages.
- Ties are ordered by operation id, so ranking is stable.
- \`q\` is matched literally and case-insensitively in SQL, so \`%\` and \`_\` are not wildcards.
- Histories use \`date_trunc(..., 'UTC')\` per minute up to six hours and per hour beyond.
- The unfinished current minute is excluded from minute histories.

The API returns typed Pydantic schemas; the frontend types are generated from \`openapi.json\`.

## Plans as evidence

Plans are append-only. A new row is written only when the plan changes; an identical plan just
moves its "last checked" time. A finding cites the exact plan id and node path, so later plans
do not change the evidence behind an existing finding.

PostgreSQL plans are generic plans on normalized \`$1\` text. The planner never executes the
statement. MongoDB plans are \`queryPlanner\` explains of a recent profiled command, redacted
before storage.

## Rules and findings

After a successful collection cycle, the rules run for that source in their own session, over
the rules window. The rule engine:

1. Builds a context from observations, the latest captured plans, table samples and index
   samples.
2. Runs the pure rule functions.
3. Reconciles detections with stored findings: one row per source, rule and target; dismissed
   stays dismissed; resolved reopens only on newer evidence; open auto-resolves after a quiet
   period.

A rule failure never affects collection.

## AI

The AI layer is optional and off by default. The evidence bundle is built by code, redacted, and
shown to the user. The provider is a two-method interface (complete, check). OpenAI and
OpenAI-compatible gateways use Chat Completions with a strict JSON schema; a fake provider is
available only when explicitly enabled and is refused in production.

The server validates the answer's schema and citations, rejects unknown evidence ids and
destructive drafts, and caches successful answers by a stable hash of the bundle. Nothing in an
answer is executed.

## The frontend

The React app is a single-page app. TanStack Router owns the route tree and URL state; TanStack
Query owns server state. Every request goes through one typed \`openapi-fetch\` client generated
from \`openapi.json\`.

The search params on the explorer, operation, findings and documentation pages are validated
totally: every key is returned, invalid values fall back to defaults, and nothing throws.

Charts use ECharts, loaded on demand, with one measure per chart and a "Show data" table for
accessibility and tests. The documentation page is public and static; it does not call the API.

## Key decisions

These choices shape the system:

| Decision                                                        | Why                                                                                   |
| --------------------------------------------------------------- | ------------------------------------------------------------------------------------- |
| One PostgreSQL for app data and telemetry                       | Nothing else to operate; right-sized for a single-tenant tool                         |
| Store per-interval deltas, not cumulative totals                | Resets and evictions are detected instead of producing negative or inflated numbers   |
| PostgreSQL's \`queryid\` is the fingerprint                       | A stable identity for a normalised statement, with no text parsing of our own         |
| Generic plans only; never \`EXPLAIN ANALYZE\` by default          | Planning needs no parameter values and never executes the monitored statement         |
| Signed cookie sessions, same origin, no tokens                  | No credentials in browser storage; no CORS setup                                      |
| One collector instance                                          | One writer per source means no duplicate deltas and nothing to coordinate             |
| Fernet for stored credentials                                   | Authenticated encryption, with key rotation by listing several keys                   |
| Rules detect problems; AI only explains                         | The product works fully with AI off, and every finding is reproducible                |
| One finding per rule and target; dismissals stick               | The list never fills with duplicates, and a dismissal is not undone by the next cycle |
| MongoDB: store shapes and redacted plans, never values          | A monitoring tool should not become another copy of a customer's data                 |
| AI: one provider interface, evidence bundles, checked citations | Answers are limited to evidence the bundle contains, and every citation is verified   |

Each decision is written up, with its context and what it costs, in the backend repository's
[decisions folder](https://github.com/zykosince94/query-pulse-backend/tree/main/docs/decisions).

## Further reading

- [Backend README](https://github.com/zykosince94/query-pulse-backend#readme)
- [Demo checklist](https://github.com/zykosince94/query-pulse-backend/blob/main/DEMO_CHECKLIST.md)
- [Frontend README](https://github.com/zykosince94/query-pulse-frontend#readme)
`,G=`Query Pulse is not a sampler. It reads the statistics the database already records, turns them
into per-interval activity, and then reasons over that activity and the plans behind it.

## PostgreSQL: from counters to intervals

\`pg_stat_statements\` keeps **cumulative** counters per normalized statement. \`calls\` only goes
up. To know what happened in the last minute, Query Pulse takes a snapshot now, compares it with
the previous one, and subtracts:

\`\`\`
delta = current − previous
mean time for the interval = Δtotal_exec_time ÷ Δcalls
\`\`\`

That sounds simple; the hard part is knowing when subtraction would lie.

| Situation                                                                        | What Query Pulse does                                                                                                                                                          |
| -------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| First snapshot for a source                                                      | Stores a **baseline** and records nothing yet. There is no interval to measure.                                                                                                |
| Normal interval                                                                  | Stores one observation per statement that ran: Δcalls, Δtotal time, Δrows, Δshared buffer hits and reads.                                                                      |
| \`pg_stat_statements_reset()\`                                                     | Detects \`stats_reset\` changing, or any counter decreasing, and discards the interval. The current snapshot becomes the new baseline. No negative or inflated number is stored. |
| A statement new since the last snapshot                                          | All of its counters belong to this interval, so its delta is its current value.                                                                                                |
| Evictions (\`dealloc\` rose)                                                       | Some activity was lost. The source shows a warning for an hour and becomes **degraded**, with the fix: raise \`pg_stat_statements.max\`.                                         |
| Collector restart                                                                | The last snapshot is persisted in the app database, so the next interval is correct.                                                                                           |
| A source's engine, host, port, username or database changes, or it is re-enabled | The baseline is cleared, so the next cycle starts fresh instead of counting a lifetime as one interval.                                                                        |

Statement identity is PostgreSQL's own \`(dbid, userid, queryid, toplevel)\`. The same normalized
query is tracked separately per database, per role, and for top-level versus nested execution.
\`queryid\` is the fingerprint; Query Pulse does not build a custom SQL normalizer.

### Relation statistics

Every five minutes by default, the collector samples \`pg_stat_user_tables\` and
\`pg_stat_user_indexes\`: sequential and index scans, live and dead rows, sizes, and whether an
index is unique or a primary key. These samples feed \`PG-UNUSED-INDEX\` and give the plan rules
the table sizes they need.

## MongoDB: from profiler entries to shapes

MongoDB's profiler records each operation with its real values. Query Pulse never stores those
values. It normalizes each entry into a **query shape**:

\`\`\`
{"find": "orders", "filter": {"customerId": 42}, "limit": 20, "lsid": …, "$db": "shop"}
→ {"find": "orders", "filter": {"customerId": "?"}, "limit": "?"}
\`\`\`

The rule: every value becomes \`?\`; every field name and operator stays. Two operations that
differ only in values share a shape. A different field or operator gives a different shape. The
shape's SHA-256 is the fingerprint.

The normalizer uses three contexts:

| Context                                                       | What stays                                                                                |
| ------------------------------------------------------------- | ----------------------------------------------------------------------------------------- |
| Filter (\`find.filter\`, \`$match\`, \`count.query\`, …)            | Field names and operators; every scalar is a value, including strings that start with \`$\` |
| Expression (\`$project\`, \`$group\`, \`$expr\`, …)                 | \`"$field"\` paths are structure and stay; other scalars become \`?\`                         |
| Literal (sort, hint, key pattern, index and collection names) | Directions, names and patterns stay                                                       |

Lists of values (\`$in: [1, 2, 3]\`) become one \`?\`, so list length does not split a shape. Sort
patterns, hints and index or collection names are kept as structure. \`limit\` and \`skip\` become
\`?\`. Session metadata (\`lsid\`, \`$clusterTime\`, \`$db\`, \`$readPreference\`, …) is dropped. Each
aggregation stage is normalized in its own context.

The collector reads \`system.profile\` after a stored cursor (a server timestamp), up to one
second before the server's current time, oldest first. It excludes its own operations by
\`appName\`. It sums one observation per shape per cycle: profiled operations, milliseconds,
documents returned, and documents and index keys examined. \`getMore\`, administrative commands
and \`system.*\` collections are skipped.

**No values are stored or logged.** The newest command of each read shape is held only in the
collector's memory, long enough to run \`explain\`. Plans are redacted before storage. Errors keep
only MongoDB's error code. After a collector restart the in-memory commands start empty, so a
shape gets a new plan only once the profiler records it again.

## Plans: estimates, never execution

### PostgreSQL

Query Pulse runs \`EXPLAIN (GENERIC_PLAN, FORMAT JSON)\` on the normalized statement text. This
works with the \`$1\` placeholders \`pg_stat_statements\` stores, needs no parameter values, and
does not execute the statement. It requires PostgreSQL 16 or later.

The plan text comes from \`pg_stat_statements\`, which any user of that database can influence. A
semicolon (other than a trailing one) is refused, as are non-plannable statements and text cut
off at 10,000+ characters. The statement is run with \`prepare=False\`, because psycopg
auto-prepares after five executions and a prepared EXPLAIN breaks \`$1\`. The session is
read-only.

The collector plans each source's 20 busiest operations every five minutes by total time, and
new hot operations within a cycle. Plans are stored as **immutable evidence**: a new row only
when the plan changes; an identical plan just moves its "last checked" time. A statement that
cannot be planned gets a row with the reason.

### MongoDB

The collector runs \`explain\` at \`queryPlanner\` verbosity, so nothing executes. It rebuilds the
command from the query fields only (no session metadata) and gives it a five-second
\`maxTimeMS\`. Only reads are explained (\`find\`, \`aggregate\`, \`count\`, \`distinct\`; not pipelines
ending in \`$out\` or \`$merge\`). A write gets a plan row saying why.

The output is redacted before storage: filters are normalized, index bounds are kept only when
they are full ranges, limit amounts are dropped, and SBE plan text is dropped.

## Findings: rules over evidence

A rule is data plus one pure function over a \`RuleContext\`. The context is built from what the
collector stored:

- Operation facts over the rules window (default: the last 60 minutes).
- The latest captured plan of each operation.
- The latest table sample of each table.
- Every index sample in the unused-index window (default: 24 hours).

The function returns zero or more \`Detection\`s. It does not touch the database, so every rule is
unit-tested with fixture evidence, including a healthy control that must stay silent.

Two kinds of evidence are labelled differently:

| Evidence kind            | Meaning                                                                                                                        |
| ------------------------ | ------------------------------------------------------------------------------------------------------------------------------ |
| **Plan evidence**        | Read from a captured plan: strong evidence of what the database will do.                                                       |
| **Statistics heuristic** | Inferred from counters, such as an index with zero scans. Check before acting; replicas and statistics resets are not visible. |

Confidence is **high**, **medium** or **low** depending on the rule and what is visible. For
example, \`PG-LEADING-WILDCARD\` is high confidence when the plan shows a literal starting with
\`%\`, and medium when the pattern is a parameter whose value is not recorded. The finding says
so either way.

Rules are **disjoint**, so one problem produces one finding:

- \`PG-SEQSCAN-HOT\` owns a filtered sequential scan that is not a \`LIKE\` scan.
- \`PG-SORT-NO-INDEX\` owns a full scan under a sort under a limit.
- \`PG-LEADING-WILDCARD\` owns a scan answering a \`LIKE\`/\`ILIKE\`.
- \`PG-UNUSED-INDEX\` owns the index sample, not an operation.
- \`MDB-COLLSCAN\` owns a filtered collection scan.
- \`MDB-BLOCKING-SORT\` owns an in-memory sort whose input is not such a scan.
- \`MDB-EXAMINED-RATIO\` owns what is left: an index scan that reads far more than it returns.

### Thresholds

The exact thresholds are in the rule catalogue and in the backend code. Representative values:

| Rule                  | Main conditions                                                                                                             |
| --------------------- | --------------------------------------------------------------------------------------------------------------------------- |
| \`PG-SEQSCAN-HOT\`      | At least 10% of the source's time, at least 10 calls, table of at least 10,000 rows, keeps at most 5% of it                 |
| \`PG-SORT-NO-INDEX\`    | At least 10 calls; a Limit above a Sort above a full scan of a table of at least 10,000 rows                                |
| \`PG-LEADING-WILDCARD\` | At least 10 calls; a LIKE/ILIKE scan of a table of at least 1,000 rows; anchored literals do not fire                       |
| \`PG-UNUSED-INDEX\`     | A non-unique index of at least 1 MB with zero scans in every sample over at least an hour (24-hour window)                  |
| \`MDB-COLLSCAN\`        | At least 10 operations; at least 100 documents examined per returned and at least 1,000 per operation                       |
| \`MDB-BLOCKING-SORT\`   | At least 10 operations; an in-memory SORT whose input is not a filtered collection scan                                     |
| \`MDB-EXAMINED-RATIO\`  | At least 10 operations; at least 50 examined per returned and at least 1,000 per operation; no COLLSCAN or SORT in the plan |

The rules run after a successful collection cycle, about once a minute by default (every cycle
in the demo), over the last 60 minutes. They run in their own session after the cycle commits,
so a rule failure never affects collection.

## Windows and histories

An observation belongs to a window when its interval **ended** inside it: the window is
\`(start, end]\` on \`interval_end\`. Mean time over a window is \`Σtotal ÷ Σcalls\`, never an average
of per-minute averages.

Histories are bucketed in SQL with \`date_trunc(..., 'UTC')\`: per minute for windows up to six
hours, per hour beyond that. Every bucket has a point, zeros included. Minute histories stop at
the last complete minute, so charts do not show a false drop at the right edge. Hour histories
include the current hour.

Retention deletes observations, relation samples, server samples and stale plans older than 14
days by default. A finding keeps its facts after its evidence ages out; an evidence link then
reports itself unavailable.

## AI: explain and draft, never decide

The AI assistant is a second step after the rules, not a detector.

- **Evidence bundle.** Built by code from the finding: the rule, the finding's facts, the
  operation's metrics over the finding's window, the cited plan node by node or stage by stage,
  and the table or index samples it cites. Every item has an id such as \`fact:table_rows\` or
  \`plan:0.1\`.
- **Redaction.** SQL literals become \`?\`; MongoDB shapes and plans are already redacted.
  Bundles contain no credentials, hosts, ports, usernames, database names or connection
  strings. The source is described by engine and version only. The finding's free-text summary
  is not sent.
- **Checked citations.** The model must return JSON and cite evidence ids. The server rejects
  any answer that cites an id not in the bundle. Claims without a citation are kept but flagged
  as uncited.
- **No actions.** Drafts are text to copy. Destructive statements are rejected: \`DROP TABLE\`,
  \`DROP DATABASE\`, \`DROP SCHEMA\`, \`DROP ROLE\`, \`TRUNCATE\`, \`DELETE\`, \`UPDATE\`, \`INSERT\`, \`ALTER
  SYSTEM\`, \`ALTER ROLE\`, \`GRANT\`, \`REVOKE\`, and MongoDB \`drop\`, \`dropDatabase\`, data-changing
  calls or setting changes. \`DROP INDEX\` is allowed, because it is the unused-index fix.
- **Caching.** A successful answer is cached by a stable hash of the bundle (numbers rounded to
  two significant figures, sample timestamps left out), so per-minute drift does not make an
  answer stale. Rejected answers are not stored.
- **Off by default.** No provider request is made until an admin saves a key and turns the
  assistant on. The key is encrypted, shown only by its last four characters, and never logged.

The demo ships sample answers for the seven planted problems. They pass the same checks and are
labelled as written in advance. A real provider's answer is never overwritten by a sample.
`,H="The backend reads `QP_`-prefixed environment variables (and a local `.env` file) at startup and\nvalidates them. A missing or invalid required value stops the process with a clear message\ninstead of failing later during a request. `.env` is local and ignored; never commit secrets.\n\nThe values below describe version {{VERSION}}. The backend's `settings.py` and `.env.example`\nare authoritative for your build.\n\n## Required values\n\n| Variable            | Why it is required                                                                                                                               |\n| ------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------ |\n| `QP_SESSION_SECRET` | Signs the session cookie. At least 32 characters. Rotating it signs everyone out.                                                                |\n| `QP_FERNET_KEY`     | Encrypts stored source passwords. One Fernet key, or several comma-separated keys for rotation. **Losing it makes stored passwords unreadable.** |\n| `QP_ADMIN_PASSWORD` | The admin account. At least 8 characters.                                                                                                        |\n| `QP_DEMO_PASSWORD`  | Required when `QP_DEMO_ENABLED=true`.                                                                                                            |\n\nGenerate them:\n\n```bash\n# Session secret\npython -c \"import secrets; print(secrets.token_urlsafe(48))\"\n\n# Fernet key\npython -c \"from cryptography.fernet import Fernet; print(Fernet.generate_key().decode())\"\n```\n\nSeveral comma-separated Fernet keys rotate credentials: the first encrypts, all decrypt.\n\n## Core\n\n| Variable                            | Default                                                                | Purpose                                                                   |\n| ----------------------------------- | ---------------------------------------------------------------------- | ------------------------------------------------------------------------- |\n| `QP_ENVIRONMENT`                    | `dev`                                                                  | `dev`, `test` or `prod`. `prod` adds safety checks.                       |\n| `QP_DATABASE_URL`                   | `postgresql+psycopg://querypulse:querypulse@localhost:5432/querypulse` | The app's own PostgreSQL database                                         |\n| `QP_SESSION_SECRET`                 | — (required)                                                           | Signs session cookies                                                     |\n| `QP_SESSION_HTTPS_ONLY`             | `false`                                                                | Adds the `Secure` cookie flag. Must be `true` when `QP_ENVIRONMENT=prod`. |\n| `QP_SESSION_MAX_AGE_SECONDS`        | `43200` (12 hours)                                                     | Session lifetime                                                          |\n| `QP_FERNET_KEY`                     | — (required)                                                           | Encrypts stored credentials; comma-separate keys to rotate                |\n| `QP_SOURCE_CONNECT_TIMEOUT_SECONDS` | `5`                                                                    | How long a connection test or check waits (maximum 60)                    |\n\n`QP_ENVIRONMENT=prod` also refuses the fake AI provider and any secret that still holds a value\npublished in the repository's demo files. It never changes the API's behaviour beyond these\nsafety checks.\n\n## Collector\n\n| Variable                                | Default | Purpose                                                                            |\n| --------------------------------------- | ------- | ---------------------------------------------------------------------------------- |\n| `QP_COLLECTOR_INTERVAL_SECONDS`         | `60`    | Collection interval per source                                                     |\n| `QP_COLLECTOR_CYCLE_TIMEOUT_SECONDS`    | `30`    | Time limit for one collection cycle                                                |\n| `QP_COLLECTOR_MAX_BACKOFF_SECONDS`      | `300`   | Longest wait between attempts after failures                                       |\n| `QP_COLLECTOR_RELATION_STATS_SECONDS`   | `300`   | How often table and index statistics are sampled                                   |\n| `QP_COLLECTOR_CAPABILITY_CHECK_SECONDS` | `900`   | How often capabilities are re-checked                                              |\n| `QP_COLLECTOR_REFRESH_SECONDS`          | `30`    | How often the collector picks up added/removed sources and writes its heartbeat    |\n| `QP_COLLECTOR_PLAN_SECONDS`             | `300`   | How often each source's busiest operations are all re-planned                      |\n| `QP_COLLECTOR_PLAN_TOP_N`               | `20`    | How many of each source's busiest operations are planned (1–200)                   |\n| `QP_COLLECTOR_PROFILE_MAX_ENTRIES`      | `10000` | MongoDB: profiler entries read per cycle at most                                   |\n| `QP_COLLECTOR_SAMPLE_CACHE_SIZE`        | `500`   | MongoDB: read shapes per source whose newest command is held in memory for explain |\n| `QP_RETENTION_DAYS`                     | `14`    | Delete observations, samples and stale plans older than this, once a day           |\n\n## Findings\n\n| Variable                                 | Default | Purpose                                                   |\n| ---------------------------------------- | ------- | --------------------------------------------------------- |\n| `QP_RULES_INTERVAL_SECONDS`              | `60`    | How often each source's rules run                         |\n| `QP_RULES_WINDOW_MINUTES`                | `60`    | The window the rules look at                              |\n| `QP_RULES_UNUSED_INDEX_MIN_SPAN_SECONDS` | `3600`  | How long an index must show zero scans to count as unused |\n| `QP_RULES_UNUSED_INDEX_WINDOW_HOURS`     | `24`    | How far back index samples are read                       |\n| `QP_FINDING_RESOLVE_AFTER_SECONDS`       | `3600`  | An open finding not seen for this long resolves itself    |\n\n## AI assistant\n\n| Variable                    | Default                     | Purpose                                                                 |\n| --------------------------- | --------------------------- | ----------------------------------------------------------------------- |\n| `QP_OPENAI_BASE_URL`        | `https://api.openai.com/v1` | OpenAI or an OpenAI-compatible gateway                                  |\n| `QP_AI_TIMEOUT_SECONDS`     | `60`                        | How long one provider request may take (maximum 300)                    |\n| `QP_AI_ALLOW_FAKE_PROVIDER` | `false`                     | Offers the fake provider for tests. Refused when `QP_ENVIRONMENT=prod`. |\n\nThe provider key itself is not an environment variable: an admin saves it in **Settings**,\nwhere it is encrypted and shown only by its last four characters.\n\nFor a gateway, point `QP_OPENAI_BASE_URL` at it (for example\n`https://openrouter.ai/api/v1`). The provider stays \"OpenAI\" in Settings, and model ids may look\nlike `author/model:tag`. Prefer a model whose provider supports structured outputs.\n\n## Logging and security\n\n| Variable                  | Default                             | Purpose                                                                   |\n| ------------------------- | ----------------------------------- | ------------------------------------------------------------------------- |\n| `QP_LOG_FORMAT`           | `json`                              | `json` (one object per line) or `text`                                    |\n| `QP_LOG_LEVEL`            | `INFO`                              | `DEBUG`, `INFO`, `WARNING` or `ERROR`. PyMongo's loggers stay at WARNING. |\n| `QP_ALLOWED_ORIGINS`      | —                                   | Comma-separated extra origins allowed to make state-changing requests     |\n| `FORWARDED_ALLOW_IPS`     | `*` in the supplied Compose network | Proxy addresses trusted to supply forwarded client IPs to the Docker API  |\n| `QP_LOGIN_MAX_FAILURES`   | `10`                                | Failed sign-ins per client before sign-in is refused                      |\n| `QP_LOGIN_WINDOW_SECONDS` | `300`                               | The window those failures are counted in                                  |\n\nThe `FORWARDED_ALLOW_IPS` wildcard trusts the private proxy network because the supplied API port\nis loopback-only. Set the actual proxy IP or subnet if the API can be reached directly or through\nanother network.\n\n## Accounts\n\n| Variable            | Default                      | Purpose                                            |\n| ------------------- | ---------------------------- | -------------------------------------------------- |\n| `QP_ADMIN_USERNAME` | `admin`                      | Admin username                                     |\n| `QP_ADMIN_PASSWORD` | — (required)                 | Admin password, at least 8 characters              |\n| `QP_DEMO_ENABLED`   | `false`                      | Creates the demo user and enables **Try the demo** |\n| `QP_DEMO_USERNAME`  | `demo`                       | Must differ from the admin username                |\n| `QP_DEMO_PASSWORD`  | — (required if demo enabled) | Demo user's password                               |\n\nThe environment is the only source of truth for accounts. The bootstrap command creates what\nthe environment names and removes admin or demo accounts it does not name. Renaming the admin\nusername creates the new account and removes the old one; the removed account's sessions stop\nworking on their next request.\n\n## Frontend\n\n| Variable             | Default                               | Purpose                                                                                                   |\n| -------------------- | ------------------------------------- | --------------------------------------------------------------------------------------------------------- |\n| `QP_BACKEND_URL`     | `http://localhost:8000`               | Where the Vite dev server proxies `/api`, `/docs` and `/openapi.json`                                     |\n| `QP_OPENAPI_SOURCE`  | `../query-pulse-backend/openapi.json` | Spec used by `npm run gen:api` (a path or URL)                                                            |\n| `QP_API_DOCS_URL`    | `/docs`                               | The Swagger UI link used by this documentation page. Use an absolute URL if the API is on another origin. |\n| `QP_SITE_ADDRESS`    | `:80`                                 | Container image only: the public host name Caddy serves (HTTPS) or `:80` for plain HTTP                   |\n| `QP_API_UPSTREAM`    | `app:8000`                            | Container image only: where Caddy proxies `/api`, `/docs` and `/openapi.json`                             |\n| `E2E_ADMIN_USERNAME` | `admin`                               | Playwright admin username                                                                                 |\n| `E2E_ADMIN_PASSWORD` | `admin-demo-password`                 | Playwright admin password                                                                                 |\n\n## Development, tests and CI\n\nThese are not product settings, but they are useful when working on the project.\n\n| Variable                                  | Default               | Purpose                                                     |\n| ----------------------------------------- | --------------------- | ----------------------------------------------------------- |\n| `QP_ACCEPTANCE_URL`                       | unset                 | Runs the acceptance tests over HTTP against a running stack |\n| `QP_ACCEPTANCE_ADMIN_PASSWORD`            | `admin-demo-password` | Password for those tests                                    |\n| `QP_ACCEPTANCE_WAIT_SECONDS`              | `240`                 | How long they wait for collection                           |\n| `QP_TEST_POSTGRES_IMAGE`                  | `postgres:16`         | Image for the integration tests                             |\n| `QP_TEST_MONGO_IMAGE`                     | `mongo:7`             | Image for the integration tests                             |\n| `QP_FUZZ_EXAMPLES`                        | `20`                  | Schemathesis examples per API operation                     |\n| `QP_AI_EVAL_API_KEY` / `QP_AI_EVAL_MODEL` | unset                 | The manual AI evaluation run                                |\n\nThe demo stack adds its own values for the seed and workload:\n\n| Variable                   | Default in the demo                                                 | Purpose                                |\n| -------------------------- | ------------------------------------------------------------------- | -------------------------------------- |\n| `QP_DEMO_DSN`              | `postgresql://postgres:postgres@demo-postgres:5432/shop`            | Where the seed connects                |\n| `QP_DEMO_WORKLOAD_DSN`     | `postgresql://shop_app:shop-app@demo-postgres:5432/shop`            | The workload's role                    |\n| `QP_DEMO_RATE`             | `20`                                                                | PostgreSQL queries per second          |\n| `QP_DEMO_CUSTOMERS`        | `20000`                                                             | Seeded customers                       |\n| `QP_DEMO_PRODUCTS`         | `5000`                                                              | Seeded products                        |\n| `QP_DEMO_ORDERS`           | `200000`                                                            | Seeded orders                          |\n| `QP_DEMO_MONGO_URL`        | `mongodb://mongo:27017/?directConnection=true`                      | Where the MongoDB seed connects        |\n| `QP_DEMO_MONGO_RATE`       | `10`                                                                | MongoDB operations per second          |\n| `QP_DEMO_MONGO_ORDERS`     | `50000`                                                             | Seeded MongoDB orders                  |\n| `QP_DEMO_MONGO_PRODUCTS`   | `20000`                                                             | Seeded MongoDB products                |\n| `QP_DEMO_APP_DATABASE_URL` | `postgresql+psycopg://querypulse:querypulse@app-db:5432/querypulse` | Lets the demo attach sample AI answers |\n\nThe compose demo also shortens the collection interval to 15 seconds, runs the rules every\ncycle, samples relation statistics every minute and treats an index as unused after two\nminutes. Those are demo values, not production defaults.\n\n## Validation rules worth knowing\n\n- `QP_SESSION_SECRET` must be at least 32 characters.\n- `QP_FERNET_KEY` must be one or more valid Fernet keys.\n- `QP_ADMIN_PASSWORD` must be at least 8 characters.\n- `QP_DEMO_USERNAME` must differ from `QP_ADMIN_USERNAME`.\n- `QP_ENVIRONMENT=prod` requires `QP_SESSION_HTTPS_ONLY=true`.\n- `QP_ENVIRONMENT=prod` refuses `QP_AI_ALLOW_FAKE_PROVIDER=true`.\n- `QP_ENVIRONMENT=prod` refuses the demo session secret, Fernet key, admin and demo passwords,\n  and the demo database password from `compose.yaml` and `.env.example`; the message names the\n  variables to change.\n- Connection timeouts are capped at 60 seconds; AI timeouts at 300 seconds.\n\n## Where settings are shown\n\nThe **Settings** page shows the AI provider, model and masked key, and the collection interval,\nrules interval, rules window and retention read-only. The read-only values come from the\nbackend's environment; change them there and restart the API.\n",z=`The demo database is an e-commerce schema with a workload that runs each planted problem next
to a healthy control. The controls matter: they prove the rules stay silent when the pattern is
not there.

The seed uses **20,000 customers**, **5,000 products** and **200,000 orders** in PostgreSQL,
and **50,000 orders** and **20,000 products** in MongoDB. The workload runs about **20 queries
per second** on PostgreSQL and **10 operations per second** on MongoDB. The local stack uses a
15-second collection interval, runs the rules every cycle and samples table and index statistics
every minute, so the tour is quick. Production defaults are slower; see **Configuration**.

## The planted problems

| ID  | Planted problem                                             | Healthy control                            | Expected finding      |
| --- | ----------------------------------------------------------- | ------------------------------------------ | --------------------- |
| P1  | Orders looked up by \`customer_id\`, which has no index       | Customer by primary key                    | \`PG-SEQSCAN-HOT\`      |
| P2  | Latest 20 orders sorted by \`created_at\`, which has no index | Order by primary key                       | \`PG-SORT-NO-INDEX\`    |
| P3  | Product search with \`LIKE '%term%'\`                         | Products by indexed category               | \`PG-LEADING-WILDCARD\` |
| P4  | \`idx_orders_legacy_lookup\`: a large index nothing uses      | Orders by primary-key range                | \`PG-UNUSED-INDEX\`     |
| M1  | Orders by \`customerId\`, which has no index                  | Order by \`_id\`; order by indexed \`orderNo\` | \`MDB-COLLSCAN\`        |
| M2  | Latest 20 orders sorted by \`placedAt\`, which has no index   | Latest 20 by \`_id\` (index order)           | \`MDB-BLOCKING-SORT\`   |
| M3  | Products by an unanchored \`$regex\` on the indexed \`sku\`     | Products by an anchored \`^SKU-0…\` prefix   | \`MDB-EXAMINED-RATIO\`  |

## 1. Start and add the sources

Follow **Getting started**. Add \`Demo PostgreSQL\` and \`Demo MongoDB\`, then give the collector a
couple of minutes.

## 2. The health strip

The Workload home page shows one card per source:

- Status: **Healthy**, **Degraded** or **Failing**.
- The last hour's calls (profiled operations for MongoDB) and execution time.
- A calls-per-minute sparkline.
- When the source was last collected.
- An **Incomplete** badge if PostgreSQL has been evicting statements from
  \`pg_stat_statements\`, or a profiler warning if MongoDB's \`system.profile\` overflowed.

If the collector is not running, the page says so. The current unfinished minute is left out of
every trend, so a chart never shows a false drop at its right edge.

## 3. The workload explorer

Open the Workload page and rank by **Total time** over the last hour.

- Row 1 should be the \`customer_id\` lookup (P1), taking a large share of the source's execution
  time.
- Row 2 should be the latest-orders sort (P2).
- Change the range to **Last 15 minutes**: P1 stays first.
- Rank by **Calls**: the primary-key lookups (the controls) move to the top. They are frequent
  but cheap.
- Type \`orders\` in **Statement or shape contains** and press Enter: only operations on
  \`orders\` remain.
- **Lock range**, then **Copy link** and open it in a private window. The same fixed dates,
  ranking and filter reopen. **Show data** on the calls-vs-mean chart lists the same numbers.

## 4. Open P1 and read its plan

Click the P1 row.

- The header shows the statement, its source, and when it was first and last seen.
- The metric tiles show total time with its share, calls, mean time, rows, and the cache hit
  ratio.
- Two charts show execution time and calls per minute. **Show data** lists every minute.
- The **Query plan** shows a **Seq Scan on \`orders\`**, highlighted "Reads the whole table", with
  an estimated cost, about ten rows, and a filter on \`customer_id\`.
- **Raw plan** opens the EXPLAIN JSON that was stored.

![The P1 plan: a Seq Scan on orders flagged "Reads the whole table"](/demos/query-pulse/documentation/screenshots/operation-plan-p1.jpg)

_The plan card, with the AI draft that explains the same finding above it._

Open P2: its plan has a **Sort** on \`created_at DESC\` under a **Limit**. A healthy control's
plan uses an index instead.

As the read-only demo user, the plan is visible but there are no capture or write buttons.

## 5. Findings

After about three minutes (P4 needs two minutes of index samples), **Findings → Open**, filtered
to the PostgreSQL source, shows exactly four findings:

| Rule                  | Target                                 | Evidence                                                |
| --------------------- | -------------------------------------- | ------------------------------------------------------- |
| \`PG-SEQSCAN-HOT\`      | The \`customer_id\` lookup (P1)          | Plan                                                    |
| \`PG-SORT-NO-INDEX\`    | The latest-orders sort (P2)            | Plan                                                    |
| \`PG-LEADING-WILDCARD\` | The product search (P3)                | Plan; medium confidence when the pattern is a parameter |
| \`PG-UNUSED-INDEX\`     | \`public.idx_orders_legacy_lookup\` (P4) | Statistics heuristic                                    |

None of the controls produces a finding.

![A finding card: the MongoDB collection scan](/demos/query-pulse/documentation/screenshots/findings.jpg)

_An example card: the rule, confidence, evidence kind, facts and suggested next step._

On each card:

- The facts are the real numbers behind the finding.
- The suggested next step is SQL to review, with **Copy**. Query Pulse never runs it.
- **Evidence** links point at the observation window, the exact cited plan node, and the table
  or index sample.
- **Mark resolved** and **Dismiss** change the status. A dismissed finding stays dismissed
  across later collection cycles. A resolved finding reopens only when new evidence shows the
  problem again. An open finding resolves itself when the problem has not been seen for an hour
  (the default; shorter in the demo).

Click the P1 **Plan #…** link: the operation page opens the exact plan the finding cites, with
the sequential scan outlined as "Cited by the finding". **Show the latest plan** returns to the
current plan.

## 6. MongoDB

A minute or two after adding \`Demo MongoDB\`:

- The health strip's MongoDB card counts **profiled operations** rather than calls.
- The explorer mixes both engines. Filter to the MongoDB source: the thousands of
  \`customerId\` lookups, each with a different value, appear as **one** shape:
  \`{"find":"orders","filter":{"customerId":"?"}}\`.
- Open M1. It is titled **Query shape**, shows \`find on shop.orders\`, and reports operations,
  documents returned, and **examined per returned** (a full collection scan of about 50,000
  documents for a handful of rows). The plan viewer shows a **COLLSCAN** flagged "Reads the
  whole collection". There is no capture button: MongoDB plans
  come only from the collector, from a command it holds in memory.

![The M1 plan: a COLLSCAN on shop.orders](/demos/query-pulse/documentation/screenshots/mongodb-plan-m1.jpg)

_The COLLSCAN filter shows the field name with \`?\` in place of the value._

- The source detail page shows a **Server** panel from \`serverStatus\`: uptime, replica-set role,
  connections, WiredTiger cache and operations per second. Rates need two samples, so they show
  as "–" right after the first sample or a restart.

Findings filtered to MongoDB show exactly three: \`MDB-COLLSCAN\` (M1), \`MDB-BLOCKING-SORT\` (M2)
and \`MDB-EXAMINED-RATIO\` (M3). M1 and M2 are plan evidence; M3 is a statistics heuristic and is
marked high confidence when the regex is unanchored and the index bounds cover the whole index.
The M1 and M2 cards suggest a \`mongosh\` \`createIndex\` command; the M3 card suggests anchoring the
regex or using a text/search index.

### The profiling-off gap

Add a MongoDB source for the \`inventory\` database (host \`mongo\`, port \`27017\`, no credentials)
and test the connection. The capability checklist shows the profiler as unavailable, with the
exact command that would enable it. Filter the explorer to that source: a notice explains that
its operations are not collected, why, and the fix, instead of showing an empty list.

The demo seed turns profiling on for \`shop\` only. Query Pulse never turns it on for you.

## 7. Sample AI answers

A fresh demo stack has AI **off**, so it makes no provider requests. The demo still stores answers
written in advance for all seven planted problems. Open the AI assistant on P1:

- An explanation and a draft fix, each labelled **Sample answer** ("Written in advance for the
  demo, not generated live").
- Every claim lists the evidence ids it cites; a claim without evidence is flagged.
- The draft is SQL or a \`mongosh\` command to copy. It is never executed.
- **View what is sent** shows the exact redacted evidence bundle: the rule, facts, plan nodes,
  and table or index samples. It contains no host, username, password or query literal.

![The AI assistant showing a sample explanation and draft](/demos/query-pulse/documentation/screenshots/ai-assistant.jpg)

_Every claim cites an evidence id; the draft is text to copy, never run._

To get live answers, an admin configures a provider in **Settings** and turns the assistant on.
The demo's sample answers are never overwritten by a real provider.

## 8. Read-only demo

Sign out and choose **Try the demo**. The badge in the header says **Read-only demo**. Everything
is visible; add, edit, delete, capture, dismiss and AI-request buttons are disabled or hidden.
The backend returns **403** on every write for the demo user, so the rule is enforced in both
places.

## 9. Reset

To return to a clean demo:

\`\`\`bash
docker compose down -v
docker compose up -d --build --wait
\`\`\`

This deletes the app database, the demo PostgreSQL data and the MongoDB data.
`,V=`This guide covers a **self-hosted, trusted deployment** for your own team. It does not describe
a public multi-tenant service. Query Pulse has one admin and an optional read-only demo user;
put it behind HTTPS and restrict who can reach the admin UI.

## Deployment model

- **One API process** serves the UI's API.
- **One collector process** polls every enabled source. Do not run two.
- **One PostgreSQL database** stores the app's own data: users, sources, observations, plans and
  findings.
- Monitored PostgreSQL and MongoDB databases are external. The API and collector need network
  access to them; they need nothing from Query Pulse.

The API and collector use the same backend image and environment. The API container runs the
migrations and the account bootstrap on start, so the collector starts after it is healthy.

## What you need

- A Linux host (recommended) with Docker Engine and Compose v2, or the equivalent services.
- A DNS name and a TLS certificate. Caddy can obtain one automatically.
- A PostgreSQL 16+ database for the app. You can use the Compose \`app-db\` service or a managed
  instance.
- Network access from the host to the databases you monitor.
- Free local port 8000 for the API; the reverse proxy is the only public entry point.

## Quick start (local demo stack)

For a first look or a demo host:

\`\`\`bash
git clone https://github.com/zykosince94/query-pulse-backend.git
cd query-pulse-backend
docker compose up -d --build --wait
\`\`\`

This starts the app database, the demo PostgreSQL, MongoDB, the API, the collector and the demo
workload. It is **not** a production configuration: it uses known demo credentials, exposes
database ports on \`127.0.0.1\`, and includes demo services you do not need.

## A production-shaped deployment

The backend ships \`compose.prod.yaml\`: the app database, the API and the collector, with no demo
services. Compose refuses to start until the required values are set, and the API refuses
\`QP_ENVIRONMENT=prod\` while any secret still holds a value published in the repository.

\`\`\`bash
cd query-pulse-backend
export QP_DB_PASSWORD=…          # letters and digits: it is placed in a URL
export QP_SESSION_SECRET=…       # generated, see below
export QP_FERNET_KEY=…           # generated, see below; back it up
export QP_ADMIN_PASSWORD=…
docker compose -f compose.prod.yaml up -d --build --wait
\`\`\`

You can also put these in a \`.env\` file next to the compose file (readable only by the
deployment user). The API listens on \`127.0.0.1:8000\` only (change the port with
\`QP_API_PORT\`), so nothing is reachable until the reverse proxy below is in place. The stack's
network is named \`query-pulse\`; the frontend's compose file joins it.

To use a managed PostgreSQL instead of the \`app-db\` service, remove that service, and set
\`QP_DATABASE_URL\` on \`app\` and \`collector\` to your database. The \`app\` service runs
\`alembic upgrade head\` and the account bootstrap before starting uvicorn. Keep one API instance
during an upgrade so migrations run once, and never run two collectors.

### Required settings

| Setting                     | Value                                                    |
| --------------------------- | -------------------------------------------------------- |
| \`QP_ENVIRONMENT\`            | \`prod\`                                                   |
| \`QP_SESSION_HTTPS_ONLY\`     | \`true\` (required by \`prod\`)                              |
| \`QP_SESSION_SECRET\`         | A long random string, at least 32 characters             |
| \`QP_FERNET_KEY\`             | A generated Fernet key; back it up                       |
| \`QP_ADMIN_PASSWORD\`         | A strong password, at least 8 characters                 |
| \`QP_DATABASE_URL\`           | Your app PostgreSQL                                      |
| \`QP_DEMO_ENABLED\`           | \`false\`, unless you deliberately want the read-only demo |
| \`QP_DEMO_PASSWORD\`          | Required only if the demo is enabled                     |
| \`QP_LOG_FORMAT\`             | \`json\`                                                   |
| \`QP_AI_ALLOW_FAKE_PROVIDER\` | \`false\` (required by \`prod\`)                             |

Generate secrets:

\`\`\`bash
python -c "import secrets; print(secrets.token_urlsafe(48))"
python -c "from cryptography.fernet import Fernet; print(Fernet.generate_key().decode())"
\`\`\`

Store them in a secret manager or an env file readable only by the deployment user. Never commit
them. The demo defaults in \`compose.yaml\` (the session secret, Fernet key, admin and demo
passwords, the demo database password) are public, and the API refuses to start in \`prod\` while
any of them is in use.

### Recommended settings

| Setting                             | Suggested | Why                                                                                       |
| ----------------------------------- | --------- | ----------------------------------------------------------------------------------------- |
| \`QP_COLLECTOR_INTERVAL_SECONDS\`     | \`60\`      | The production default. The demo uses 15 seconds for liveliness.                          |
| \`QP_RULES_INTERVAL_SECONDS\`         | \`60\`      | The production default.                                                                   |
| \`QP_RETENTION_DAYS\`                 | \`14\`      | Bounds the observations, samples and plans on disk.                                       |
| \`QP_SOURCE_CONNECT_TIMEOUT_SECONDS\` | \`5\`       | Keeps a bad host from holding a connection test open.                                     |
| \`QP_AI_TIMEOUT_SECONDS\`             | \`60\`      | Also set the reverse proxy's read timeout at least this high.                             |
| \`QP_ALLOWED_ORIGINS\`                | unset     | Set only if a trusted origin other than the site's own must make state-changing requests. |

MongoDB profiling is a database setting, not a Query Pulse setting. Use a \`slowms\` value that
matches your tolerance (100 ms or more is typical); the demo uses 0 to show every operation.

## Same-origin reverse proxy

Serve the frontend and the API from one origin. The frontend calls \`/api\`, the session cookie is
same-origin, and no CORS setup is needed.

The API uses the forwarded client address for its sign-in rate limit. \`FORWARDED_ALLOW_IPS\` controls
which proxies may supply that address. The supplied Compose files default to \`*\` because the API is
published only on loopback and the proxy joins its private Docker network. Set the actual proxy IP
or subnet instead if the API is reachable through any other route.

### With Docker (recommended)

The frontend repository ships a Dockerfile and a \`compose.yaml\`: a Caddy image that contains the
built UI, proxies the API on the same origin and, for a real host name, obtains a TLS
certificate automatically. Start the backend first, then:

\`\`\`bash
cd query-pulse-frontend
QP_SITE_ADDRESS=qp.example.com docker compose up -d --build
\`\`\`

| Variable          | Default    | Purpose                                                                 |
| ----------------- | ---------- | ----------------------------------------------------------------------- |
| \`QP_SITE_ADDRESS\` | \`:80\`      | The public host name (Caddy then serves HTTPS), or \`:80\` for plain HTTP |
| \`QP_API_UPSTREAM\` | \`app:8000\` | Where the API listens, as \`host:port\`                                   |
| \`QP_HTTP_PORT\`    | \`80\`       | Host port for HTTP                                                      |
| \`QP_HTTPS_PORT\`   | \`443\`      | Host port for HTTPS                                                     |

Ports 80 and 443 must be reachable from the internet for the certificate to be issued. The
certificates live in the \`caddy-data\` volume.

### With your own proxy

A minimal Caddy site:

\`\`\`caddyfile
qp.example.com {
    encode zstd gzip

    # The API, and the backend's own pages. Exact paths: /docs must not capture /documentation.
    handle /api/*       { reverse_proxy 127.0.0.1:8000 }
    handle /docs        { reverse_proxy 127.0.0.1:8000 }
    handle /docs/*      { reverse_proxy 127.0.0.1:8000 }
    handle /openapi.json { reverse_proxy 127.0.0.1:8000 }
    handle /health      { reverse_proxy 127.0.0.1:8000 }
    handle /ready       { reverse_proxy 127.0.0.1:8000 }

    # The React single-page app, including /documentation and every other route.
    handle {
        root * /srv/query-pulse-frontend
        try_files {path} /index.html
        file_server
    }

    header {
        Strict-Transport-Security "max-age=31536000; includeSubDomains"
        X-Content-Type-Options "nosniff"
        Referrer-Policy "strict-origin-when-cross-origin"
        X-Frame-Options "DENY"
    }
}
\`\`\`

Why the paths are separate:

- \`/documentation\` is the public guide in the frontend.
- \`/docs\` is the backend's Swagger UI.
- \`/docs/*\` matches the Swagger UI's own sub-paths; it does **not** match \`/documentation\`.
- \`/openapi.json\` is the schema the Swagger UI loads.

If you use nginx instead of Caddy, proxy \`/api/\`, \`/docs\`, \`/docs/\`, \`/openapi.json\`, \`/health\`
and \`/ready\` to \`127.0.0.1:8000\`, and serve the frontend with \`try_files $uri /index.html\`.

### Build and serve the frontend

\`\`\`bash
git clone https://github.com/zykosince94/query-pulse-frontend.git
cd query-pulse-frontend
npm ci
npm run build
# copy dist/ to /srv/query-pulse-frontend
\`\`\`

The app uses relative \`/api\` URLs. If the API is on another origin, you need a proxy on the
frontend's origin; the app does not use CORS. The documentation page's Swagger link defaults to
\`/docs\`. Set \`QP_API_DOCS_URL\` at build time if the API docs live elsewhere:

\`\`\`bash
QP_API_DOCS_URL=https://api.example.com/docs npm run build
\`\`\`

On PowerShell, set the variable first: \`$env:QP_API_DOCS_URL = "https://api.example.com/docs"\`.

### TLS and cookies

Terminate TLS at the proxy. Set \`QP_ENVIRONMENT=prod\` and \`QP_SESSION_HTTPS_ONLY=true\` so the
session cookie is \`Secure\`. The proxy should redirect HTTP to HTTPS (Caddy does this
automatically for a public host name).

For monitored PostgreSQL, TLS mode \`verify-full\` checks the certificate chain and hostname
against the operating system's trusted CAs. Use \`require\` only when you cannot verify the
certificate but still want encryption; use \`disable\` only inside a trusted network.

## Backups and restores

Back up the **app database** and the **Fernet key** together. Without the key, stored source
passwords cannot be decrypted, even if the database is intact.

\`\`\`bash
# App database (adjust the connection)
pg_dump -Fc "postgresql://querypulse:…@db.example.com:5432/querypulse" -f querypulse.dump

# Restore into a new database
pg_restore -d "postgresql://querypulse:…@db.example.com:5432/querypulse" querypulse.dump
\`\`\`

- The demo PostgreSQL and MongoDB are disposable demo data. Back them up only if the demo
  content matters to you.
- The local \`docker compose down -v\` command deletes named volumes. Do not use it on a
  deployment whose data you need.
- Rotating \`QP_SESSION_SECRET\` signs everyone out. Rotating \`QP_FERNET_KEY\` is supported with a
  comma-separated list (\`new,old\`): the first key encrypts, all decrypt. Keep the old key until
  every stored credential has been saved again.

## Upgrades

1. Back up the app database and the Fernet key.
2. Pull the new backend and frontend.
3. Rebuild and restart the backend services:

   \`\`\`bash
   docker compose -f compose.prod.yaml up -d --build --wait
   \`\`\`

   The API runs \`alembic upgrade head\` on start. If you run the API outside Docker, run
   \`uv run alembic upgrade head\` before starting it.
4. Rebuild the frontend (\`docker compose up -d --build\`, or rebuild and copy \`dist/\`).
5. Check \`/ready\`, sign in, and confirm the collector status is running.

The collector can restart safely. PostgreSQL baselines and the MongoDB profiler cursor are
stored in the app database, so collection continues. MongoDB shapes lose their in-memory
commands on restart and get a new plan once they are profiled again.

## Monitoring

| Check                       | What it tells you                                                 |
| --------------------------- | ----------------------------------------------------------------- |
| \`GET /health\`               | The API process is alive                                          |
| \`GET /ready\`                | The app database answers; the container healthcheck uses it       |
| \`GET /api/collector/status\` | The collector heartbeat is fresh enough                           |
| Container logs              | JSON records with request IDs; watch for repeated source failures |
| Disk usage                  | Observations and plans grow until retention deletes them          |
| Source status badges        | Healthy, degraded or failing, with the last error                 |

The API logs one JSON object per line and never logs secrets, connection strings or query
strings. Increase \`QP_LOG_LEVEL\` only while diagnosing a problem.

## Security hardening

- Change every demo credential (production mode refuses the published ones). Disable the demo
  user unless you need it.
- Keep the app, collector and database ports off the public internet. Expose only the reverse
  proxy.
- The proxy examples publish the Swagger UI (\`/docs\`) and the schema (\`/openapi.json\`) without
  sign-in. They describe the API but expose no data; remove those routes if you would rather not
  advertise the API surface.
- Use HTTPS and \`QP_SESSION_HTTPS_ONLY=true\`.
- Restrict admin access with your proxy, VPN or identity-aware proxy. The admin can probe
  network reachability through connection tests; treat that as a trusted-operator capability.
- Give monitored databases least-privilege roles: \`pg_monitor\` and \`SELECT\` on planned schemas
  for PostgreSQL; \`clusterMonitor\` and \`read\` for MongoDB.
- Restrict outbound network access from the API/collector host to the databases you actually
  monitor.
- Keep the Fernet key and app database backups encrypted and access-controlled.
- Review AI before enabling it: it is off by default, the key is encrypted, and only the admin
  can ask. The evidence bundle contains no literals, hosts or credentials, but the provider
  still receives your workload statistics.
- Keep dependencies and the base images updated; run the project's test suites before upgrading.

## Resource notes

- The API and collector are small Python processes. Most storage is observations and plans in
  the app database.
- Retention (14 days by default) is the main disk control. Lower it for a busy environment.
- The collector plans at most \`QP_COLLECTOR_PLAN_TOP_N\` (20) operations per source every
  \`QP_COLLECTOR_PLAN_SECONDS\` (300).
- The MongoDB profiler's own overhead depends on your \`slowms\` and the write rate. Query Pulse
  only reads it.
- AI requests are billed by your provider and cached by the evidence hash; the same question is
  not paid for twice.

## What this guide does not cover

- A public, multi-tenant hosted service. Query Pulse has one admin and one read-only demo user.
- Automatic network allowlists for connection tests. Restrict egress at the network layer and
  limit who can be admin.
- \`EXPLAIN ANALYZE\` or any feature that executes a monitored query. Query Pulse does not run
  generated SQL, index changes or database commands.

For errors and their fixes, see **Troubleshooting**.
`,X=`## Does Query Pulse change my database?

No. Monitoring sessions are read-only (\`default_transaction_read_only\` for PostgreSQL), with a
five-second \`statement_timeout\`. Query Pulse never applies generated SQL, creates an index,
changes a setting or turns on MongoDB profiling. Drafts are text for you to review and run.

## Does it store MongoDB query values?

No. Profiler entries become shapes with every value replaced by \`?\`. The command needed for
\`explain\` lives only in collector memory. Explain output is redacted before storage, and errors
keep only MongoDB's error code.

## What overhead should I expect?

- **PostgreSQL:** \`pg_stat_statements\` has a small, well-understood overhead when enabled. Query
  Pulse reads it; the main extra work is \`EXPLAIN (GENERIC_PLAN)\` for each source's 20 busiest
  operations every five minutes, plus table and index statistics. Plans are estimates and do
  not execute queries.
- **MongoDB:** the profiler has overhead, and **you** choose it. The demo uses level 1 with
  \`slowms: 0\` so every operation is visible; a real deployment should use \`slowms: 100\` or
  higher. Query Pulse only reads \`system.profile\`; it never changes the level.
- The API and collector are lightweight. The app database grows with observations, plans and
  findings; retention (14 days by default) bounds it.

## Which versions are supported?

PostgreSQL **16 or later** (generic plans need 16) and MongoDB **7.0 or later**. The code is
tested against the oldest supported versions and newer releases in CI.

## Can I monitor RDS, Cloud SQL, Azure Database or Atlas?

Yes, if the required roles and settings are available and the API/collector host can reach the
database:

- PostgreSQL: \`pg_stat_statements\` loaded and created, \`pg_monitor\`, and \`SELECT\` on the schemas
  you want to plan. \`verify-full\` TLS uses the operating system's trusted CAs
  (\`sslrootcert=system\`), which is what managed providers use.
- MongoDB: \`clusterMonitor\` and \`read\` on the database, plus profiling enabled by you.

Some managed services restrict \`shared_preload_libraries\` or certain roles. The capability
checklist reports exactly what is missing and the fix.

## Do I need a superuser?

No. PostgreSQL needs the \`pg_monitor\` role and \`SELECT\` on the schemas you plan;
\`pg_stat_statements\` must exist in the database. MongoDB needs \`clusterMonitor\` and \`read\` on
the monitored database. Creating the extension or enabling profiling is a one-time setup step
for a database owner, not something Query Pulse does.

## Why is there no PostgreSQL plan?

Common reasons:

- The server is older than 16, so generic plans are unavailable.
- The monitoring user lacks \`SELECT\` on the table or schema.
- The statement text is cut off at 10,000+ characters, contains a semicolon, or is not a
  plannable statement (for example, a utility command).
- No capture has run yet. The admin can use **Capture plan now**.

The plan viewer shows the reason and, when relevant, the fix.

## Why are there no MongoDB operations?

Check, in order:

1. Profiling is on for that database (\`db.getProfilingLevel()\`), and the monitoring user can
   read it.
2. The source is enabled and the collector is running.
3. The selected time range contains collected data. The first cycle sets a cursor and records
   nothing; activity starts with the next cycle.
4. \`system.profile\` has not overflowed. The source shows a warning if it did; make it larger.

## Why is there no MongoDB plan?

MongoDB plans come only from the collector, from a recent profiled command held in memory. A
shape gets a plan after it is profiled again following a collector restart. Writes are not
explained; they get a plan row saying why. A user without \`read\` on the database cannot explain.

## Why are there no findings?

The rules are deliberately conservative:

- The problem must cross the rule's thresholds (calls, share of time, table size, selectivity,
  or examined-per-returned).
- Plans must have been captured, and the rules need the last 60 minutes of observations by
  default.
- \`PG-UNUSED-INDEX\` needs index samples over at least an hour (two minutes in the demo).
- A resolved finding reopens only on evidence collected after the resolution.

A healthy control is expected to produce nothing.

## What does "Not backed by evidence" mean on an AI claim?

The model answered with a claim but did not cite an evidence id. The claim is kept and flagged
so you can judge it; the answer is not rejected for that alone. An answer **is** rejected when it
cites an id that was not in the bundle, or drafts a destructive statement.

## Can I run Query Pulse without Docker?

Yes. You need Python 3.12 with uv, a PostgreSQL database for the app, Node 24 for the frontend,
and network access to the databases you monitor. Run migrations, bootstrap the accounts, start
the API and start the collector. See **Getting started** and **Configuration**.

## Is there a public hosted demo?

This release is self-hosted. There is no public multi-tenant instance. The local demo stack is
the quickest way to evaluate it; **Self-hosting** covers a deployment for your own team.

## Is it a replacement for \`pg_stat_statements\`, pgBadger or MongoDB Compass?

No. It builds on the statistics those tools expose. Query Pulse adds a combined ranking across
PostgreSQL and MongoDB, generic plans, rule-based findings with evidence, and an optional
explanation layer. It is not a log analyzer, a general APM, or a database GUI.

## Does it support MySQL, SQL Server or another engine?

Not in this release. PostgreSQL and MongoDB are the supported engines.

## Can several people use it?

One admin and an optional read-only demo user. There are no workspaces, roles, SSO or billing.
The demo user can read everything and write nothing.

## How do I reset the demo?

\`\`\`bash
docker compose down -v
docker compose up -d --build --wait
\`\`\`

This deletes the app database, the demo PostgreSQL data and the MongoDB data.

## Where is the source code?

- Backend: <https://github.com/zykosince94/query-pulse-backend>
- Frontend: <https://github.com/zykosince94/query-pulse-frontend>

Bug reports and feature requests belong in the repository's issue tracker.
`,K=`The fastest path is the local demo stack: Docker starts the app database, a demo PostgreSQL, a
MongoDB replica set, the API, the collector and a workload that keeps the demo problems visible.

## Prerequisites

- **Docker Engine with Compose v2** (Docker Desktop on Windows or macOS).
- **Node.js 24** and npm for the frontend. The repository has a \`.nvmrc\`.
- **Python 3.12 and [uv](https://docs.astral.sh/uv/)** only if you run the backend outside Docker.
- Free ports **8000**, **5432**, **5433** and **27017**. The local stack binds them to
  \`127.0.0.1\` only.

## 1. Start the backend stack

Clone the backend and start it from the repository root:

\`\`\`bash
git clone https://github.com/zykosince94/query-pulse-backend.git
cd query-pulse-backend
docker compose up -d --build --wait
\`\`\`

\`make demo\` runs the same command if \`make\` is available. When it finishes, check readiness:

\`\`\`bash
curl http://127.0.0.1:8000/ready
# {"status":"ready","database":"ok"}
\`\`\`

The stack includes:

| Service         | Address                                                   | Purpose                                                                       |
| --------------- | --------------------------------------------------------- | ----------------------------------------------------------------------------- |
| API             | \`http://127.0.0.1:8000\` (interactive API docs at \`/docs\`) | FastAPI application                                                           |
| \`app-db\`        | \`127.0.0.1:5432\`                                          | The app's own PostgreSQL database                                             |
| \`demo-postgres\` | \`127.0.0.1:5433\`, database \`shop\`                         | A monitored PostgreSQL with \`pg_stat_statements\` and a read-only monitor role |
| \`mongo\`         | \`127.0.0.1:27017\`, database \`shop\`                        | A monitored MongoDB single-node replica set                                   |
| \`collector\`     | —                                                         | Polls enabled sources, captures plans, runs the rules                         |
| \`demo-workload\` | —                                                         | Seeds the demo databases and runs the planted-problem workload                |

## 2. Start the frontend

In a second checkout:

\`\`\`bash
git clone https://github.com/zykosince94/query-pulse-frontend.git
cd query-pulse-frontend
npm ci
npm run dev
\`\`\`

Open **http://localhost:5173**. Vite proxies \`/api\` to \`QP_BACKEND_URL\` (default
\`http://localhost:8000\`), so the browser talks to one origin and the session cookie works
without CORS.

## 3. Sign in

| Account          | Username | Password              |
| ---------------- | -------- | --------------------- |
| Admin            | \`admin\`  | \`admin-demo-password\` |
| Demo (read-only) | \`demo\`   | \`demo-password\`       |

Or choose **Try the demo** on the sign-in screen for a read-only session without a password.
The demo user can explore everything but change nothing.

## 4. Add the demo sources

The collector only polls sources you add. The demo seed does not add them for you, because
adding a source is part of the product's own flow.

**PostgreSQL**

1. Open **Data sources → Add source**.
2. Choose PostgreSQL and enter:
   - Name: \`Demo PostgreSQL\` (any name works)
   - Host: \`demo-postgres\`
   - Port: \`5432\`
   - Database: \`shop\`
   - Username: \`querypulse_monitor\`
   - Password: \`monitor\`
   - TLS mode: \`disable\` (inside the local Docker network)
3. Choose **Test connection**. Every capability should be available. Then **Save**.

**MongoDB**

1. Open **Data sources → Add source** again.
2. Choose MongoDB and enter:
   - Name: \`Demo MongoDB\`
   - Host: \`mongo\`
   - Port: \`27017\`
   - Database: \`shop\`
   - Username: leave blank
   - TLS mode: \`disable\`
3. **Test connection** and **Save**.

The demo seed has already turned profiling on for \`shop\`. Query Pulse only reads the profiler;
it never turns profiling on or off.

## 5. See it work

- Within about a minute, the **Workload** page shows a health card for each source with calls
  and execution time. The collector takes a baseline on its first cycle and records activity
  from the next one.
- After a few cycles, the planted PostgreSQL problem **P1** (orders looked up by \`customer_id\`,
  which has no index) ranks first by total time. Open it: the plan viewer shows a sequential
  scan on \`orders\`, flagged "Reads the whole table".
- After a few minutes, **Findings** shows one finding for each planted problem P1–P4 and none
  for the healthy controls. The MongoDB source adds M1–M3.
- Each planted problem also has **sample AI answers** written in advance, so you can see the AI
  panel without configuring a provider.

The **Demo walkthrough** section explains every planted problem and what to look for.

## Run the backend outside Docker

Useful while developing the API or collector:

\`\`\`bash
cd query-pulse-backend
uv sync
cp .env.example .env          # then set QP_FERNET_KEY and a strong QP_SESSION_SECRET
docker compose up -d app-db  # or point QP_DATABASE_URL at another PostgreSQL
uv run alembic upgrade head
uv run python -m query_pulse.accounts.bootstrap
uv run uvicorn query_pulse.main:create_app --factory --reload
\`\`\`

In another terminal, run the collector:

\`\`\`bash
uv run python -m query_pulse.collector
\`\`\`

The app refuses to start when a required secret is missing or malformed. See
**Configuration** for every setting.

## Reset the demo

The local stack stores data in named Docker volumes. To start from empty volumes:

\`\`\`bash
docker compose down -v
docker compose up -d --build --wait
\`\`\`

This deletes the app database, the demo PostgreSQL data and the MongoDB data. It is the
reliable way to return the planted problems to their initial state.

## Windows notes

- Use **\`127.0.0.1\`**, not \`localhost\`, for Docker ports. \`localhost\` can resolve to \`::1\`
  first and stall.
- \`make\` is not installed everywhere. Use the \`docker compose\` command directly.
- PowerShell environment variables use \`$env:NAME = "value"\` for the current session.
- psycopg's async mode needs the selector event loop on Windows. The collector and the test
  suite set it; the Docker stack runs the API on Linux. For API development outside Docker on
  Windows, set \`WindowsSelectorEventLoopPolicy\` in your entry point.
- Node 24 is the tested version (\`.nvmrc\`). The \`engines\` field accepts newer versions, but CI
  uses 24.

## Next

- **Demo walkthrough** for the guided tour.
- **User guide** for every screen.
- **Self-hosting** for a deployment beyond your laptop.
`,Y=`Query Pulse explains why a PostgreSQL or MongoDB workload is slow or expensive. It connects
with **read-only credentials**, collects workload statistics, ranks the most expensive
operations, shows their query plans, and turns the evidence into **rule-based findings**. An
optional AI assistant explains a finding and drafts a fix; it never decides, and nothing it
produces is executed.

It is built for backend engineers, DBAs and platform teams who need to answer three questions
quickly:

1. Which operation is costing the most time?
2. Why is it slow? What does the plan do?
3. What should I change, and what evidence supports that?

![The Workload page with source health, the ranked explorer and the calls-vs-mean chart](/demos/query-pulse/documentation/screenshots/workload-home.jpg)

_The Workload page: source health, one ranking across PostgreSQL and MongoDB, and the calls-vs-mean chart._

## What it does

| Area                  | What you get                                                                                                                                                          |
| --------------------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| PostgreSQL collection | Per-interval deltas from \`pg_stat_statements\`: calls, total and mean time, rows and shared buffer reads/hits. Table and index statistics too.                         |
| MongoDB collection    | Query **shapes** from the profiler (every value becomes \`?\`), with operations, time, documents returned and documents/index keys examined. \`serverStatus\` samples.    |
| Workload explorer     | PostgreSQL statements and MongoDB shapes in one ranking, by total time, mean time or calls over a time window. Filters and the window live in the URL.                |
| Plans                 | PostgreSQL generic plans (\`EXPLAIN (GENERIC_PLAN)\`) and MongoDB winning plans (\`explain\` at \`queryPlanner\` verbosity). Nothing is executed.                           |
| Findings              | Seven rules over collected evidence: four for PostgreSQL, three for MongoDB. Each finding has a confidence, its evidence, a suggested fix to review, and a lifecycle. |
| AI assistant          | Optional and off by default. Explains a finding or drafts a fix from a redacted evidence bundle, with every claim's citations checked.                                |
| Demo stack            | A local PostgreSQL and MongoDB with seeded data, planted problems and healthy controls, so the whole journey is visible in minutes.                                   |

### The rules

| Engine     | Rule                  | Detects                                                                                                    |
| ---------- | --------------------- | ---------------------------------------------------------------------------------------------------------- |
| PostgreSQL | \`PG-SEQSCAN-HOT\`      | A hot query whose plan scans a whole large table with a selective filter: a likely missing index.          |
| PostgreSQL | \`PG-SORT-NO-INDEX\`    | A \`LIMIT\` over a \`Sort\` over a full scan: an index in the sort order would return the first rows directly. |
| PostgreSQL | \`PG-LEADING-WILDCARD\` | A \`LIKE\`/\`ILIKE\` answered by a table scan; a leading \`%\` cannot use a b-tree index.                        |
| PostgreSQL | \`PG-UNUSED-INDEX\`     | A non-unique index of meaningful size with zero scans across the window.                                   |
| MongoDB    | \`MDB-COLLSCAN\`        | A filtered query whose winning plan is a collection scan, examining far more documents than it returns.    |
| MongoDB    | \`MDB-BLOCKING-SORT\`   | An in-memory \`SORT\` stage: no index provides the requested order.                                          |
| MongoDB    | \`MDB-EXAMINED-RATIO\`  | An indexed query that examines far more keys or documents than it returns, such as an unanchored \`$regex\`. |

The rules are deliberately disjoint, so one problem produces one finding. Each engine's rules
read only that engine's plans.

## Supported databases

| Engine     | Minimum      | What Query Pulse needs                                                                                                                                                                             |
| ---------- | ------------ | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| PostgreSQL | 16 or later  | \`pg_stat_statements\` in \`shared_preload_libraries\` and created in the database, the \`pg_monitor\` role, and \`SELECT\` on the schemas you want to plan. PostgreSQL 16+ is required for generic plans. |
| MongoDB    | 7.0 or later | \`clusterMonitor\` for server metrics, \`read\` on the databases you monitor, and profiling enabled by you for the databases whose operations you want. Query Pulse never enables profiling itself.    |

The SQL and driver code work with the versions listed above. Older database versions may work
for some features, but plans on PostgreSQL before 16 show as unavailable rather than failing
silently.

## What it does not do

- **It never changes a monitored database.** Monitoring sessions are read-only with a short
  \`statement_timeout\`. No generated SQL, index change or database command is ever applied.
  Drafts are text to copy and review.
- **It does not store MongoDB query values.** Shapes replace values with \`?\`; explain output is
  redacted before storage; the command needed for explain lives only in collector memory.
- **It is not a general APM or a replacement for \`pg_stat_statements\`.** It adds ranking, plans,
  findings and explanations on top of the statistics the database already records.
- **There is no multi-tenant workspace, SSO, billing or alerting.** One admin and an optional
  read-only demo user.
- **There is no distributed deployment.** One API process and one collector instance, by design.
- **It does not execute \`EXPLAIN ANALYZE\`.** Only generic plans and \`queryPlanner\` explains, so
  no monitored query is run to produce a plan.

## How it fits together

\`\`\`
React app ──/api──▶ FastAPI API ──────────────────────▶ PostgreSQL
                       │    │                          (sources, observations, plans, findings)
                       │    └─ optional, admin-enabled ─▶ AI provider
                       │                                  (redacted evidence only)
                       │ test connection, capabilities
                       ▼
                   adapters ◀──────────── collector (asyncio, one task per source)
                       │                    PostgreSQL: pg_stat_statements → deltas
                       ▼                    MongoDB: profiler → query shapes
        monitored PostgreSQL / MongoDB       plans, rules → findings
        (read-only credentials)
\`\`\`

Two processes from one backend codebase share one PostgreSQL database: the API serves the UI,
and the collector polls monitored databases. The React frontend talks only to the API.

## Principles

- **Evidence first.** Every finding cites the observations, plan or relation sample behind it.
  Confidence and evidence kind (plan vs. statistics) are shown, not hidden.
- **Rules before AI.** Deterministic rules decide what the problem is. AI only explains and
  drafts, and its answer is rejected if it cites evidence that was not sent.
- **Honest capability reporting.** When a feature cannot work (missing extension, missing role,
  profiling off, old PostgreSQL), the UI says why and gives the exact fix.
- **Read-only by construction.** Nothing generated is executed; the admin decides what to run.
- **Few moving parts.** The local stack is one API, one collector and the databases it needs.

## Where to go next

- **Getting started** for the fastest path to a running demo.
- **Demo walkthrough** for the planted problems and what each finding means.
- **User guide** for every screen.
- **Self-hosting** for deployment, backups and production settings.
`,$=`Query Pulse is designed to look at databases without changing them, and to keep the credentials
it needs out of sight.

## Read-only monitoring

- PostgreSQL sessions set \`default_transaction_read_only\`, a five-second \`statement_timeout\` and
  \`application_name=query-pulse\`.
- Every monitoring query carries a \`/* query-pulse */\` comment, which is how the collector
  excludes its own statements from \`pg_stat_statements\`.
- MongoDB connections go directly to the given node and only read the profiling level, the
  profiler and \`serverStatus\`. Query Pulse never changes the profiling level.
- Query plans use \`EXPLAIN (GENERIC_PLAN)\` and \`explain\` at \`queryPlanner\` verbosity. Neither
  executes the monitored query.
- The only statement text that reaches \`EXPLAIN\` is collected text, and it goes through a
  guard: a semicolon (other than a trailing one), a non-plannable statement or cut-off text is
  refused.
- Nothing generated — SQL, an index change, a \`mongosh\` command or an AI draft — is ever
  executed.

## Credentials

- Source passwords are encrypted at rest with Fernet (AES-128-CBC + HMAC-SHA256).
- The ciphertext is decrypted only in \`sources/service.py\`, immediately before an adapter
  connects. It is never returned by the API and never logged.
- A source response says \`has_password\`; it never includes the password.
- A saved password is only sent to the engine, host, port and username it was saved for. Changing
  any of those requires the password to be entered again.
- The Fernet key can be rotated with a comma-separated list: the first key encrypts, all decrypt.
- The demo stack's secrets are public. With \`QP_ENVIRONMENT=prod\` the API refuses to start while
  the session secret, Fernet key, admin or demo password, or the database password is one of
  them.
- The marker-secret test saves a known password and checks every API response and log record for
  it. It must not appear.
- The AI provider key is Fernet-encrypted, shown only by its last four characters, only sent to
  the provider it was saved for, and never returned or logged.

## Sessions and cookies

| Property         | Behaviour                                                                         |
| ---------------- | --------------------------------------------------------------------------------- |
| Storage          | A signed cookie, \`qp_session\`, holding only the user id                           |
| Flags            | \`HttpOnly\`; \`SameSite=Lax\`; \`Secure\` when \`QP_SESSION_HTTPS_ONLY=true\`            |
| Lifetime         | 12 hours by default, checked by the server                                        |
| Sign-in          | A fresh session every time, so a session set before sign-in cannot be reused      |
| Each request     | The user is loaded from the database, so a deleted user is signed out immediately |
| Passwords        | argon2id; upgraded on sign-in if the hashing parameters change                    |
| Username probing | Wrong username and wrong password take the same time and return the same response |

## Access control

- Every endpoint except health and the sign-in endpoints returns **401** without a session.
- The demo user is read-only: every write endpoint returns **403**. Write endpoints depend on a
  writer guard, and the access test walks \`openapi.json\`, so a new endpoint is covered
  automatically.
- The frontend hides or disables write actions for the demo user. The backend enforces the same
  rule either way.
- The admin can read everything and write everything within the app. There is no finer role
  model.

## Cross-site requests and rate limits

- Besides \`SameSite=Lax\`, every state-changing request with an \`Origin\` header from another site
  is refused with **403** before any route runs. Requests without an \`Origin\` (scripts, curl) are
  not browser cross-site requests and pass.
- \`QP_ALLOWED_ORIGINS\` can add trusted origins.
- Sign-in is rate-limited: after 10 failures from one client within 5 minutes, it returns **429**
  with \`Retry-After\`. The password is not checked while locked out. The limiter is in memory, so
  it is per API process.

## TLS

| Mode          | What it does                                                                                                                                               |
| ------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------- |
| \`disable\`     | No encryption. Use only inside a trusted network.                                                                                                          |
| \`require\`     | Encrypts but does not verify the certificate.                                                                                                              |
| \`verify-full\` | Checks the certificate chain and hostname. PostgreSQL uses the operating system's trusted CAs (\`sslrootcert=system\`), which is what managed providers use. |

The app itself should be served over HTTPS in production. Set \`QP_ENVIRONMENT=prod\` and
\`QP_SESSION_HTTPS_ONLY=true\`; the API refuses to start in \`prod\` without the secure-cookie
setting.

## AI safeguards

- **Off by default.** No provider request is made until an admin saves a provider, model and key
  and turns the assistant on.
- **Evidence bundle.** Built by code from the finding. SQL literals become \`?\`; the Mongo shapes
  and plans are already redacted. No credentials, hosts, ports, usernames, database names or
  connection strings. The finding's free-text summary is not included.
- **Checked citations.** The answer's JSON must match the schema. A cited evidence id that was
  not in the bundle rejects the answer.
- **No destructive drafts.** Drafts containing \`DROP TABLE\`, \`DROP DATABASE\`, \`DROP SCHEMA\`,
  \`DROP ROLE\`, \`TRUNCATE\`, \`DELETE\`, \`UPDATE\`, \`INSERT\`, \`ALTER SYSTEM\`, \`ALTER ROLE\`, \`GRANT\`,
  \`REVOKE\`, or MongoDB \`drop\`, \`dropDatabase\`, data-changing calls or setting changes are
  rejected. \`DROP INDEX\` is allowed because it is the unused-index fix.
- **No execution.** Drafts are text to copy; nothing is run.
- **Caching.** Successful answers are cached by a stable hash of the bundle; rejected answers are
  not stored.
- **The fake provider** is for tests only, is offered only when explicitly enabled, and is
  refused in production.

## MongoDB: no stored query values

MongoDB's profiler records operations with their real values. Query Pulse normalizes each entry
into a shape with every value replaced by \`?\`. The command needed for \`explain\` lives only in
collector memory, plans are redacted before storage, and errors keep only MongoDB's error code.
An integration test uses a marker value in profiled queries and checks that it appears nowhere
in the app database or logs.

## Logging

- One JSON object per line, with a request id on every line written while handling a request.
- The request id is also returned in \`X-Request-ID\`.
- Access lines contain the method, path (never the query string), status and duration.
- Logs never contain secrets, connection strings or query strings.
- PyMongo's debug loggers are held at WARNING whatever the configured log level, because they
  print whole commands and replies.

## Accepted risks

These are known and documented; decide whether they are acceptable for your deployment.

| Risk                                                                                                                                | Mitigation                                                                                                                 |
| ----------------------------------------------------------------------------------------------------------------------------------- | -------------------------------------------------------------------------------------------------------------------------- |
| The admin can probe network reachability through connection tests, and different error codes reveal whether a host and port answer. | Treat admin access as trusted. Restrict egress at the network layer. There is no in-app network allowlist in this release. |
| Sessions cannot be revoked individually.                                                                                            | Rotating \`QP_SESSION_SECRET\` signs everyone out. Sessions expire after 12 hours by default.                                |
| The local demo stack uses known credentials and exposes database ports on \`127.0.0.1\`.                                              | Use it for local evaluation only. Replace every credential and remove the demo services for a real deployment.             |
| The documentation page is public.                                                                                                   | It contains no secrets. If you need it private, restrict it at the reverse proxy.                                          |
| The Swagger UI and OpenAPI schema are served by the backend.                                                                        | Restrict them at the proxy if you do not want them reachable. The API endpoints still require a session.                   |
| The AI provider receives workload statistics (not literals, hosts or credentials).                                                  | Leave AI off if that is not acceptable. The evidence bundle can be viewed before asking.                                   |

## Hardening checklist

- [ ] Replace the demo session secret, Fernet key and admin password.
- [ ] Set \`QP_ENVIRONMENT=prod\` and \`QP_SESSION_HTTPS_ONLY=true\`.
- [ ] Disable the demo user unless you need it.
- [ ] Serve the app over HTTPS and keep the API and database ports off the public internet.
- [ ] Give monitored databases least-privilege roles.
- [ ] Back up the app database and the Fernet key, encrypted and access-controlled.
- [ ] Restrict who can reach the admin UI and which networks the host can reach.
- [ ] Keep the collector at one instance and the API at one instance.
- [ ] Review the AI decision before enabling it, and keep the key out of logs and source control.
- [ ] Keep dependencies and base images updated; run the test suites before upgrading.
`,J=`Start with the obvious checks: the stack is running, the source is enabled, the collector is
running, and the selected time range contains data.

\`\`\`bash
docker compose ps
docker compose logs app
docker compose logs collector
curl http://127.0.0.1:8000/health
curl http://127.0.0.1:8000/ready
\`\`\`

## Connection test errors

A failed connection test is a normal result, not an HTTP error. The code tells you what to fix.

| Code                  | Likely cause                                            | What to do                                                                                           |
| --------------------- | ------------------------------------------------------- | ---------------------------------------------------------------------------------------------------- |
| \`unreachable\`         | Nothing is listening, the port is closed, or DNS failed | Check the host and port from the API/collector host, not just your laptop.                           |
| \`timeout\`             | No answer within \`QP_SOURCE_CONNECT_TIMEOUT_SECONDS\`    | Check the network path, firewall and database load.                                                  |
| \`auth_failed\`         | Wrong username or password                              | Re-enter the password. A saved password is only reused for the same engine, host, port and username. |
| \`tls\`                 | TLS required or refused, or a certificate problem       | Try \`require\` or \`verify-full\` as appropriate. \`verify-full\` uses the system's trusted CAs.          |
| \`database_not_found\`  | The database name is wrong or the role cannot see it    | Check the database name and the role's access.                                                       |
| \`permission_denied\`   | The role cannot read what the check needs               | Apply the fixes in the capability checklist.                                                         |
| \`unsupported_version\` | PostgreSQL < 16 or MongoDB < 7.0                        | Upgrade, or accept that plans are unavailable.                                                       |

A connection test never saves a source. A source is saved only after a successful test; an
update that changes only the name, description or enabled flag needs no test.

## PostgreSQL capability gaps

The source detail page shows each gap with the exact fix.

| Gap                                                       | Fix                                                                                                                                                                   |
| --------------------------------------------------------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| \`pg_stat_statements\` is not in \`shared_preload_libraries\` | Add it to \`shared_preload_libraries\`, restart PostgreSQL, then \`CREATE EXTENSION pg_stat_statements;\` in the database if needed.                                      |
| The extension is loaded but not created in the database   | \`CREATE EXTENSION pg_stat_statements;\` in that database.                                                                                                              |
| The user cannot see all statistics                        | \`GRANT pg_monitor TO "<user>";\`                                                                                                                                       |
| Generic plans are unavailable                             | PostgreSQL 16+ is required.                                                                                                                                           |
| A statement has no plan                                   | The user may lack \`SELECT\` on the table or schema; the plan viewer shows PostgreSQL's reason. The statement may be cut off, contain a semicolon, or not be plannable. |
| The source shows \`Incomplete\`                             | \`pg_stat_statements\` has been evicting entries. Raise \`pg_stat_statements.max\` and restart PostgreSQL.                                                                |

## MongoDB capability gaps

| Gap                               | Fix                                                                                                    |
| --------------------------------- | ------------------------------------------------------------------------------------------------------ |
| No server metrics                 | Grant \`clusterMonitor\` to the monitoring user.                                                         |
| No plans                          | Grant \`read\` on the database.                                                                          |
| Profiling is off                  | \`db.setProfilingLevel(1, { slowms: 100 })\` on the database. Query Pulse never runs this.               |
| \`system.profile\` overflowed       | Make the capped collection larger; the source shows a warning for an hour.                             |
| No operations for a shape         | The first cycle sets a cursor. Wait for the next cycle. Check the time range and the profiler level.   |
| No plan after a collector restart | The command needed for \`explain\` lived in memory. The shape gets a new plan once it is profiled again. |
| A write has no plan               | Writes are not explained; the plan row says why.                                                       |

## No workload data

| Check             | Detail                                                                                                    |
| ----------------- | --------------------------------------------------------------------------------------------------------- |
| Source enabled    | Disabled sources are not collected.                                                                       |
| Collector running | The Workload page and \`/api/collector/status\` say whether it is running.                                  |
| First cycle       | A new source stores a baseline first; observations start with the next cycle.                             |
| Time range        | The explorer only shows observations whose interval ended inside the window.                              |
| Last minute       | Minute charts exclude the unfinished current minute.                                                      |
| Retention         | Observations older than 14 days (default) are deleted.                                                    |
| Capability        | If \`pg_stat_statements\` or the profiler is unavailable, nothing is collected; the checklist explains why. |

## No findings

The rules are conservative by design.

- The problem must cross the rule's thresholds: calls, share of execution time, table size,
  selectivity, or examined-per-returned. See **Concepts**.
- The rules need the last 60 minutes of observations and a captured plan (for plan rules).
- \`PG-UNUSED-INDEX\` needs samples over at least an hour (two minutes in the demo) with zero
  scans.
- A dismissed finding stays dismissed. A resolved finding reopens only on newer evidence.
- The healthy controls are expected to produce nothing.

If a rule should have fired, check that the plan was captured, that the table sample is present,
and that the operation is inside the rules window.

## No plans

| Engine     | Check                                                                                                                                                  |
| ---------- | ------------------------------------------------------------------------------------------------------------------------------------------------------ |
| PostgreSQL | Version 16+, \`SELECT\` on the schema, plannable statement text, and a capture has run. The admin can use **Capture plan now**.                          |
| MongoDB    | The collector needs a recent profiled command in memory. A shape gets a plan after it is profiled again following a restart. Writes are not explained. |

The plan viewer shows the reason and the fix when it can.

## AI assistant

| Symptom                              | What to do                                                                                                 |
| ------------------------------------ | ---------------------------------------------------------------------------------------------------------- |
| "AI is off"                          | An admin enables it in Settings. The demo still shows sample answers.                                      |
| The key is refused                   | Check the key and model id. For a gateway, check \`QP_OPENAI_BASE_URL\` and the model naming.                |
| Rate limit or quota                  | Wait, or use a different key/model. The message says what the provider reported.                           |
| "Not backed by evidence" on a claim  | The model did not cite an evidence id. The claim is kept but flagged.                                      |
| The answer is rejected               | It cited an evidence id that was not sent, or drafted a destructive statement. The panel shows the reason. |
| The same answer comes back instantly | It is cached by the evidence hash. That is intended.                                                       |
| A gateway wraps JSON in a code fence | It is read as plain JSON if it matches the schema. Prefer a model that supports structured outputs.        |

## Sign-in and access

| Status                  | Meaning                                                                                                            |
| ----------------------- | ------------------------------------------------------------------------------------------------------------------ |
| 401                     | No session, session expired, or the session secret changed. Sign in again.                                         |
| 403 on a write          | The demo user is read-only, or the request's \`Origin\` is another site.                                             |
| 429                     | Too many failed sign-ins from this client. Wait for \`Retry-After\`.                                                 |
| 404 on **Try the demo** | The backend has \`QP_DEMO_ENABLED=false\`.                                                                           |
| Cookie not sent         | The app is not on the same origin as the API, or the cookie is \`Secure\` over plain HTTP. Use one origin and HTTPS. |

## Frontend and deployment

| Symptom                            | Check                                                                                                                                                       |
| ---------------------------------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------- |
| The frontend cannot reach the API  | Vite proxies \`/api\` to \`QP_BACKEND_URL\` (default \`http://localhost:8000\`). In production, the reverse proxy must send \`/api\` to the API on the same origin. |
| The Swagger link 404s              | Proxy \`/docs\` and \`/openapi.json\` to the backend. If the API is on another origin, build with \`QP_API_DOCS_URL\`.                                            |
| \`/documentation\` shows the backend | The proxy is matching \`/docs\` as a prefix and capturing \`/documentation\`. Use exact \`/docs\` and \`/docs/*\` handlers.                                         |
| The frontend build is stale        | Run \`npm ci && npm run build\` and redeploy \`dist/\`.                                                                                                         |
| Windows connection stalls          | Use \`127.0.0.1\`, not \`localhost\`, for Docker ports.                                                                                                         |

## Reading the logs

- \`docker compose logs app\` and \`docker compose logs collector\` show JSON lines.
- Every request has an \`X-Request-ID\`; the same id is on its log line.
- Health checks are not logged.
- Never paste logs containing connection strings or secrets into an issue. The app avoids
  logging them, but check before sharing.

## Reset

\`\`\`bash
docker compose down -v
docker compose up -d --build --wait
\`\`\`

This deletes the app database, the demo PostgreSQL data and the MongoDB data. Use it for local
demo recovery, not for a deployment whose data you need.
`,Z=`This guide walks through the screens in the order you are likely to use them.

## Sign-in and roles

There is no sign-up. Two accounts can exist, created from the backend's environment:

| Role    | Signs in with                                  | Can read   | Can write                     |
| ------- | ---------------------------------------------- | ---------- | ----------------------------- |
| \`admin\` | Username and password                          | Everything | Everything                    |
| \`demo\`  | **Try the demo**, or its username and password | Everything | Nothing (the API returns 403) |

- A wrong username and a wrong password return the same message, "Invalid username or
  password", and take the same time.
- **Try the demo** appears only when the backend enables the demo user. It opens a read-only
  session without a password.
- Sessions last 12 hours by default. A signed-out request returns 401 and the app returns you
  to the sign-in screen.
- Signing out ends the server session and clears cached data in the browser.

## The app shell

The sidebar (a horizontal bar on narrow screens) links to:

- **Workload** — the home page: source health, explorer, operation detail.
- **Data sources** — add, inspect, re-check and delete monitored databases.
- **Findings** — rule-based findings, with the open count in the navigation.
- **Documentation** — this public guide. It works signed out.
- **Settings** — AI assistant, collection/retention values and appearance.

The header shows the signed-in user, a **Read-only demo** badge for the demo user, and **Sign
out**. The current page is highlighted and marked \`aria-current="page"\`.

## Workload home

### Source health strip

One card per source with:

- Name, engine badge and status (**Healthy**, **Degraded**, **Failing**). Hover the status for
  its meaning.
- The last hour's **calls** (or **profiled operations** for MongoDB) and **execution time**.
- A calls-per-minute sparkline.
- When it was last collected.
- An **Incomplete** badge when PostgreSQL has been evicting statements, or a MongoDB profiler
  warning when \`system.profile\` overflowed.
- For MongoDB, a note when profiling is off, and for a disabled source, that collection is off.

The page also says whether the collector is running. Data refreshes every 30 seconds. The
unfinished current minute is excluded from every chart.

### Workload explorer

One table of PostgreSQL statements and MongoDB query shapes, ranked by:

- **Total time** (default)
- **Mean time**
- **Calls**

Filters:

- **Time range**: last 15 minutes, hour (default), 6 hours, 24 hours or 7 days.
- **Source**.
- **Statement or shape contains**: literal, case-insensitive text, applied on Enter or
  **Filter**.

Every filter and the time range live in the URL, so a copied link reopens the same view.
**Lock range** turns a relative range into fixed dates for sharing. **Copy link** copies the
page URL.

Rows show rank, the operation (a PostgreSQL statement with \`$1\` placeholders, or a MongoDB
shape as compact JSON with every value as \`?\`), engine badge, source, total time, its share of
the source's total, calls, mean time and rows. The explorer shows the top 50.

Above the table, when at least three operations are listed, a **calls vs mean time** scatter
uses logarithmic axes. Dot size is total time; dashed lines mark the medians. The top-right
area is "frequent and slow": the best things to fix. Click a dot to open the operation. **Show
data** lists the same numbers in a table.

For MongoDB sources whose profiler is off, a notice explains the gap and shows the exact fix
instead of an empty list.

### Operation detail

The operation page shows:

- The full normalized statement, or the MongoDB query shape as indented JSON, with its source
  and first/last seen times.
- Metrics over the selected range:
  - PostgreSQL: total time and its share, calls, mean time, rows (and per call), cache hit
    ratio and blocks read.
  - MongoDB: profiled operations, mean time, documents returned (and per operation), and
    examined per returned, with index keys and documents examined.
- Two charts: execution time and calls, per minute up to six hours and per hour beyond, each
  with a **Show data** table.
- The operation's findings.
- A plan viewer for its engine.

![The operation page for the hot orders lookup](/demos/query-pulse/documentation/screenshots/operation-p1.jpg)

_The operation page: the normalized statement, the window's metrics, per-minute history and the findings that cite it._

### PostgreSQL plan viewer

The generic plan is a node tree. Each node shows its type, table and alias, index, estimated
cost (\`startup..total\`), rows, width, and its share of the plan cost. Filters, index conditions,
join conditions and sort keys are shown. **Seq Scan** nodes are highlighted "Reads the whole
table". The raw EXPLAIN JSON is available under **Raw plan**.

![The PostgreSQL plan viewer highlighting a sequential scan on orders](/demos/query-pulse/documentation/screenshots/operation-plan-p1.jpg)

_The Seq Scan is flagged "Reads the whole table"; the same card shows the finding's AI draft above the plan._

When there is no plan, the viewer says why:

- Not captured yet. The admin can **Capture plan now**.
- Planning failed, with PostgreSQL's reason (for example, a missing \`SELECT\` grant).
- The source cannot produce plans (for example, PostgreSQL older than 16), with the fix.

The admin can re-capture a plan. The demo user cannot.

### MongoDB plan viewer

The winning plan is shown as stages from the root down to the scan:

- Stage name, index name and key pattern, direction, filter, index bounds and sort pattern.
  Values appear as \`?\`.
- Flags for **Reads the whole collection** (\`COLLSCAN\`), **Sorts in memory** (\`SORT\`) and
  **Scans the whole index** (an \`IXSCAN\` whose bounds cover every key).
- Aggregation stages that run after the query engine, how many rejected plans MongoDB
  considered, when the plan was captured, and the stored redacted explain JSON.

There is no capture button. MongoDB plans come from the collector, from a command it holds in
memory; a missing plan explains that.

![The MongoDB plan viewer showing a COLLSCAN](/demos/query-pulse/documentation/screenshots/mongodb-plan-m1.jpg)

_A filtered find on \`shop.orders\` with no index becomes a COLLSCAN, flagged "Reads the whole collection"._

## Findings

The Findings page has status tabs **Open**, **Dismissed** and **Resolved**, each with a count,
plus **Source** and **Rule** filters. The filters live in the URL.

![The Findings page with an open collection-scan finding](/demos/query-pulse/documentation/screenshots/findings.jpg)

_Each card carries its rule, confidence, evidence kind, facts and suggested next step._

A finding card shows:

- The rule id, confidence (high, medium, low), and evidence kind: **Plan evidence** or
  **Statistics heuristic**. A heuristic is inferred from counters and should be checked before
  acting.
- A plain-language title and summary with the real numbers.
- The target (the operation, linking to its page, or the index name), engine and source.
- **Facts**: the values behind the finding, kept with it so it stays readable after retention.
- **Suggested next step**: SQL for PostgreSQL or a \`mongosh\` command for MongoDB, with
  **Copy**, and the note that Query Pulse never runs it.
- **Evidence** links: the observation window, the exact cited plan (with the cited node
  outlined), and table or index samples. A link whose data retention has deleted says
  "(no longer stored)".
- First and last seen.
- For the admin, **Mark resolved**, **Dismiss** or **Reopen**. The demo user sees no status
  buttons.

### Finding lifecycle

There is one finding row per source, rule and target.

| Situation                | What happens                                                |
| ------------------------ | ----------------------------------------------------------- |
| Detected, no finding yet | Created, open                                               |
| Detected, open           | Evidence, facts and last seen refreshed                     |
| Detected, dismissed      | Refreshed, **stays dismissed**                              |
| Detected, resolved       | Reopens only if evidence was collected after the resolution |
| Not detected, open       | Resolves automatically when not seen for an hour (default)  |

## AI assistant

AI is **off by default** and makes no provider request until an admin saves a provider, model
and key in Settings and turns it on.

On a finding, the AI assistant is collapsed until opened. It can:

- **Explain this finding** in plain language.
- **Draft a fix** to review, as SQL or a \`mongosh\` command.

![The AI assistant showing a sample explanation and a drafted fix](/demos/query-pulse/documentation/screenshots/ai-assistant.jpg)

_Sample answers are labelled and cite the evidence they came from; the drafted SQL is text to copy, never run._

Every answer is advisory. The panel shows the provider and model, each claim with the evidence
ids it cites, and a flag on claims that cite nothing. **View what is sent** shows the exact
redacted evidence bundle. An answer that cites evidence not in the bundle, or drafts a
destructive statement, is rejected and shown as an error, never as advice.

The demo's sample answers are labelled **Sample answer** and are not live model output. Only the
admin can ask; everyone can read the answers that exist.

## Data sources

### List

A table of sources with name, engine badge, \`host:port/database\`, server version, status and
when it was last checked. On narrow screens only name, engine and status are shown. **Add
source** is disabled for the demo user.

### Add and edit

Fields: name, engine, TLS mode, host, port, database, username, password, description and an
**Enabled** checkbox.

- **Test connection** must succeed before **Save** is enabled. Changing host, port, database,
  username, password, TLS mode or engine afterwards disables Save and says "Test again before
  saving". Changing only the name or description does not.
- When editing, if the connection settings are unchanged, Save needs no test. A source whose
  database is down can still be renamed, described or disabled.
- The password field starts empty. Leaving it blank keeps the saved password. A new value
  replaces it. If the engine, host, port or username changes, the saved password cannot be
  reused: the field asks for it again. A saved password is only ever sent to the server it was
  saved for.
- A source with missing capabilities can still be saved; the result says how many features are
  unavailable and that they can be fixed later.

### Capability checklist

Each source detail page shows what works and what does not, with the reason and the exact fix:

| Engine     | Feature              | Typical fix                                                                      |
| ---------- | -------------------- | -------------------------------------------------------------------------------- |
| PostgreSQL | \`pg_stat_statements\` | Add it to \`shared_preload_libraries\`, restart, then \`CREATE EXTENSION\` if needed |
| PostgreSQL | \`read_all_stats\`     | \`GRANT pg_monitor TO "<user>";\`                                                  |
| PostgreSQL | \`generic_plans\`      | Upgrade to PostgreSQL 16+                                                        |
| MongoDB    | \`server_status\`      | Grant \`clusterMonitor\`                                                           |
| MongoDB    | \`explain\`            | Grant \`read\` on the database                                                     |
| MongoDB    | \`profiler\`           | \`db.setProfilingLevel(1, { slowms: 100 })\`; Query Pulse never runs it            |

The fix box has a **Copy** button. The checklist reflects the last successful check; a failing
source still shows its last known capabilities.

![A source detail page with collection charts and the capability checklist](/demos/query-pulse/documentation/screenshots/source-capabilities.jpg)

_The checklist names exactly which feature is unavailable and what to change; the collection panel sits above it._

### Collection and server panels

The collection panel shows the last collection, eviction or profiler warnings, and two charts
over the last 60 minutes: calls (profiled operations for MongoDB) and execution time, each with
a **Show data** table.

The MongoDB server panel shows uptime, replica-set role, connections, WiredTiger cache, and
operations per second since the previous sample next to totals since the server started. Rates
need two samples from the same server run.

## Settings

### AI assistant

- On/Off badge.
- Provider (OpenAI, or an OpenAI-compatible gateway configured through
  \`QP_OPENAI_BASE_URL\`).
- Model id.
- API key. When saved it shows only its last four characters; leaving the field empty keeps it.
- **Turn the AI assistant on** and **Save**. Saving checks the key and model with the provider
  before storing anything.
- **Delete the key** turns AI off.
- The number of provider requests this server has made since it started.

### Collection and retention

The collection interval, how often rules run and how far back they look, and retention are
shown read-only. They come from the backend's environment; see **Configuration**.

### Appearance

Light or dark mode and three colour themes: **Pulse** (blue), **Lagoon** (teal) and **Dusk**
(violet). Until you choose a mode, the app follows the operating system. The choice is stored
in the browser and applied before first paint. It affects this browser only, including the
read-only demo user.

## Background refresh and errors

A small pill at the bottom right shows when data is refreshing, how fresh it is, and when a
refresh failed or the browser is offline. Click it to refresh now. A 401 returns you to
sign-in; an unreachable backend shows a "Can't reach the Query Pulse server" screen with
**Try again**.

## Accessibility

Every main screen is checked with axe in light and dark mode in the end-to-end suite. Focus is
visible, charts have a table view, and status is never conveyed by colour alone. Keyboard users
can reach the navigation, forms, findings and AI controls.

## This documentation page

The guide is public and does not need a session. Use the search box to filter sections. Each
section has its own URL (\`/documentation?section=api\`), and headings can be linked directly.
The **API reference** section links to the backend's Swagger UI.
`,T={overview:Y,"getting-started":K,"demo-walkthrough":z,"user-guide":Z,concepts:G,faq:X,api:W,configuration:H,architecture:F,deployment:V,security:$,troubleshooting:J,about:j};function ee(t){return t.replace(/```[\s\S]*?```/g," ").replace(/`/g,"").replace(/!\[[^\]]*\]\([^)]*\)/g," ").replace(/\[([^\]]*)\]\([^)]*\)/g,"$1").replace(/[#>*~|]/g," ").replace(/\s+/g," ").trim().toLowerCase()}const ne=y.reduce((t,n)=>(t[n.slug]=ee(T[n.slug]),t),{});function te(t){const n=t.trim().toLowerCase();return n?y.filter(s=>`${s.title} ${s.description} ${ne[s.slug]}`.toLowerCase().includes(n)):[...y]}const se=(()=>{if(!"/docs".startsWith("http"))return"/demos/query-pulse/openapi.json";try{return new URL("/demos/query-pulse/openapi.json","/docs").toString()}catch{return"/demos/query-pulse/openapi.json"}})();function ae({node:t,children:n,...s}){const i=r.useRef(null),[l,d]=r.useState(!1);async function c(){const a=i.current?.textContent??"";if(!(!a||!navigator.clipboard))try{await navigator.clipboard.writeText(a),d(!0),window.setTimeout(()=>d(!1),1500)}catch{}}return e.jsxs("div",{className:"docs-code",children:[e.jsx("div",{className:"docs-code-toolbar",children:e.jsxs(m,{type:"button",variant:"ghost",size:"sm",onClick:c,children:[l?e.jsx(B,{"aria-hidden":!0}):e.jsx(U,{"aria-hidden":!0}),l?"Copied":"Copy code"]})}),e.jsx("pre",{ref:i,...s,tabIndex:0,children:n})]})}function oe({node:t,...n}){return e.jsx("div",{className:"docs-table-wrap",tabIndex:0,children:e.jsx("table",{...n})})}function re({node:t,href:n,children:s,...i}){const d=typeof n=="string"&&/^https?:\/\//.test(n)||n==="/docs"||n==="/demos/query-pulse/openapi.json"||typeof n=="string"&&n.startsWith("/docs/");return e.jsxs("a",{href:n,...i,...d?{target:"_blank",rel:"noopener noreferrer"}:{},children:[s,d?e.jsx("span",{className:"sr-only",children:" (opens in a new tab)"}):null]})}function ie({node:t,alt:n,...s}){return e.jsx("img",{alt:n??"",...s,loading:"lazy",decoding:"async"})}const de={a:re,pre:ae,table:oe,img:ie};function w({headings:t}){return e.jsx("ul",{className:"mt-3 flex list-none flex-col gap-0.5 border-l pl-3",children:t.map(n=>e.jsx("li",{className:n.level===3?"pl-3":void 0,children:e.jsx("a",{href:`#${n.id}`,className:b("block rounded-sm py-0.5 underline-offset-2 hover:text-foreground hover:underline focus-visible:ring-2 focus-visible:ring-ring focus-visible:outline-none",n.level===2?"text-sm font-medium text-foreground/80":"text-[0.8125rem] text-muted-foreground"),children:n.text})},n.id))})}function v({current:t,sections:n,query:s,onQuery:i,onNavigate:l,label:d="Documentation sections"}){const c=Array.from(new Set(n.map(a=>a.group)));return e.jsxs("div",{className:"flex flex-col gap-4",children:[e.jsxs("div",{className:"relative",children:[e.jsx(M,{"aria-hidden":!0,className:"pointer-events-none absolute top-1/2 left-3 size-4 -translate-y-1/2 text-muted-foreground"}),e.jsx(D,{type:"search",value:s,onChange:a=>i(a.target.value),placeholder:"Search documentation","aria-label":"Search documentation",className:"pr-9 pl-9"}),s&&e.jsx(m,{type:"button",variant:"ghost",size:"icon",className:"absolute top-1/2 right-1 size-7 -translate-y-1/2","aria-label":"Clear search",onClick:()=>i(""),children:e.jsx(q,{"aria-hidden":!0})})]}),n.length===0?e.jsxs("p",{role:"status",className:"px-2 text-sm text-muted-foreground",children:["No sections match “",s,"”."]}):e.jsx("nav",{"aria-label":d,className:"flex flex-col gap-4",children:c.map((a,g)=>e.jsxs("div",{className:b("flex flex-col gap-1",g>0&&"border-t border-border/70 pt-4"),children:[e.jsxs("p",{className:"flex items-center gap-1.5 px-2 text-[0.7rem] font-semibold tracking-[0.16em] text-muted-foreground uppercase",children:[e.jsx("span",{className:"size-1.5 shrink-0 rounded-full bg-primary/70","aria-hidden":!0}),a]}),n.filter(o=>o.group===a).map(o=>{const h=t===o.slug;return e.jsx(f,{to:"/documentation",search:{section:o.slug},onClick:()=>l?.(),"aria-current":h?"page":void 0,className:b("rounded-md px-2 py-1.5 text-sm transition-colors hover:bg-accent hover:text-accent-foreground focus-visible:ring-2 focus-visible:ring-ring focus-visible:outline-none",h?"bg-secondary font-medium text-secondary-foreground":"text-muted-foreground"),children:o.title},o.slug)})]},a))})]})}function le(){const t=E();return e.jsx("header",{className:"border-b bg-card print:hidden",children:e.jsxs("div",{className:"mx-auto flex w-full max-w-7xl flex-wrap items-center gap-3 px-4 py-3 md:px-6",children:[e.jsxs(f,{to:"/documentation",search:{},className:"flex items-center gap-2 rounded-md focus-visible:ring-2 focus-visible:ring-ring focus-visible:outline-none",children:[e.jsx("span",{className:"grid size-9 place-items-center rounded-lg bg-primary/15 text-primary ring-1 ring-primary/30",children:e.jsx(I,{className:"size-5"})}),e.jsx("span",{className:"text-sm font-bold tracking-[0.18em] text-foreground",children:"QUERY PULSE"}),e.jsx("span",{className:"hidden text-sm text-muted-foreground sm:inline",children:"Documentation"})]}),e.jsxs("div",{className:"ml-auto flex items-center gap-2",children:[e.jsx(m,{type:"button",variant:"ghost",size:"icon",onClick:t.toggleMode,"aria-label":t.mode==="dark"?"Switch to light mode":"Switch to dark mode",children:t.mode==="dark"?e.jsx(C,{"aria-hidden":!0}):e.jsx(Q,{"aria-hidden":!0})}),e.jsx(m,{asChild:!0,variant:"outline",size:"sm",children:e.jsxs(f,{to:"/",children:["Open Query Pulse",e.jsx(S,{"aria-hidden":!0})]})})]})]})})}function me(){const t=A({from:"/documentation"}),n=k(t.section),[s,i]=r.useState(""),[l,d]=r.useState(!1),c=r.useMemo(()=>te(s),[s]),a=r.useMemo(()=>T[n.slug].replaceAll("{{API_DOCS_URL}}","/docs").replaceAll("{{OPENAPI_URL}}",se).replaceAll("{{VERSION}}","1.0.0"),[n.slug]),g=r.useRef(null),[o,h]=r.useState([]);return r.useEffect(()=>{const u=document.title;return document.title=`${n.title} · Query Pulse documentation`,()=>{document.title=u}},[n.title]),r.useEffect(()=>{n.slug&&window.scrollTo(0,0)},[n.slug]),r.useEffect(()=>{if(!a){h([]);return}const u=g.current;if(!u){h([]);return}const P=Array.from(u.querySelectorAll("h2, h3")).map(p=>({id:p.id,text:p.textContent??"",level:p.tagName==="H2"?2:3})).filter(p=>p.id&&p.text);h(P)},[a]),e.jsxs("div",{className:"min-h-svh",children:[e.jsx("a",{href:"#docs-content",className:"sr-only focus:not-sr-only focus:absolute focus:z-50 focus:m-3 focus:rounded-md focus:bg-primary focus:px-4 focus:py-2 focus:text-primary-foreground",children:"Skip to content"}),e.jsx(le,{}),e.jsxs("div",{className:"mx-auto flex w-full max-w-7xl gap-8 px-4 py-8 md:px-6",children:[e.jsx("aside",{className:"hidden w-60 shrink-0 md:block print:hidden",children:e.jsx("div",{className:"sticky top-6",children:e.jsx(v,{current:n.slug,sections:c,query:s,onQuery:i})})}),e.jsxs("main",{className:"min-w-0 flex-1",children:[e.jsxs("div",{className:"mb-6 md:hidden print:hidden",children:[e.jsxs(m,{type:"button",variant:"outline",className:"w-full justify-between",onClick:()=>d(u=>!u),"aria-expanded":l,"aria-controls":"docs-mobile-nav",children:[e.jsxs("span",{className:"flex items-center gap-2",children:[e.jsx(N,{"aria-hidden":!0}),"Browse sections"]}),e.jsx("span",{className:"truncate pl-3 text-muted-foreground",children:n.title})]}),l&&e.jsx("div",{id:"docs-mobile-nav",className:"mt-3 rounded-lg border bg-card p-4",children:e.jsx(v,{current:n.slug,sections:c,query:s,onQuery:i,onNavigate:()=>d(!1),label:"Documentation sections (mobile)"})})]}),o.length>0&&e.jsxs("details",{className:"mb-8 rounded-lg border bg-card p-4 xl:hidden print:hidden",children:[e.jsx("summary",{className:"cursor-pointer text-sm font-semibold",children:"On this page"}),e.jsx(w,{headings:o})]}),e.jsxs("article",{id:"docs-content",ref:g,className:"docs-prose max-w-3xl",children:[e.jsx("span",{className:"mb-3 inline-flex w-fit items-center rounded-full border border-primary/30 bg-primary/10 px-2.5 py-0.5 text-[0.7rem] font-semibold tracking-[0.16em] text-primary uppercase",children:n.group}),e.jsx("h1",{children:n.title}),e.jsx("p",{className:"docs-lead",children:n.description}),e.jsx(O,{remarkPlugins:[R],rehypePlugins:[L],components:de,children:a})]}),e.jsxs("div",{className:"mt-12 flex max-w-3xl flex-wrap items-center justify-between gap-3 border-t pt-6 text-sm print:hidden",children:[e.jsxs("p",{className:"text-muted-foreground",children:["Query Pulse ","1.0.0"]}),e.jsx(m,{asChild:!0,variant:"outline",size:"sm",children:e.jsxs(f,{to:"/",children:["Open the app",e.jsx(S,{"aria-hidden":!0})]})})]}),e.jsx("footer",{className:"mt-10 max-w-3xl border-t pt-6 print:hidden",children:e.jsx(_,{})})]}),o.length>0&&e.jsx("aside",{className:"hidden w-52 shrink-0 xl:block print:hidden",children:e.jsxs("nav",{"aria-label":"On this page",className:"sticky top-6",children:[e.jsx("p",{className:"text-xs font-semibold tracking-wide text-muted-foreground uppercase",children:"On this page"}),e.jsx(w,{headings:o})]})})]}),e.jsx(x,{className:"fixed -right-24 -bottom-28 -z-10 size-[44rem] opacity-[0.035] print:hidden"})]})}export{me as DocumentationPage};
