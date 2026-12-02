# Entropy Elephants website

The seed product for the Entropy Elephants software-factory workshop. It is a
single-page site that gives the future factory a small, real codebase to change.

The factory harness is deliberately not part of this first version. It can be
added later as a separate GitHub Actions workflow that receives tasks from
GitHub Issues, runs an agent, checks the result, and opens a pull request.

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
```

The test command creates a production build and checks the server-rendered page.

## Main files

- `app/page.tsx` — page content and structure
- `app/globals.css` — visual design and responsive layout
- `app/layout.tsx` — page title and social metadata
- `public/og.png` — social sharing card
