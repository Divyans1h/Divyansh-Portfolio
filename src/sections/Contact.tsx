import { Download, Mail } from "lucide-react";
import { opportunities, profile } from "../data/profile";
import { GithubIcon, LinkedinIcon } from "../components/BrandIcons";
import Reveal from "../components/Reveal";

export default function Contact() {
  return (
    <section id="contact" className="section" aria-labelledby="contact-title">
      <div className="container">
        <Reveal className="contact glass">
          <p className="eyebrow">Contact</p>
          <h2 id="contact-title">Have an Opportunity? Let's Connect.</h2>
          <p className="section-intro center">
            I'm actively looking for opportunities to contribute, learn, and grow as a Cloud and DevOps Engineer.
          </p>
          <ul className="tag-list center" aria-label="Roles I am interested in">
            {opportunities.map((o) => (
              <li key={o} className="tag tag-lg">{o}</li>
            ))}
          </ul>
          <div className="hero-actions center">
            <a className="btn btn-primary" href={profile.linkedin} target="_blank" rel="noopener noreferrer">
              <LinkedinIcon size={17} /> Connect on LinkedIn
            </a>
            <a className="btn btn-ghost" href={profile.github} target="_blank" rel="noopener noreferrer">
              <GithubIcon size={17} /> View GitHub
            </a>
            <a className="btn btn-ghost" href={profile.resume} download>
              <Download size={17} /> Download Resume
            </a>
            {profile.email && (
              <a className="btn btn-ghost" href={`mailto:${profile.email}`}>
                <Mail size={17} /> Email me
              </a>
            )}
          </div>
        </Reveal>
      </div>
    </section>
  );
}
