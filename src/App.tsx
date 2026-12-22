import { useCallback, useEffect, useState } from "react";
import { ArrowUp } from "lucide-react";
import Nav from "./components/Nav";
import Hero from "./sections/Hero";
import About from "./sections/About";
import Skills from "./sections/Skills";
import Projects from "./sections/Projects";
import Lab from "./sections/Lab";
import Gallery from "./sections/Gallery";
import Workflow from "./sections/Workflow";
import GitHubActivity from "./sections/GitHubActivity";
import Education from "./sections/Education";
import Contact from "./sections/Contact";
import { profile } from "./data/profile";

type Theme = "dark" | "light";

export default function App() {
  const [theme, setTheme] = useState<Theme>(() =>
    document.documentElement.getAttribute("data-theme") === "light" ? "light" : "dark",
  );
  const [showTop, setShowTop] = useState(false);

  useEffect(() => {
    document.documentElement.setAttribute("data-theme", theme);
    const meta = document.querySelector('meta[name="theme-color"]');
    meta?.setAttribute("content", theme === "dark" ? "#080d18" : "#f6f8fc");
  }, [theme]);

  useEffect(() => {
    const on = () => setShowTop(window.scrollY > 700);
    window.addEventListener("scroll", on, { passive: true });
    return () => window.removeEventListener("scroll", on);
  }, []);

  const toggle = useCallback(() => {
    setTheme((t) => {
      const next: Theme = t === "dark" ? "light" : "dark";
      try {
        localStorage.setItem("dv-theme", next);
      } catch {
        /* storage unavailable */
      }
      return next;
    });
  }, []);

  return (
    <>
      <div className="loader" aria-hidden="true">
        <span>DV<i>.</i></span>
      </div>
      <a className="skip" href="#main">Skip to content</a>
      <Nav theme={theme} onToggleTheme={toggle} />
      <main id="main">
        <Hero />
        <About />
        <Skills />
        <Projects />
        <Lab />
        <Gallery />
        <Workflow />
        <GitHubActivity />
        <Education />
        <Contact />
      </main>
      <footer className="footer">
        <div className="container footer-inner">
          <p>© {new Date().getFullYear()} {profile.name}. Built with React and Vite, hosted on GitHub Pages.</p>
        </div>
      </footer>
      <button className={`to-top ${showTop ? "show" : ""}`} onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })} aria-label="Back to top" tabIndex={showTop ? 0 : -1}>
        <ArrowUp size={18} />
      </button>
    </>
  );
}
