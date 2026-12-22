import { useEffect, useState } from "react";
import { Download, Menu, Moon, Sun, X } from "lucide-react";
import { profile } from "../data/profile";

const links = [
  { id: "home", label: "Home", covers: ["home"] },
  { id: "about", label: "About", covers: ["about"] },
  { id: "skills", label: "Skills", covers: ["skills"] },
  { id: "projects", label: "Projects", covers: ["projects"] },
  { id: "lab", label: "DevOps Lab", covers: ["lab", "gallery", "workflow"] },
  { id: "contact", label: "Contact", covers: ["github", "education", "contact"] },
];
const allIds = links.flatMap((l) => l.covers);

type Props = { theme: "dark" | "light"; onToggleTheme: () => void };

export default function Nav({ theme, onToggleTheme }: Props) {
  const [active, setActive] = useState("home");
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 12);
      const line = window.innerHeight * 0.35;
      let current = "home";
      for (const id of allIds) {
        const el = document.getElementById(id);
        if (el && el.getBoundingClientRect().top <= line) current = id;
      }
      const hit = links.find((l) => l.covers.includes(current));
      setActive(hit ? hit.id : "home");
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, [open]);

  return (
    <header className={`nav ${scrolled ? "scrolled" : ""}`}>
      <div className="container nav-inner">
        <a href="#home" className="brand" aria-label="Divyansh Verma, back to top">
          DV<span>.</span>
        </a>
        <nav id="primary-nav" aria-label="Primary" className={`nav-links ${open ? "open" : ""}`}>
          {links.map((l) => (
            <a
              key={l.id}
              href={`#${l.id}`}
              className={active === l.id ? "active" : ""}
              aria-current={active === l.id ? "true" : undefined}
              onClick={() => setOpen(false)}
            >
              {l.label}
            </a>
          ))}
          <a href={profile.resume} download className="btn btn-sm btn-ghost nav-resume" onClick={() => setOpen(false)}>
            <Download size={15} /> Resume
          </a>
        </nav>
        <div className="nav-actions">
          <button
            className="icon-btn"
            onClick={onToggleTheme}
            aria-label={theme === "dark" ? "Switch to light theme" : "Switch to dark theme"}
          >
            {theme === "dark" ? <Sun size={18} /> : <Moon size={18} />}
          </button>
          <button
            className="icon-btn menu-btn"
            aria-label={open ? "Close menu" : "Open menu"}
            aria-expanded={open}
            aria-controls="primary-nav"
            onClick={() => setOpen((o) => !o)}
          >
            {open ? <X size={20} /> : <Menu size={20} />}
          </button>
        </div>
      </div>
    </header>
  );
}
