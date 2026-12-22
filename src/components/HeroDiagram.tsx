import { Terminal, Workflow, Container, Cloud, Activity } from "lucide-react";
import { GithubIcon } from "./BrandIcons";
import { usePrefersReducedMotion } from "./useMotion";

const NW = 150;
const NH = 76;
const nodes = [
  { x: 20, y: 36, label: "Developer", sub: "commit", icon: <Terminal size={22} /> },
  { x: 205, y: 36, label: "GitHub", sub: "source", icon: <GithubIcon size={22} /> },
  { x: 390, y: 36, label: "CI/CD", sub: "pipeline", icon: <Workflow size={22} /> },
  { x: 390, y: 196, label: "Docker", sub: "image", icon: <Container size={22} /> },
  { x: 205, y: 196, label: "AWS EKS", sub: "deploy", icon: <Cloud size={22} /> },
  { x: 20, y: 196, label: "Monitoring", sub: "observe", icon: <Activity size={22} /> },
];

const edges = ["M170 74 H205", "M355 74 H390", "M465 112 V196", "M390 234 H355", "M205 234 H170"];

export default function HeroDiagram() {
  const reduced = usePrefersReducedMotion();
  return (
    <div className="hero-panel glass" aria-hidden="false">
      <div className="panel-bar">
        <span className="dot r" />
        <span className="dot y" />
        <span className="dot g" />
        <span className="panel-title">delivery-pipeline</span>
        <span className="panel-live">
          <i /> flowing
        </span>
      </div>
      <svg viewBox="0 0 560 280" role="img" aria-label="Animated diagram of a DevOps flow: Developer, GitHub, CI/CD pipeline, Docker, AWS EKS, Monitoring." className="hero-svg">
        <defs>
          <linearGradient id="hg" x1="0" x2="1">
            <stop offset="0" stopColor="#3B82F6" />
            <stop offset="1" stopColor="#22D3EE" />
          </linearGradient>
          <filter id="glow" x="-50%" y="-50%" width="200%" height="200%">
            <feGaussianBlur stdDeviation="4" result="b" />
            <feMerge>
              <feMergeNode in="b" />
              <feMergeNode in="SourceGraphic" />
            </feMerge>
          </filter>
        </defs>
        {edges.map((d, i) => (
          <path key={i} d={d} className="hero-edge" />
        ))}
        {nodes.map((n, i) => (
          <g key={n.label} className="hero-node" style={{ animationDelay: `${i * 0.9}s` }}>
            <rect x={n.x} y={n.y} width={NW} height={NH} rx={14} />
            <g transform={`translate(${n.x + 16} ${n.y + 16})`} className="hero-icon">
              {n.icon}
            </g>
            <text x={n.x + 16} y={n.y + 60} className="hn-label">
              {n.label}
            </text>
            <text x={n.x + NW - 14} y={n.y + 32} textAnchor="end" className="hn-sub">
              {n.sub}
            </text>
            <circle cx={n.x + NW - 16} cy={n.y + 56} r={4} className="hn-dot" style={{ animationDelay: `${i * 0.9}s` }} />
          </g>
        ))}
        {!reduced && (
          <circle r="5" fill="url(#hg)" filter="url(#glow)">
            <animateMotion dur="9s" repeatCount="indefinite" path="M95 74 H465 V234 H95" />
          </circle>
        )}
      </svg>
    </div>
  );
}
