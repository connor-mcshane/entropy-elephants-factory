# Entropy Elephants software factory

A small, public software factory for the Entropy Elephants workshop. The seed
product is a one-page website, while GitHub Issues and Actions provide the
factory harness around it.

## How the factory works

1. Anyone with a GitHub account can submit a bug, feature, design, or content
   request through the issue forms.
2. The intake workflow labels and acknowledges the issue without exposing any
   secrets to untrusted issue content.
3. A maintainer can assign the repository's `Factory` Copilot agent to a
   well-scoped issue. Copilot availability depends on the repository owner's
   GitHub plan; no model API key is stored here.
4. The agent or a human opens a pull request. CI runs the build, lint, and
   rendered-page tests.
5. A reviewed merge to `main` deploys the website to GitHub Pages.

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

The test command creates a production static export and checks the rendered page.

## Main files

- `app/page.tsx` — page content and structure
- `app/globals.css` — visual design and responsive layout
- `app/layout.tsx` — page title and social metadata
- `public/og.png` — social sharing card
- `.github/workflows/` — intake, CI, and deployment automation
- `.github/agents/factory.agent.md` — instructions for the GitHub Copilot agent
