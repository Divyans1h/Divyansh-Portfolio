import { useState } from "react";
import { BookOpen, ExternalLink, Maximize2 } from "lucide-react";
import { projects, projectFilters, type Project } from "../data/projects";
import { diagramById } from "../data/diagrams";
import DiagramSvg from "../components/DiagramSvg";
import Modal from "../components/Modal";
import Reveal from "../components/Reveal";
import SectionHeading from "../components/SectionHeading";
import { GithubIcon } from "../components/BrandIcons";

type Zoom = { title: string; kind: "img"; src: string; alt: string } | { title: string; kind: "svg"; diagram: string };

function ProjectCard({ p, onZoom }: { p: Project; onZoom: (z: Zoom) => void }) {
  const diagram = p.diagram ? diagramById[p.diagram] : undefined;
  return (
    <Reveal as="article" className={`card project ${p.flagship ? "flagship" : ""}`}>
      <div className="project-visual">
        <button
          className="visual-btn"
          aria-label={`Enlarge architecture of ${p.title}`}
          onClick={() =>
            p.image
              ? onZoom({ title: p.title, kind: "img", src: p.image.src, alt: p.image.alt })
              : p.diagram && onZoom({ title: p.title, kind: "svg", diagram: p.diagram })
          }
        >
          {p.image ? <img src={p.image.src} alt={p.image.alt} loading="lazy" decoding="async" /> : diagram && <DiagramSvg d={diagram} animate={false} />}
          <span className="zoom-hint">
            <Maximize2 size={14} /> View larger
          </span>
        </button>
      </div>
      <div className="project-body">
        <div className="project-head">
          <div className="project-top">
            <span className="project-num">PROJECT {p.number}</span>
            {p.flagship && <span className="flag">Flagship</span>}
          </div>
          <h3>{p.title}</h3>
          <p className="muted">{p.summary}</p>
        </div>

        <div className="project-cols">
          <div className="project-col">
            <dl className="pdl">
              <div>
                <dt>Problem</dt>
                <dd>{p.problem}</dd>
              </div>
              <div>
                <dt>Implementation</dt>
                <dd>{p.implementation}</dd>
              </div>
            </dl>
          </div>
          <div className="project-col">
            <h4 className="mini-h">Key engineering contributions</h4>
            <ul className="bullets">
              {p.contributions.map((c) => (
                <li key={c}>{c}</li>
              ))}
            </ul>
          </div>
        </div>

        <ul className="tag-list" aria-label="Technology stack">
          {p.stack.map((t) => (
            <li key={t} className="tag">
              {t}
            </li>
          ))}
        </ul>

        <div className="project-actions">
          {p.repo && (
            <a className="btn btn-sm btn-primary" href={p.repo} target="_blank" rel="noopener noreferrer">
              <GithubIcon size={15} /> GitHub repository
            </a>
          )}
          {p.docs && (
            <a className="btn btn-sm btn-ghost" href={p.docs} target="_blank" rel="noopener noreferrer">
              <BookOpen size={15} /> Documentation
            </a>
          )}
          {p.demo && (
            <a className="btn btn-sm btn-ghost" href={p.demo} target="_blank" rel="noopener noreferrer">
              <ExternalLink size={15} /> Live demo
            </a>
          )}
          {p.note && <span className="note">{p.note}</span>}
        </div>
      </div>
    </Reveal>
  );
}

export default function Projects() {
  const [filter, setFilter] = useState("All");
  const [zoom, setZoom] = useState<Zoom | null>(null);
  const shown = filter === "All" ? projects : projects.filter((p) => p.tags.includes(filter));

  return (
    <section id="projects" className="section" aria-labelledby="projects-title">
      <div className="container">
        <SectionHeading
          id="projects-title"
          eyebrow="Featured projects"
          title="Infrastructure and pipelines I've built"
          intro="Each project is a hands-on build with its own repository or architecture. Click an architecture preview to enlarge it."
        />
        <div className="chips" role="group" aria-label="Filter projects">
          {projectFilters.map((f) => (
            <button key={f} className={`chip ${filter === f ? "on" : ""}`} aria-pressed={filter === f} onClick={() => setFilter(f)}>
              {f}
            </button>
          ))}
        </div>
        <div className="project-list">
          {shown.length === 0 && <p className="muted">No projects match this filter.</p>}
          {shown.map((p) => (
            <ProjectCard key={p.id} p={p} onZoom={setZoom} />
          ))}
        </div>
      </div>
      {zoom && (
        <Modal title={zoom.title} onClose={() => setZoom(null)} wide>
          {zoom.kind === "img" ? <img className="zoom-img" src={zoom.src} alt={zoom.alt} /> : <DiagramSvg d={diagramById[zoom.diagram]} />}
        </Modal>
      )}
    </section>
  );
}
