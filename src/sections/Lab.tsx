import { useState } from "react";
import { Check, Copy, Search } from "lucide-react";
import { incidents, type Incident } from "../data/incidents";
import Modal from "../components/Modal";
import Reveal from "../components/Reveal";
import SectionHeading from "../components/SectionHeading";

function CopyButton({ text }: { text: string }) {
  const [done, setDone] = useState(false);
  return (
    <button
      className="copy-btn"
      aria-label="Copy command"
      onClick={async () => {
        try {
          await navigator.clipboard.writeText(text);
          setDone(true);
          window.setTimeout(() => setDone(false), 1400);
        } catch {
          /* clipboard unavailable: ignore */
        }
      }}
    >
      {done ? <Check size={14} /> : <Copy size={14} />}
    </button>
  );
}

function Detail({ i }: { i: Incident }) {
  return (
    <div className="incident">
      <p className="lab-note">Hands-on learning lab scenario, based on practice and documentation. Replace values in &lt;angle brackets&gt; with your own.</p>
      <h4>Problem</h4>
      <p>{i.problem}</p>
      <h4>Symptoms</h4>
      <ul className="bullets">{i.symptoms.map((s) => <li key={s}>{s}</li>)}</ul>
      <h4>Investigation</h4>
      <ol className="steps">{i.investigation.map((s) => <li key={s}>{s}</li>)}</ol>
      <h4>Diagnostic commands</h4>
      <div className="cmds">
        {i.commands.map((c) => (
          <div key={c.cmd} className="cmd">
            <div className="cmd-line">
              <code>{c.cmd}</code>
              <CopyButton text={c.cmd} />
            </div>
            <p>{c.note}</p>
          </div>
        ))}
      </div>
      <h4>Root cause</h4>
      <p>{i.rootCause}</p>
      <h4>Resolution</h4>
      <ol className="steps">{i.resolution.map((s) => <li key={s}>{s}</li>)}</ol>
      <h4>Prevention</h4>
      <ul className="bullets">{i.prevention.map((s) => <li key={s}>{s}</li>)}</ul>
    </div>
  );
}

const areas = ["All", ...Array.from(new Set(incidents.map((i) => i.area)))];

export default function Lab() {
  const [open, setOpen] = useState<Incident | null>(null);
  const [area, setArea] = useState("All");
  const [q, setQ] = useState("");
  const term = q.trim().toLowerCase();
  const shown = incidents.filter(
    (i) => (area === "All" || i.area === area) && (!term || `${i.title} ${i.summary}`.toLowerCase().includes(term)),
  );

  return (
    <section id="lab" className="section alt" aria-labelledby="lab-title">
      <div className="container">
        <SectionHeading
          id="lab-title"
          eyebrow="DevOps lab"
          title="Beyond Deployment. Understanding Failure."
          intro="A troubleshooting knowledge base built as hands-on learning labs, not claimed production incidents. Each scenario walks from symptoms to root cause, fix and prevention."
        />
        <div className="lab-tools">
          <div className="chips" role="group" aria-label="Filter scenarios by area">
            {areas.map((a) => (
              <button key={a} className={`chip ${area === a ? "on" : ""}`} aria-pressed={area === a} onClick={() => setArea(a)}>
                {a}
              </button>
            ))}
          </div>
          <label className="search">
            <Search size={15} aria-hidden="true" />
            <span className="sr-only">Search scenarios</span>
            <input type="search" placeholder="Search scenarios" value={q} onChange={(e) => setQ(e.target.value)} />
          </label>
        </div>
        <div className="lab-grid">
          {shown.map((i, idx) => (
            <Reveal key={i.id} delay={(idx % 3) * 60}>
              <button className="card lab-card" onClick={() => setOpen(i)} aria-haspopup="dialog">
                <span className="lab-num">{String(incidents.indexOf(i) + 1).padStart(2, "0")}</span>
                <span className="lab-area">{i.area}</span>
                <h3>{i.title}</h3>
                <p>{i.summary}</p>
                <span className="lab-open">Open scenario →</span>
              </button>
            </Reveal>
          ))}
          {shown.length === 0 && <p className="muted">No scenarios match.</p>}
        </div>
      </div>
      {open && (
        <Modal title={open.title} onClose={() => setOpen(null)}>
          <Detail i={open} />
        </Modal>
      )}
    </section>
  );
}
