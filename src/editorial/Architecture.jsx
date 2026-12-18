import "./architecture.css";

const layers = [
  {
    id: "collab",
    num: "01",
    title: "Collaboration Layer",
    summary: "Where people and agents plan, review and decide together.",
    items: ["Shared workspace", "Projects & docs", "Reviews & approvals"],
    flowBelow: "Direction down, drafts & updates up",
  },
  {
    id: "agent",
    num: "02",
    title: "Agent Layer",
    summary: "Where personal, custom and external agents execute the work.",
    items: ["Personal & custom agents", "Skills & MCPs", "Cloud & local models"],
    flowBelow: "Live context up, logged decisions down",
  },
  {
    id: "ctx",
    num: "03",
    title: "Context Layer",
    summary: "Your Business Operating Model: data, rules, ontology and memory.",
    items: ["Structured data", "Decisions & rules", "Connected systems"],
    flowBelow: null,
  },
];

export function Architecture() {
  return (
    <ol
      className="architecture-map"
      aria-label="Three-layer Business Operating Model"
    >
      {layers.map((layer) => (
        <li key={layer.id}>
          <div className="layer-head">
            <span className="layer-num" aria-hidden="true">
              {layer.num}
            </span>
            <strong>{layer.title}</strong>
          </div>
          <p>{layer.summary}</p>
          <ul className="layer-pills" aria-label={layer.title + " capabilities"}>
            {layer.items.map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ul>
          {layer.flowBelow && (
            <span className="layer-flow" aria-hidden="true">
              ↕ {layer.flowBelow}
            </span>
          )}
        </li>
      ))}
    </ol>
  );
}
