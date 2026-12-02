const stages = [
  {
    number: "01",
    title: "Intake",
    copy: "Anyone can file a structured GitHub issue. A maintainer marks the task factory-ready.",
    tone: "yellow",
  },
  {
    number: "02",
    title: "Develop",
    copy: "A local Codex worker claims approved work, edits a disposable checkout and opens a draft pull request.",
    tone: "purple",
  },
  {
    number: "03",
    title: "Verify",
    copy: "GitHub-hosted CI builds, lints and tests the proposed change away from the local worker.",
    tone: "coral",
  },
  {
    number: "04",
    title: "Review",
    copy: "A separate read-only Codex pass posts review comments. A human still owns the merge.",
    tone: "green",
  },
];

const signals = [
  ["QUEUE", "OPEN"],
  ["CODEX", "LOCAL"],
  ["TEST GATE", "ARMED"],
];

const issueUrl = "https://github.com/connor-mcshane/entropy-elephants-factory/issues/new/choose";

export default function Home() {
  return (
    <main>
      <header className="site-header shell">
        <a className="wordmark" href="#top" aria-label="Entropy Elephants home">
          <span className="mark">EE</span>
          <span>Entropy Elephants</span>
        </a>
        <nav aria-label="Main navigation">
          <a href="#pipeline">Pipeline</a>
          <a href="#guardrails">Guardrails</a>
          <a className="nav-cta" href={issueUrl}>Submit a task ↗</a>
        </nav>
      </header>

      <section className="hero shell" id="top">
        <div className="hero-copy">
          <p className="eyebrow"><span className="live-dot" /> Factory 01 · London</p>
          <h1>Ship ideas.<br /><em>Not tabs.</em></h1>
          <p className="lede">
            A GitHub issue enters. A planned, built, tested and reviewed change leaves.
            Meet the small software factory run by Entropy Elephants.
          </p>
          <div className="hero-actions">
            <a className="button primary" href={issueUrl}>Feed the factory <span>↗</span></a>
            <a className="button secondary" href="#pipeline">See how it works <span>↓</span></a>
          </div>
        </div>

        <aside className="control-panel" aria-label="Factory status">
          <div className="panel-top">
            <span>LIVE SYSTEM</span>
            <span>EE–001</span>
          </div>
          <div className="elephant" aria-hidden="true">
            <div className="elephant-ear" />
            <div className="elephant-head">
              <span className="elephant-eye" />
              <span className="elephant-trunk" />
            </div>
            <div className="orbit orbit-one" />
            <div className="orbit orbit-two" />
          </div>
          <div className="signal-list">
            {signals.map(([label, value]) => (
              <div className="signal" key={label}>
                <span>{label}</span>
                <strong><i /> {value}</strong>
              </div>
            ))}
          </div>
        </aside>
      </section>

      <div className="ticker" aria-hidden="true">
        <div>PLAN <span>◆</span> BUILD <span>◆</span> TEST <span>◆</span> REVIEW <span>◆</span> PLAN <span>◆</span> BUILD <span>◆</span> TEST <span>◆</span> REVIEW</div>
      </div>

      <section className="pipeline shell" id="pipeline">
        <div className="section-heading">
          <p className="eyebrow">THE PIPELINE</p>
          <h2>Four stations.<br />One clear exit.</h2>
          <p>Agents can suggest and edit. Deterministic checks hold the keys.</p>
        </div>
        <div className="stage-grid">
          {stages.map((stage) => (
            <article className={`stage-card ${stage.tone}`} key={stage.number}>
              <div className="stage-number">{stage.number}</div>
              <div>
                <h3>{stage.title}</h3>
                <p>{stage.copy}</p>
              </div>
              <span className="corner-arrow">↘</span>
            </article>
          ))}
        </div>
        <p className="guide-link"><a href="https://github.com/connor-mcshane/entropy-elephants-factory/blob/main/docs/FACTORY.md">Read the factory operating guide →</a></p>
      </section>

      <section className="brief-section shell" id="submit">
        <div className="brief-card">
          <div className="brief-label">EXAMPLE INPUT / ISSUE #001</div>
          <div className="brief-content">
            <div>
              <span className="status-pill">FACTORY-READY</span>
              <h2>Make the homepage feel alive.</h2>
            </div>
            <dl>
              <div><dt>OUTCOME</dt><dd>Add a live factory status panel</dd></div>
              <div><dt>ACCEPTANCE</dt><dd>Responsive, accessible, build passes</dd></div>
              <div><dt>OUT OF SCOPE</dt><dd>Authentication and persistence</dd></div>
            </dl>
          </div>
          <div className="brief-footer">
            <p>Anyone can submit. Maintainers control what executes.</p>
            <a href={issueUrl}>GITHUB ISSUES →</a>
          </div>
        </div>
      </section>

      <section className="guardrails shell" id="guardrails">
        <div>
          <p className="eyebrow">BUILT-IN BRAKES</p>
          <h2>Fast does not mean feral.</h2>
        </div>
        <div className="guardrail-list">
          <div><span>01</span><p><strong>Public inbox, gated execution.</strong> Anyone can propose work. Only labelled issues enter the machine.</p></div>
          <div><span>02</span><p><strong>Bounded agent runs.</strong> Agent work is scoped to one issue, one branch and the minimum tools it needs.</p></div>
          <div><span>03</span><p><strong>Humans own the merge.</strong> The factory prepares evidence and a branch. A person makes the final call.</p></div>
        </div>
      </section>

      <footer className="shell">
        <div className="wordmark"><span className="mark">EE</span><span>Entropy Elephants</span></div>
        <p>Software Factory Workshop · 2026</p>
        <a href="#top">Back to top ↑</a>
      </footer>
    </main>
  );
}
