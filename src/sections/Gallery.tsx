import { useState } from "react";
import { Image as ImageIcon, Maximize2 } from "lucide-react";
import { galleryDiagrams, type Diagram } from "../data/diagrams";
import DiagramSvg from "../components/DiagramSvg";
import Modal from "../components/Modal";
import Reveal from "../components/Reveal";
import SectionHeading from "../components/SectionHeading";

type View = { d: Diagram; mode: "svg" | "original" };

export default function Gallery() {
  const [view, setView] = useState<View | null>(null);
  return (
    <section id="gallery" className="section" aria-labelledby="gallery-title">
      <div className="container">
        <SectionHeading
          id="gallery-title"
          eyebrow="Architecture gallery"
          title="Infrastructure I've Built."
          intro="Redrawn from my own repositories, READMEs and Terraform files so every component matches what was actually deployed."
        />
        <div className="gallery-grid">
          {galleryDiagrams.map((d, i) => (
            <Reveal key={d.id} as="article" delay={(i % 2) * 80} className="card gallery-card">
              <button className="visual-btn" aria-label={`Enlarge ${d.title}`} onClick={() => setView({ d, mode: "svg" })}>
                <DiagramSvg d={d} animate={false} />
                <span className="zoom-hint">
                  <Maximize2 size={14} /> Full screen
                </span>
              </button>
              <h3>{d.title}</h3>
              <p className="muted">{d.explain}</p>
              {d.original && (
                <button className="btn btn-sm btn-ghost" onClick={() => setView({ d, mode: "original" })}>
                  <ImageIcon size={15} /> {d.original.label}
                </button>
              )}
            </Reveal>
          ))}
        </div>
      </div>
      {view && (
        <Modal title={view.d.title} onClose={() => setView(null)} wide>
          {view.mode === "original" && view.d.original ? (
            <img className="zoom-img" src={view.d.original.src} alt={view.d.original.alt} />
          ) : (
            <DiagramSvg d={view.d} />
          )}
        </Modal>
      )}
    </section>
  );
}
