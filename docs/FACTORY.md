# Factory operating guide

## Production line

```text
public issue
    ↓
GitHub Action: deterministic intake
    ↓
maintainer applies agent:ready
    ↓
GitHub Action: triage gate → agent:queued
    ↓
local Codex run: development → draft pull request
    ↓
GitHub Action: build + lint + tests → agent:review-ready
    ↓
separate local Codex run: read-only review + inline comments
    ↓
human review → merge → GitHub Pages
```

GitHub Actions is the visible state machine. The model-backed development and
review stations execute on a local Mac because this repository has neither a
Copilot entitlement nor a model API key. The worker uses the existing local
ChatGPT-managed Codex login.

There is no webhook, tunnel, inbound port, or general GitHub self-hosted runner.
The worker polls GitHub through the authenticated `gh` CLI. This avoids exposing
the laptop to inbound internet traffic and avoids allowing arbitrary public
pull-request workflows onto the machine.

## Start the worker

Prerequisites:

```bash
gh auth status
codex login status
npm ci
```

Inspect the queues without claiming work:

```bash
npm run factory:once -- --dry-run
```

Run both local stations continuously:

```bash
npm run factory:worker
```

Useful variants:

```bash
node factory/worker.mjs --once
node factory/worker.mjs --mode development
node factory/worker.mjs --mode review
node factory/worker.mjs --interval 60
```

Only one worker can run at a time. It holds a process lock in the operating
system's temporary directory.

## Queue development

1. Review a triaged issue carefully. Issue titles, descriptions, links, and
   attachments are untrusted public input.
2. Resolve `needs:clarification`, if present.
3. As a repository maintainer, apply `agent:ready`.
4. The **Factory orchestrator** Action verifies `status:triaged`, replaces the
   label with `agent:queued`, and records the factory stations on the issue.
5. The local worker claims the issue as `agent:running`.

The development station:

- makes a fresh disposable clone;
- installs the already-approved dependency graph with lifecycle scripts
  disabled;
- invokes `codex exec --ephemeral --sandbox workspace-write`;
- passes issue text as delimited, explicitly untrusted product input;
- blocks changes to the factory control plane;
- checks the diff for whitespace errors;
- pushes a `factory/issue-*` branch and opens a draft pull request; and
- never merges.

Codex non-interactive mode reuses the locally saved CLI authentication. The
worker strips model-provider and GitHub token environment variables from the
agent process and does not expose `gh` credentials in its prompt.

## CI and independent review

Pull requests from `factory/issue-*` branches run GitHub-hosted CI. Only after
the build, lint, rendered-page tests, and Pages export pass does the CI workflow
apply `agent:review-ready`.

The review station is a new ephemeral `codex exec` run with a read-only sandbox.
It receives a structured-output schema, compares the pull request with `main`,
and returns only concrete findings. The worker validates every generated path
and line against the actual GitHub diff before posting a `COMMENT` review.
Generated comments that do not map to a visible right-side diff line are
discarded. The review agent cannot approve or merge.

## Label state

| Label | Meaning |
| --- | --- |
| `agent:ready` | Maintainer authorises agent execution |
| `agent:queued` | Actions accepted the issue; local development is waiting |
| `agent:running` | Local development agent claimed the issue |
| `agent:pr-open` | Development agent opened a draft pull request |
| `agent:review-ready` | CI passed; local review is waiting |
| `agent:review-running` | Local review agent claimed the pull request |
| `agent:reviewed` | Independent review was posted |
| `agent:failed` | A station needs maintainer attention |

For a recoverable failure, inspect the issue or pull-request comment, fix the
cause, remove `agent:failed`, and reapply the appropriate queue label. Do not
queue the same item while another worker is active.

## Security boundary

The `agent:ready` label is the execution capability. Only maintainers should be
able to apply it, and they must review the entire issue first. Natural-language
prompt-injection defenses are not a substitute for that gate.

The local worker is deliberately not registered as a general GitHub Actions
self-hosted runner. Public-repository pull requests can propose workflow code,
and running that code directly on a personal machine risks its credentials and
files. GitHub-hosted runners execute the deterministic CI instead.

No agent auto-merges. A human maintainer reviews the diff, CI evidence, and
independent agent comments and owns the release decision.
