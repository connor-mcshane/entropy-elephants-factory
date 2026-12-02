# Factory operating guide

## The production line

```text
public issue -> automatic intake -> maintainer gate -> human/Copilot change
             -> pull request -> CI -> human review -> merge -> GitHub Pages
```

The repository is public, so any signed-in GitHub user can submit an issue.
Issue forms request a desired outcome and testable acceptance criteria. The
intake workflow labels each new issue and leaves a status comment using the
short-lived, repository-scoped `GITHUB_TOKEN` supplied by GitHub Actions.

## Starting agent work

GitHub Copilot cloud agent is the no-API-key path. It requires a paid Copilot
plan and must be enabled for the repository owner.

1. Open a triaged, well-scoped issue.
2. Select **Assignees** and choose Copilot.
3. Choose the repository's **Factory** custom agent if GitHub offers an agent
   selector.
4. Let the agent open a pull request.
5. Review the diff and explicitly run CI if GitHub asks for approval.
6. Merge only after checks and human review pass.

If Copilot is unavailable, a human can implement the same issue and use the
same pull-request checks. There is deliberately no Actions job pretending to be
an AI agent without a model credential.

## What is automated now

- Public, structured issue intake
- Deterministic issue labelling and acknowledgement
- Agent and repository instructions
- Exact dependency installation, linting, production rendering tests, and a
  static deployment build on each pull request
- Deployment to GitHub Pages after a merge to `main`

## What still needs a service

Fully automatic AI triage or implementation requires one of:

- GitHub Copilot cloud agent, billed through a paid Copilot subscription; or
- a model provider API key stored as a GitHub Actions secret; or
- a trusted self-hosted runner with an authenticated agent.

Never put an API key in an issue, workflow file, repository variable, commit,
or pull request. Use an encrypted Actions secret and restrict workflow
permissions if a provider is added later.

## Human release gate

The factory intentionally does not auto-merge agent work. Issue text is public
and untrusted, and an agent can make plausible but incorrect changes. A human
maintainer reviews every diff and owns the merge decision.
