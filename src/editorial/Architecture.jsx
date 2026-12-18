import "./architecture.css";

function PortArrow({ dir }) {
  const path =
    dir === "down"
      ? "M6 2v8M2.75 6.75 6 10l3.25-3.25"
      : dir === "both"
        ? "M6 1.75v8.5M3.25 4.25 6 1.5l2.75 2.75M3.25 7.75 6 10.5l2.75-2.75"
        : "M6 10V2M2.75 5.25 6 2l3.25 3.25";
  return (
    <svg className="om-arrow" viewBox="0 0 12 12" aria-hidden="true">
      <path d={path} />
    </svg>
  );
}

function Port({ dir, label }) {
  return (
    <div className="om-port" aria-hidden="true">
      <span className="om-stem" />
      <span className="om-port-pill">
        <PortArrow dir={dir} />
        <span>{label}</span>
      </span>
      <span className="om-stem" />
    </div>
  );
}

const collabCards = [
  {
    title: "Organization & ownership",
    tag: "People",
    text: "Founders, team and clients with clear accountability for every outcome.",
  },
  {
    title: "Value streams",
    tag: "End-to-end",
    text: "How work moves from enquiry to delivery across shared projects and docs.",
  },
  {
    title: "Governance & approvals",
    tag: "Decision rights",
    text: "Review gates, standards and policies defining what agents do and what humans sign off.",
  },
];

const agentCards = [
  {
    title: "Personal agents",
    tag: "Daily support",
    text: "Research, notes, prep and planning grounded in your current priorities.",
  },
  {
    title: "Custom workflows",
    tag: "Capabilities",
    text: "Repeatable agentic systems powering recurring business capabilities.",
  },
  {
    title: "External & local agents",
    tag: "Execution",
    text: "Coding, analysis and private fine-tuned models on cloud or own hardware.",
  },
];

const buckets = [
  "Value streams",
  "Capabilities",
  "Decisions",
  "Governance",
  "Offers",
  "Clients",
  "Ways of working",
];

const operationalGroups = [
  { title: "Customers", items: ["CRM", "Support"] },
  { title: "Finance", items: ["Accounting", "Banking"] },
  { title: "Files & Code", items: ["Docs & Drive", "Repositories"] },
  { title: "Communication", items: ["Email", "Chat"] },
  { title: "Infrastructure", items: ["Hosting", "Local hardware"] },
];

export function Architecture() {
  return (
    <div
      className="om-stack"
      role="region"
      aria-label="Three-layer Business Operating Model"
    >
      {/* Layer 1: Collaboration Layer (People, Value Streams, Governance) */}
      <div className="om-row" data-layer="collab">
        <div className="om-tag">
          <h3>Collaboration Layer</h3>
          <span>People, value streams &amp; governance</span>
        </div>
        <div className="om-body">
          <ul className="om-grid om-grid-3">
            {collabCards.map((card) => (
              <li key={card.title} className="om-card">
                <div className="om-card-head">
                  <strong>{card.title}</strong>
                  <span className="om-meta">{card.tag}</span>
                </div>
                <p>{card.text}</p>
              </li>
            ))}
          </ul>
        </div>
      </div>

      {/* Layer 2: Agent Layer (Orchestration & Capabilities in the middle) */}
      <div className="om-row" data-layer="agent">
        <div className="om-tag">
          <h3>Agent Layer</h3>
          <span>Capabilities &amp; execution in the middle</span>
        </div>
        <div className="om-body">
          <div className="om-agent-arch">
            <div className="om-card om-orch">
              <div className="om-orch-top">
                <div>
                  <strong>Orchestration &amp; routing</strong>
                  <span className="om-meta">Skills · MCPs · Models · APIs</span>
                </div>
                <span className="om-intake">From Collaboration Layer</span>
              </div>
              <p>
                Dispatches work to the right agent or workflow, enforces
                governance boundaries and returns drafts for human review.
              </p>
            </div>
            <ul className="om-agent-tree">
              {agentCards.map((card) => (
                <li key={card.title} className="om-card">
                  <div className="om-card-head">
                    <strong>{card.title}</strong>
                    <span className="om-meta">{card.tag}</span>
                  </div>
                  <p>{card.text}</p>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>

      {/* Layer 3: Context Layer (Data, Business Ontology, Memory & Connected Technology) */}
      <div className="om-row" data-layer="ctx">
        <div className="om-tag">
          <h3>Context Layer</h3>
          <span>Your sourdough starter: data, ontology &amp; memory</span>
        </div>
        <div className="om-body">
          <div className="om-ctx-stack">
            <div className="om-feeds">
              <div className="om-feed-col">
                <div className="om-feed is-collab">
                  <span className="om-feed-title">From the Collaboration Layer</span>
                  <span className="om-feed-sub">
                    Approved decisions, standards &amp; updated rules
                  </span>
                </div>
                <Port dir="both" label="Decisions down, truth up" />
              </div>
              <div className="om-feed-col">
                <div className="om-feed is-agent">
                  <span className="om-feed-title">From the Agent Layer</span>
                  <span className="om-feed-sub">
                    Prime loads context at start; Log records outcomes
                  </span>
                </div>
                <Port dir="both" label="OSM & MCP · read & write" />
              </div>
            </div>

            <div className="om-hub">
              <div className="om-hub-main">
                <div className="om-hub-head">
                  <strong>Business Operating Model</strong>
                  <span className="om-hub-badge">Semantic model &amp; ontology</span>
                </div>
                <p>
                  The shared source of meaning connecting how your company works
                  to the data behind it. People, software and agents read the
                  same rules instead of starting from zero.
                </p>
              </div>
              <div className="om-buckets">
                <span className="om-buckets-label">Core domains &amp; memory</span>
                <div className="om-buckets-list">
                  {buckets.map((bucket) => (
                    <span key={bucket} className="om-bucket">
                      {bucket}
                    </span>
                  ))}
                </div>
              </div>
            </div>

            <Port dir="up" label="Syncs, APIs & MCP · raw data stays at source" />

            <div className="om-tray">
              <div className="om-tray-head">
                <strong>Operational systems &amp; infrastructure</strong>
                <span>Raw records stay in your own tools; your starter holds the meaning</span>
              </div>
              <div className="om-tray-groups">
                {operationalGroups.map((group) => (
                  <div className="om-tray-group" key={group.title}>
                    <span className="om-group-title">{group.title}</span>
                    <div className="om-chips">
                      {group.items.map((item) => (
                        <span key={item} className="om-chip">
                          {item}
                        </span>
                      ))}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
