import "./architecture.css";

function FlowBridge({ label }) {
  return (
    <div className="om-bridge" aria-hidden="true">
      <span className="om-bridge-line" />
      <span className="om-bridge-pill">
        <svg className="om-arrow" viewBox="0 0 12 12">
          <path d="M6 1.75v8.5M3.25 4.25 6 1.5l2.75 2.75M3.25 7.75 6 10.5l2.75-2.75" />
        </svg>
        <span>{label}</span>
      </span>
      <span className="om-bridge-line" />
    </div>
  );
}

const collabItems = [
  {
    title: "People & ownership",
    text: "You, your team and your clients working from the same picture.",
  },
  {
    title: "Value streams",
    text: "How work moves from first enquiry to finished delivery.",
  },
  {
    title: "Governance & approvals",
    text: "Clear boundaries for what agents draft and what humans sign off.",
  },
];

const agentItems = [
  {
    title: "Daily assistants",
    text: "Notes, research and prep grounded in your current priorities.",
  },
  {
    title: "Custom workflows",
    text: "Repeatable agentic systems powering recurring work with review.",
  },
  {
    title: "External & private models",
    text: "Frontier models today, or private fine-tuned models on your own hardware.",
  },
];

const starterDomains = [
  "Value streams",
  "Capabilities",
  "Decisions",
  "Governance",
  "Offers",
  "Memory",
];

export function Architecture() {
  return (
    <div
      className="om-stack"
      role="region"
      aria-label="Three-layer Business Operating Model"
    >
      <div className="om-row" data-layer="collab">
        <div className="om-tag">
          <h3>Collaboration Layer</h3>
          <span>People &amp; decisions</span>
        </div>
        <ul className="om-grid om-grid-3">
          {collabItems.map((item) => (
            <li key={item.title} className="om-card">
              <strong>{item.title}</strong>
              <p>{item.text}</p>
            </li>
          ))}
        </ul>
      </div>

      <FlowBridge label="Decisions down · Drafts for review" />

      <div className="om-row" data-layer="agent">
        <div className="om-tag">
          <h3>Agent Layer</h3>
          <span>Capabilities &amp; execution</span>
        </div>
        <ul className="om-grid om-grid-3">
          {agentItems.map((item) => (
            <li key={item.title} className="om-card">
              <strong>{item.title}</strong>
              <p>{item.text}</p>
            </li>
          ))}
        </ul>
      </div>

      <FlowBridge label="OSM Prime & Log · MCP read & write" />

      <div className="om-row" data-layer="ctx">
        <div className="om-tag">
          <h3>Context Layer</h3>
          <span>Your sourdough starter</span>
        </div>
        <div className="om-ctx-grid">
          <div className="om-card om-ctx-main">
            <div className="om-ctx-head">
              <strong>Business Operating Model</strong>
              <span className="om-ctx-badge">Data, ontology &amp; memory</span>
            </div>
            <p>
              The shared source of truth connecting how your business works to
              the data behind it, so people, software and agents never start
              from zero.
            </p>
            <div className="om-pills" aria-label="Core starter domains">
              {starterDomains.map((domain) => (
                <span key={domain} className="om-pill">
                  {domain}
                </span>
              ))}
            </div>
          </div>
          <div className="om-card om-ctx-systems">
            <strong>Operational systems</strong>
            <span className="om-meta">Raw data stays at source</span>
            <p>
              CRM, accounting, docs, code, email and local hardware stay where
              they already live, connected via open APIs and MCP.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
