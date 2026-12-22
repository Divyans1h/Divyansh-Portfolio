import { useState } from "react";
import { skillCategories } from "../data/skills";
import Icon from "../components/Icon";
import SectionHeading from "../components/SectionHeading";

export default function Skills() {
  const [filter, setFilter] = useState("all");
  const shown = filter === "all" ? skillCategories : skillCategories.filter((c) => c.id === filter);

  return (
    <section id="skills" className="section alt" aria-labelledby="skills-title">
      <div className="container">
        <SectionHeading
          id="skills-title"
          eyebrow="Technical skills"
          title="The toolbox, by what it's used for"
          intro="Grouped by purpose rather than scored with percentages. Every tool here is something I have used in a hands-on project."
        />
        <div className="chips" role="group" aria-label="Filter skills by category">
          <button className={`chip ${filter === "all" ? "on" : ""}`} aria-pressed={filter === "all"} onClick={() => setFilter("all")}>
            All
          </button>
          {skillCategories.map((c) => (
            <button key={c.id} className={`chip ${filter === c.id ? "on" : ""}`} aria-pressed={filter === c.id} onClick={() => setFilter(c.id)}>
              {c.label}
            </button>
          ))}
        </div>
        <div className="skill-grid">
          {shown.map((c) => (
            <article key={c.id} className="card skill-card">
              <div className="skill-head">
                <span className="pillar-icon">
                  <Icon name={c.icon} />
                </span>
                <h3>{c.label}</h3>
              </div>
              <p>{c.blurb}</p>
              <ul className="tag-list">
                {c.items.map((t) => (
                  <li key={t} className="tag">
                    {t}
                  </li>
                ))}
              </ul>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
