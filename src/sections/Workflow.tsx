import { useEffect, useState } from "react";
import { workflowStages } from "../data/workflow";
import { usePrefersReducedMotion } from "../components/useMotion";
import SectionHeading from "../components/SectionHeading";

export default function Workflow() {
  const reduced = usePrefersReducedMotion();
  const [active, setActive] = useState(0);
  const [paused, setPaused] = useState(false);

  useEffect(() => {
    if (reduced || paused) return;
    const t = window.setInterval(() => setActive((a) => (a + 1) % workflowStages.length), 2200);
    return () => window.clearInterval(t);
  }, [reduced, paused]);

  const pct = (active / (workflowStages.length - 1)) * 100;

  return (
    <section id="workflow" className="section alt" aria-labelledby="workflow-title">
      <div className="container">
        <SectionHeading
          id="workflow-title"
          eyebrow="Engineering workflow"
          title="From commit to cluster"
          intro="The delivery flow I implemented in the Cloud Cart project. Select any stage to see what it does."
        />
        <div className="flow" onMouseEnter={() => setPaused(true)} onMouseLeave={() => setPaused(false)}>
          <div className="flow-rail" aria-hidden="true">
            <div className="flow-fill" style={{ ["--p" as string]: `${pct}%` }} />
          </div>
          <ol className="flow-list">
            {workflowStages.map((s, i) => (
              <li key={s.id} className={i === active ? "on" : i < active ? "done" : ""}>
                <button onClick={() => { setActive(i); setPaused(true); }} aria-current={i === active ? "step" : undefined}>
                  <span className="flow-n">{i + 1}</span>
                  <span className="flow-l">{s.label}</span>
                </button>
              </li>
            ))}
          </ol>
          <div className="flow-detail card" aria-live="polite">
            <p className="eyebrow">
              Stage {active + 1} of {workflowStages.length}
            </p>
            <h3>{workflowStages[active].label}</h3>
            <p>{workflowStages[active].purpose}</p>
          </div>
        </div>
      </div>
    </section>
  );
}
