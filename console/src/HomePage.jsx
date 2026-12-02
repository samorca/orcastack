import "./home.css";

const capabilities = [
  {
    number: "01",
    label: "SOURCE",
    title: "Governed source",
    description: "Repositories, reviews, teams, and policy share one ownership model.",
  },
  {
    number: "02",
    label: "DELIVERY",
    title: "Continuous delivery",
    description: "Build evidence moves through controlled environments with clear status.",
  },
  {
    number: "03",
    label: "SECURITY",
    title: "Security in context",
    description: "Identity, approvals, and audit records stay attached to every operation.",
  },
  {
    number: "04",
    label: "AUTOMATION",
    title: "Programmable platform",
    description: "APIs and SDKs extend delivery across software and physical workflows.",
  },
];

const workflow = [
  ["01", "Connect", "Bring your repositories and teams together."],
  ["02", "Validate", "Build, test, and secure every change."],
  ["03", "Deliver", "Promote verified releases with control."],
  ["04", "Operate", "Observe services and automate response."],
];

function ArrowIcon() {
  return (
    <svg aria-hidden="true" viewBox="0 0 20 20" fill="none">
      <path d="M3.5 10h12m-5-5 5 5-5 5" />
    </svg>
  );
}

function Brand() {
  return (
    <a className="os-home-brand" href="/" aria-label="OrcaStack home">
      <span className="os-home-brand__mark" aria-hidden="true"><i /><i /><i /></span>
      <span>orca<span>stack</span></span>
    </a>
  );
}

export default function HomePage() {
  return (
    <div className="os-home">
      <header className="os-home-header">
        <Brand />
        <nav className="os-home-nav" aria-label="Main navigation">
          <a href="#platform">Platform</a>
          <a href="#capabilities">Capabilities</a>
          <a href="#workflow">How it works</a>
        </nav>
        <a className="os-home-header__action" href="/dashboard">
          Open dashboard <ArrowIcon />
        </a>
      </header>

      <main>
        <section className="os-home-hero" id="platform">
          <div className="os-home-hero__grid" aria-hidden="true" />
          <div className="os-home-hero__copy">
            <span className="os-home-eyebrow"><i /> DEVELOPER CONTROL PLANE</span>
            <h1>Build boldly.<br /><span>Operate securely.</span></h1>
            <p className="os-home-hero__lede">
              One governed system for source, CI/CD, private-cloud delivery, and
              hardware-backed automation.
            </p>
            <div className="os-home-hero__actions">
              <a className="os-home-button os-home-button--primary" href="/dashboard">
                Open dashboard <ArrowIcon />
              </a>
              <a className="os-home-button os-home-button--quiet" href="#capabilities">
                Explore the platform <span aria-hidden="true">↓</span>
              </a>
            </div>
            <div className="os-home-proof">
              <span><b>Source</b> governed repositories</span>
              <span><b>Delivery</b> policy-aware releases</span>
              <span><b>Automation</b> software and devices</span>
            </div>
          </div>

          <div className="os-home-visual" aria-label="OrcaStack delivery flow">
            <div className="os-home-visual__top">
              <span><i /> PLATFORM FLOW</span>
              <span>CONTROL PLANE <b>●</b></span>
            </div>
            <div className="os-home-flow">
              {[
                ["01", "Source", "Git · Reviews · Policy", "source"],
                ["02", "Build & secure", "CI · Tests · Scans", "build"],
                ["03", "Release", "Artifacts · Approvals", "release"],
                ["04", "Operate", "Cloud · Kubernetes · Devices", "operate"],
              ].map(([number, title, detail, kind], index) => (
                <div className="os-home-flow__step" key={number}>
                  <span className={`os-home-flow__icon os-home-flow__icon--${kind}`}>{number}</span>
                  <div><strong>{title}</strong><small>{detail}</small></div>
                  {index < 3 && <span className="os-home-flow__link" aria-hidden="true" />}
                </div>
              ))}
            </div>
            <div className="os-home-visual__foot">
              <span><i /> POLICY CHECKS ACTIVE</span>
              <span>Evidence follows every release <b>↗</b></span>
            </div>
            <div className="os-home-orbit os-home-orbit--one" />
            <div className="os-home-orbit os-home-orbit--two" />
          </div>
        </section>

        <section className="os-home-capabilities" id="capabilities">
          <div className="os-home-section-heading">
            <div>
              <span className="os-home-eyebrow">ONE OPERATING MODEL</span>
              <h2>Everything connected.<br /><span>Nothing out of control.</span></h2>
            </div>
            <p>Keep teams, delivery, and runtime aligned through shared identity, policy, and evidence.</p>
          </div>
          <div className="os-home-capability-grid">
            {capabilities.map((item) => (
              <article className="os-home-capability" key={item.number}>
                <div className="os-home-capability__meta"><span>{item.number}</span><small>{item.label}</small></div>
                <h3>{item.title}</h3>
                <p>{item.description}</p>
                <span className="os-home-capability__rule" />
              </article>
            ))}
          </div>
        </section>

        <section className="os-home-workflow" id="workflow">
          <div className="os-home-section-heading">
            <div>
              <span className="os-home-eyebrow">FROM FIRST COMMIT TO CONTROLLED RUNTIME</span>
              <h2>A clear path from idea<br /><span>to trusted operation.</span></h2>
            </div>
            <a className="os-home-text-link" href="/dashboard">Explore the workspace <ArrowIcon /></a>
          </div>
          <div className="os-home-workflow__steps">
            {workflow.map(([number, title, description]) => (
              <article key={number}>
                <span>{number}</span>
                <h3>{title}</h3>
                <p>{description}</p>
              </article>
            ))}
          </div>
        </section>

        <section className="os-home-cta">
          <div>
            <span className="os-home-eyebrow">READY WHEN YOU ARE</span>
            <h2>Your platform.<br /><span>Your operating model.</span></h2>
          </div>
          <a className="os-home-button os-home-button--primary" href="/dashboard">
            Enter OrcaStack <ArrowIcon />
          </a>
          <div className="os-home-cta__glow" aria-hidden="true" />
        </section>
      </main>

      <footer className="os-home-footer">
        <Brand />
        <span>Build. Secure. Ship. Operate.</span>
        <span>© 2026 OrcaStack</span>
      </footer>
    </div>
  );
}
