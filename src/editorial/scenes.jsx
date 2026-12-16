// The existing pixel scenes from the 15 December Fermentary draft.
export function MapScene() {
  return (
    <div className="step-viz" data-scene="wall-map">
      <svg aria-hidden="true" viewBox="0 0 240 128" shapeRendering="crispEdges">
        <defs>
          <pattern
            id="ferm-map-grid"
            width="8"
            height="8"
            patternUnits="userSpaceOnUse"
          >
            <path
              d="M0 8V0H8"
              stroke="#aad0f1"
              strokeOpacity=".33"
              fill="none"
            />
          </pattern>
          <g id="ferm-map-record">
            <path d="M0 0h19v12H0z" fill="#204069" />
            <path d="M0 0h18v11H0z" fill="#f3f5e4" />
            <path d="M1 3h16v7H1z" fill="#446f9b" />
            <path d="M3 5h10v1H3zm0 2h6v1H3z" fill="#b9dcef" />
          </g>
        </defs>
        <path d="M70 21h106v58H70z" fill="#54240e" opacity=".23" />
        <path d="M67 18h106v55h-5v4H67z" fill="#2b4969" />
        <path d="M68 19h104v53h-5v4H68z" fill="#477ba9" />
        <path d="M68 19h104v53h-5v4H68z" fill="url(#ferm-map-grid)" />
        <path
          d="M68 19h104v1H68zM68 19h1v56h-1zm99 53h5l-5 4z"
          fill="#9dbbd1"
        />
        <path
          d="M73 15h15v7H73zM152 15h15v7h-15z"
          fill="#ffe1a3"
          opacity=".87"
        />
        <path
          d="M95 36H120V61M120 36H145M85 42v19h61v-6"
          fill="none"
          stroke="#d7efff"
          strokeWidth="1.5"
        />
        <use href="#ferm-map-record" x="76" y="30" />
        <use href="#ferm-map-record" x="111" y="30" />
        <use href="#ferm-map-record" x="145" y="30" />
        <use href="#ferm-map-record" x="76" y="55" />
        <use href="#ferm-map-record" x="111" y="55" />
        <path
          d="M142 60h2v-3h4v3h3v3h-3v3h-4v-3h-2zM118 46h4v4h-4z"
          fill="#ffd47f"
        />
        <path d="M75 26h26m36 43h26" stroke="#c6e2fc" />
      </svg>
    </div>
  );
}
export function LoopScene() {
  return (
    <div className="step-viz" data-scene="wall-loop">
      <svg
        role="img"
        aria-label="The OSM Loop. Prime, Log and Dreaming."
        viewBox="0 0 240 128"
        shapeRendering="crispEdges"
      >
        <defs>
          <g id="ferm-loop-cycle" fill="none" strokeLinejoin="miter">
            <path d="M-22 29h-6v-4h-6v-6h-5V10h-4V-8h4v-8h5v-6h6v-4h11m-6-6 7 6-7 7" />
          </g>
        </defs>
        <g transform="translate(120 47)">
          <g stroke="#fff1ce" strokeWidth="6" opacity=".9">
            <use href="#ferm-loop-cycle" />
            <use href="#ferm-loop-cycle" transform="scale(-1 -1)" />
          </g>
          <g className="arrow-ink" strokeWidth="3">
            <use href="#ferm-loop-cycle" />
            <use href="#ferm-loop-cycle" transform="scale(-1 -1)" />
          </g>
        </g>
      </svg>
    </div>
  );
}
export function LayerScene() {
  return (
    <div className="step-viz" data-scene="wall-layers">
      <svg
        role="img"
        aria-label="Collaboration Layer, Agent Layer, Context Layer"
        viewBox="0 0 240 128"
        className="layer-paper"
      >
        <defs>
          <g id="sheet" shapeRendering="crispEdges">
            <path d="M-69 1h138v16H-69z" fill="var(--sheet-edge)" />
            <path d="M-68 2H68v14H-68z" fill="var(--sheet)" />
            <path d="M-67 3h4v12h-4z" fill="currentColor" />
            <path d="M62 8h2v2h-2z" fill="var(--pin)" />
          </g>
        </defs>
        <g transform="translate(120 16)">
          <path
            d="M-49 14v34M49 14v34"
            stroke="var(--sheet-edge)"
            strokeWidth="2"
            shapeRendering="crispEdges"
          />
          <use href="#sheet" color="#c7955c" />
          <text y="12.5">Collaboration Layer</text>
          <use href="#sheet" y="21" color="#7295b6" />
          <text y="33.5">Agent Layer</text>
          <use href="#sheet" y="42" color="#8da17c" />
          <text y="54.5">Context Layer</text>
        </g>
      </svg>
    </div>
  );
}
