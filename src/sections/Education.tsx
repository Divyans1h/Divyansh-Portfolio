import { GraduationCap, FlaskConical } from "lucide-react";
import { education } from "../data/profile";
import Reveal from "../components/Reveal";
import SectionHeading from "../components/SectionHeading";

export default function Education() {
  return (
    <section id="education" className="section alt" aria-labelledby="education-title">
      <div className="container">
        <SectionHeading id="education-title" eyebrow="Education & career" title="Learning path" />
        <div className="edu-grid">
          {education.map((e) => (
            <Reveal key={e.degree} as="article" className="card edu">
              <span className="pillar-icon"><GraduationCap size={22} aria-hidden="true" /></span>
              <h3>{e.degree}</h3>
              <p className="muted">{e.school}</p>
              <p className="edu-meta"><span className={`status ${e.status === "Pursuing" ? "live" : ""}`}>{e.status}</span> {e.period}</p>
            </Reveal>
          ))}
          <Reveal as="article" className="card edu">
            <span className="pillar-icon"><FlaskConical size={22} aria-hidden="true" /></span>
            <h3>Hands-on project &amp; lab experience</h3>
            <p className="muted">
              My experience is project and laboratory based: building, deploying and troubleshooting AWS and Kubernetes environments
              in my own accounts and repositories.
            </p>
          </Reveal>
        </div>
        <Reveal className="statement">
          <p>Seeking an entry-level opportunity in DevOps, AWS Cloud, Cloud Operations, or Infrastructure Engineering.</p>
        </Reveal>
      </div>
    </section>
  );
}
