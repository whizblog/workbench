# Workbench

A three-pane API reference with endpoint metadata, code tabs, and example responses.

**Astro · MIT · Runs without an account · Whiz REST / CLI / MCP compatible**

Includes a sitemap, metadata validation, and persistent light/dark controls.

[Live preview](https://whizblog.github.io/workbench/) · [All starters](https://whizblog.github.io/)

## Run locally

Use Node **22.23.4 or newer** (see `.nvmrc`).

```bash
git clone https://github.com/whizblog/workbench.git
cd workbench
npm ci
cp .env.example .env
npm run dev
```

Open `http://localhost:4321`. Fixture mode uses original sample content from `content/fixtures.json`. No API key or signup is needed. [Try the live preview](https://whizblog.github.io/workbench/) or [browse the gallery](https://whizblog.github.io/).

## Connect Whiz

1. Create or sign in to an account at [app.whiz.pub](https://app.whiz.pub).
2. Get an API key from **Settings → Developer** and put it in `.env` as `WHIZ_API_KEY`.
3. Inspect sample writes with `npm run seed -- --dry-run`.
4. Run `npm run seed` to create sample **drafts**. Existing slugs cause an error before any writes; unrelated entries are never overwritten. A network failure can leave a partial seed; inspect content before rerunning.
5. Review the drafts in Whiz. To replace those sample drafts and publish the fixtures, run `npm run seed -- --publish --update`. `--update` replaces all fields of this starter's existing sample entries. It is intended for disposable sample content.
6. Set `WHIZ_SOURCE=api` in `.env`, restart development, and rebuild for deployment.

The public reader only receives published entries tagged `starter-workbench` with `metadata.starter` equal to `workbench`. Publish your own entries with those fields to include them. The API key stays on the build machine; never put it in a `PUBLIC_` or `NEXT_PUBLIC_` variable.

To disable Whiz's own public blog, explicitly enable headless mode in **Settings → Advanced**, or run `whiz headless enable` after CLI authentication. This is optional for using the API. Headless mode and a custom domain configured in Whiz are mutually exclusive. Your frontend's domain is configured at its own hosting provider.

## How it works

- `lib/whiz.mjs`: authenticated reads, offset pagination, body retrieval, scope checks, timeouts, and explicit errors. API failures never fall back to fixture content. A 429 fails the read; obey `Retry-After` before retrying. Writes are not blindly retried.
- `lib/markdown.mjs`: Markdown rendering with executable HTML and unsafe URLs removed.
- `content/fixtures.json`: portable content and the metadata contract.
- `scripts/seed.mjs`: explicit, collision-aware sample writes. It does not enable headless mode, change account settings, or delete content.
- `test/integration.test.mjs`: account-free tests of API pagination, draft exclusion, transport, sanitization, and fixtures.

Method, path, parameters, and response objects render reference pages. Code snippets describe a fictional API and never execute requests.

Whiz has posts/pages plus arbitrary JSON metadata (up to 16 KB per entry). This starter models its own relationships in that metadata; it does not require new Whiz API features.

## Publishing workflows

Use the web editor, [REST API](https://docs.whiz.pub/api.html), [CLI](https://docs.whiz.pub/cli.html), or [MCP](https://docs.whiz.pub/mcp.html). Keep the starter tag and metadata when updating entries. API publishing is an upsert; provide the complete fields you intend to keep.

For an AI-assisted workflow, configure the authenticated Whiz MCP endpoint in your client, then ask it to create a **draft** with the same tag and metadata as a fixture. Review the draft before publishing. The frontend still reads through the REST API.

## Deploy

Run `npm run build` and deploy `dist/` to any static host. Set `WHIZ_SOURCE=api`, `WHIZ_API_KEY`, and an absolute HTTPS `SITE_URL` as build variables. This starter generates its own `/sitemap.xml`; rebuild after publishing or editing. A signed Whiz content webhook can trigger your hosting provider build hook. The webhook receiver and host-specific deployment setup are not included.

Whiz manages content; you supply frontend hosting. No Whiz production code or private repository history is included.

## Verify and contribute

```bash
npm test
npm run build
```

See [CONTRIBUTING.md](CONTRIBUTING.md). Code and original fixtures are covered by the [MIT licence](LICENSE). [Browse all Whiz starters](https://github.com/whizblog).

## GitHub Pages preview

The included `pages.yml` workflow publishes the fixture demo after Pages is enabled with **GitHub Actions** as its source. It needs no Whiz API key. Links and assets support the repository subpath through `BASE_PATH`.

For a local Pages build:

```bash
WHIZ_SOURCE=fixtures PUBLIC_DEMO=1 BASE_PATH=/workbench SITE_URL=https://whizblog.github.io npm run build
```

Serve `dist/` below the same path. A root deployment can leave `BASE_PATH` unset.

## Appearance

Use the visible **Light** and **Dark** controls. The first visit follows the operating system; an explicit choice is saved for this starter and retained across pages and reloads. Theme controls work even when browser storage is unavailable. A `?theme=light` or `?theme=dark` URL temporarily selects a theme without overwriting a saved choice, which also lets gallery previews match their surrounding theme.

## Design and content contract

Method, path, parameters, and response objects render reference pages. Code snippets describe a fictional API and never execute requests.

The fictional fixture content demonstrates the rendering model; it is not a real service, event, product offer, or customer account. Browser interactions do not send writes to Whiz. Keep the API key on the build machine.

### Structured fields

Content kinds: endpoint. Required fields by kind: method/path/params/response/version. See the original JSON fixtures and lib/model.mjs for the checked contract. Invalid data fails the build instead of silently changing the reader experience.

## Reader workspace

A three-pane API lab with endpoint search, parameter inputs, generated code, and local mock responses.

- Interactive request builder
- Generated code languages
- Local response preview

Whiz supplies the published Markdown and structured metadata. Reader preferences, notes, and progress are local to this device; exports download files without uploading them. No new API credentials or backend writes are introduced by these controls.
