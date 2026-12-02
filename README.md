# Entropy Elephants software factory

A small, public software factory for the Entropy Elephants workshop. The seed
product is a one-page website, while GitHub Issues and Actions provide the
factory harness around it.

## How the factory works

1. Anyone with a GitHub account can submit a bug, feature, design, or content
   request through the issue forms.
2. The intake workflow labels and acknowledges the issue without exposing any
   secrets to untrusted issue content.
3. A maintainer applies `agent:ready`. The Factory orchestrator validates the
   gate and places the issue in the local development queue.
4. The locally signed-in Codex worker makes a narrow change in a disposable
   checkout and opens a draft pull request. No model API key is stored in
   GitHub.
5. GitHub-hosted CI runs the build, lint, and rendered-page tests. A second,
   read-only local Codex pass posts a pull-request review with inline comments.
6. A reviewed merge to `main` deploys the website to GitHub Pages.

See [docs/FACTORY.md](docs/FACTORY.md) for the operating guide and current
automation boundary.

## Run locally

Requires Node.js 22.13 or newer.

```bash
npm install
npm run dev
```

Open <http://localhost:3000>.

## Verify

```bash
npm test
npm run lint
npm run build:pages
```

## Run the local agent stations

The worker requires local `gh` and `codex` sign-ins. It opens no inbound port
and polls only maintainer-approved labels.

```bash
gh auth status
codex login status
npm run factory:worker
```

Use `npm run factory:once -- --dry-run` to inspect eligible work without
claiming anything. See [docs/FACTORY.md](docs/FACTORY.md) for the full operating
and recovery guide.

The test command creates a production static export and checks the rendered page.

## Main files

- `app/page.tsx` — page content and structure
- `app/globals.css` — visual design and responsive layout
- `app/layout.tsx` — page title and social metadata
- `public/og.png` — social sharing card
- `.github/workflows/` — intake, CI, and deployment automation
- `.github/agents/factory.agent.md` — instructions for the GitHub Copilot agent
- `factory/worker.mjs` — local development and independent review stations
