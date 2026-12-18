import "./architecture.css";

function FlowBridge({ leftDir, leftLabel, rightDir, rightLabel }) {
  return (
    <div className="layer-bridge" aria-hidden="true">
      <span className="bridge-lane">
        <svg viewBox="0 0 12 12" width="11" height="11" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
          {leftDir === "down" ? (
            <path d="M6 2v8M3 7l3 3 3-3" />
          ) : (
            <path d="M6 10V2M3 5l3-3 3 3" />
          )}
        </svg>
        {leftLabel}
      </span>
      <span className="bridge-lane">
        <svg viewBox="0 0 12 12" width="11" height="11" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
          {rightDir === "down" ? (
            <path d="M6 2v8M3 7l3 3 3-3" />
          ) : (
            <path d="M6 10V2M3 5l3-3 3 3" />
          )}
        </svg>
        {rightLabel}
      </span>
    </div>
  );
}

const layers = [
  {
    id: "collab",
    title: "Collaboration Layer",
    role: "Humans & agents",
    summary: "Where you plan, review drafts and make decisions together.",
    items: ["Shared workspace", "Projects & docs", "Reviews & approvals"],
    bridge: {
      leftDir: "down",
      leftLabel: "Direction & approvals",
      rightDir: "up",
      rightLabel: "Drafts & outputs",
    },
  },
  {
    id: "agent",
    title: "Agent Layer",
    role: "Work in the middle",
    summary: "Personal, custom and external agents running tasks between context and people.",
    items: ["Personal & custom agents", "Skills & MCPs", "Cloud & local models"],
    bridge: {
      leftDir: "up",
      leftLabel: "Data & context",
      rightDir: "down",
      rightLabel: "Logged decisions",
    },
  },
  {
    id: "ctx",
    title: "Context Layer",
    role: "Your sourdough starter",
    summary: "Structured data, business ontology, rules and memory you own.",
    items: ["Structured data", "Business ontology", "Rules & memory"],
    base: {
      label: "Connected systems",
      detail: "CRM, email, docs, finance, code",
    },
  },
];

export function Architecture() {
  return (
    <div
      className="architecture-diagram"
      role="region"
      aria-label="Three-layer Business Operating Model"
    >
      {layers.map((layer) => (
        <div className="layer-slot" key={layer.id}>
          <div className={`layer-card layer-${layer.id}`}>
            <div className="layer-head">
              <span className="layer-dot" aria-hidden="true" />
              <strong>{layer.title}</strong>
              <span className="layer-role">{layer.role}</span>
            </div>
            <p>{layer.summary}</p>
            <ul className="layer-pills" aria-label={layer.title + " capabilities"}>
              {layer.items.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
            {layer.base && (
              <div className="layer-base">
                <span>{layer.base.label}</span>
                <small>{layer.base.detail}</small>
              </div>
            )}
          </div>
          {layer.bridge && <FlowBridge {...layer.bridge} />}
        </div>
      ))}
    </div>
  );
}
