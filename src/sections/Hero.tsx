import { ArrowRight, Download } from "lucide-react";
import { profile, titles } from "../data/profile";
import Typing from "../components/Typing";
import HeroDiagram from "../components/HeroDiagram";
import { GithubIcon, LinkedinIcon } from "../components/BrandIcons";

export default function Hero() {
  return (
    <section id="home" className="hero" aria-labelledby="hero-title">
      <div className="container hero-grid">
        <div className="hero-copy">
          <p className="badge">
            <i className="pulse" /> OPEN TO ENTRY-LEVEL OPPORTUNITIES
          </p>
          <h1 id="hero-title">
            Building Reliable Cloud Infrastructure. <span className="grad">Automating the Future.</span>
          </h1>
          <p className="hero-name">
            I'm {profile.name}. <Typing words={titles} />
          </p>
          <p className="lead">
            I'm an aspiring DevOps and AWS Cloud Engineer focused on infrastructure automation, CI/CD pipelines, container
            orchestration, and reliable cloud deployments. I enjoy solving technical problems and turning infrastructure
            challenges into automated solutions.
          </p>
          <div className="hero-actions">
            <a href="#projects" className="btn btn-primary">
              Explore My Work <ArrowRight size={17} />
            </a>
            <a href={profile.resume} download className="btn btn-ghost">
              <Download size={17} /> Download Resume
            </a>
            <a href={profile.github} target="_blank" rel="noopener noreferrer" className="btn btn-ghost">
              <GithubIcon size={17} /> GitHub Profile
            </a>
            <a href={profile.linkedin} target="_blank" rel="noopener noreferrer" className="btn btn-ghost">
              <LinkedinIcon size={17} /> LinkedIn Profile
            </a>
          </div>
        </div>
        <div className="hero-visual">
          <HeroDiagram />
        </div>
      </div>
    </section>
  );
}
