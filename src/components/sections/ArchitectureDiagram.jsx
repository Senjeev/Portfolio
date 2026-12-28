/**
 * How the pair-programming app is wired, drawn from its README:
 * browsers send their edits to FastAPI over WebSockets, which merges them; room
 * state lives in memory and is saved to PostgreSQL every 5 seconds and on leave.
 */
export function ArchitectureDiagram() {
  return (
    <figure className="diagram self-start rounded-2xl border border-rule bg-surface p-4 sm:p-6">
      <svg
        viewBox="0 0 400 330"
        role="img"
        aria-labelledby="arch-title arch-desc"
        className="h-auto w-full text-ink"
      >
        <title id="arch-title">Pair programming architecture</title>
        <desc id="arch-desc">
          Two browsers running React exchange edits with a FastAPI server over WebSockets. The server merges everyone&apos;s
          edits with a CRDT, tracks rooms, presence and typing, serves autocomplete over REST, and saves code to PostgreSQL
          every 5 seconds and when someone leaves.
        </desc>

        <style>{`
          .node { fill: rgb(var(--paper)); stroke: rgb(var(--rule)); stroke-width: 1.25; }
          .node-strong { fill: rgb(var(--accent-soft)); stroke: rgb(var(--accent)); stroke-width: 1.25; }
          .t { fill: rgb(var(--ink)); font: 600 13px "Bricolage Grotesque", sans-serif; }
          .s { fill: rgb(var(--muted)); font: 400 11.5px "Bricolage Grotesque", sans-serif; }
          .wire { stroke: rgb(var(--muted)); stroke-width: 1.25; fill: none; }
          .flow { stroke: rgb(var(--accent)); stroke-width: 2; fill: none; stroke-dasharray: 4 10; animation: flow 1.6s linear infinite; }
          .flow.rev { animation-direction: reverse; }
          @keyframes flow { to { stroke-dashoffset: -28; } }
        `}</style>

        <g className="d-node" style={{ "--i": 0 }}>
          <rect className="node" x="12" y="12" width="168" height="62" rx="10" />
          <text className="t" x="28" y="39">Browser, user A</text>
          <text className="s" x="28" y="58">React, Redux, TypeScript</text>
        </g>
        <g className="d-node" style={{ "--i": 1 }}>
          <rect className="node" x="220" y="12" width="168" height="62" rx="10" />
          <text className="t" x="236" y="39">Browser, user B</text>
          <text className="s" x="236" y="58">React, Redux, TypeScript</text>
        </g>

        <path className="wire d-wire" d="M96 74 V128" />
        <path className="flow" d="M96 74 V128" />
        <path className="wire d-wire" d="M304 74 V128" />
        <path className="flow rev" d="M304 74 V128" />
        <text className="s" x="104" y="106">WebSocket</text>
        <text className="s" x="242" y="106">WebSocket</text>

        <g className="d-node" style={{ "--i": 2 }}>
          <rect className="node-strong" x="12" y="128" width="376" height="104" rx="12" />
          <text className="t" x="28" y="154">FastAPI server</text>
          <text className="s" x="28" y="176">Rooms with secret invite links and seat limits</text>
          <text className="s" x="28" y="194">Merges everyone&apos;s edits (CRDT)</text>
          <text className="s" x="28" y="212">Presence, typing indicators, REST autocomplete</text>
        </g>

        <path className="wire d-wire" d="M200 232 V268" />
        <text className="s" x="210" y="255">every 5 seconds and on leave</text>

        <g className="d-node" style={{ "--i": 3 }}>
          <rect className="node" x="96" y="268" width="208" height="50" rx="10" />
          <text className="t" x="112" y="290">PostgreSQL</text>
          <text className="s" x="112" y="307">Room state and last saved code</text>
        </g>
      </svg>
      <figcaption className="mt-3 text-sm text-muted">
        Each browser sends only its own edits. The server merges them, so nobody overwrites anyone else.
      </figcaption>
    </figure>
  );
}
