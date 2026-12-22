import { pillars } from "../data/profile";
import Icon, { type IconName } from "../components/Icon";
import Reveal from "../components/Reveal";
import SectionHeading from "../components/SectionHeading";

export default function About() {
  return (
    <section id="about" className="section" aria-labelledby="about-title">
      <div className="container">
        <SectionHeading id="about-title" eyebrow="About" title="Engineering Mindset. Practical Execution." />
        <div className="pillars">
          {pillars.map((p, i) => (
            <Reveal key={p.title} delay={i * 70} className="card pillar">
              <span className="pillar-icon">
                <Icon name={p.icon as IconName} />
              </span>
              <h3>{p.title}</h3>
              <p>{p.text}</p>
            </Reveal>
          ))}
        </div>
        <Reveal className="statement">
          <p>
            Currently pursuing opportunities where I can apply my practical cloud and DevOps knowledge, learn from
            experienced engineers, and contribute to real infrastructure operations.
          </p>
        </Reveal>
      </div>
    </section>
  );
}
