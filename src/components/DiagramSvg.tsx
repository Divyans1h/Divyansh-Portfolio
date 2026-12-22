import { useId } from "react";
import type { Diagram, DNode } from "../data/diagrams";

function NodeText({ n }: { n: DNode }) {
  const subs = n.sub ? n.sub.split("\n") : [];
  const lines = 1 + subs.length;
  const lh = 14.5;
  const first = n.y + n.h / 2 - ((lines - 1) * lh) / 2 + 4;
  const cx = n.x + n.w / 2;
  if (n.note) {
    return (
      <text x={cx} y={n.y + n.h / 2 + 4} textAnchor="middle" className="d-note">
        {n.label}
      </text>
    );
  }
  return (
    <text textAnchor="middle" x={cx}>
      <tspan x={cx} y={first} className="d-label">
        {n.label}
      </tspan>
      {subs.map((s, i) => (
        <tspan key={i} x={cx} y={first + lh * (i + 1)} className="d-sub">
          {s}
        </tspan>
      ))}
    </text>
  );
}

export default function DiagramSvg({ d, animate = true }: { d: Diagram; animate?: boolean }) {
  const uid = useId().replace(/:/g, "");
  const marker = `arrow-${uid}`;
  return (
    <svg
      viewBox={`0 0 ${d.w} ${d.h}`}
      role="img"
      aria-label={`${d.title}. ${d.caption}`}
      className={`diagram ${animate ? "diagram-anim" : ""}`}
    >
      <defs>
        <marker id={marker} viewBox="0 0 10 10" refX="8.5" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse">
          <path d="M0 0 L10 5 L0 10 z" className="d-arrow" />
        </marker>
      </defs>
      {d.groups.map((g, i) => (
        <g key={`g${i}`} className={`d-group tone-${g.tone}`}>
          <rect x={g.x} y={g.y} width={g.w} height={g.h} rx={14} strokeDasharray={g.dashed ? "6 5" : undefined} />
          <text x={g.x + 14} y={g.y + 20} className="d-group-label">
            {g.label}
          </text>
        </g>
      ))}
      {d.edges.map((e, i) => (
        <g key={`e${i}`}>
          <polyline
            points={e.pts.map((p) => p.join(",")).join(" ")}
            className={`d-edge ${e.dashed ? "dashed" : "flow"}`}
            markerEnd={`url(#${marker})`}
            fill="none"
          />
          {e.label && (
            <text x={e.label.x} y={e.label.y} textAnchor={e.label.anchor ?? "middle"} className="d-edge-label">
              {e.label.text}
            </text>
          )}
        </g>
      ))}
      {d.nodes.map((n, i) => (
        <g key={`n${i}`} className={`d-node tone-${n.tone} ${n.note ? "is-note" : ""}`}>
          <rect x={n.x} y={n.y} width={n.w} height={n.h} rx={n.note ? 8 : 12} />
          <NodeText n={n} />
        </g>
      ))}
    </svg>
  );
}
