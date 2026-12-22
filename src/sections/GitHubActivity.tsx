import { useEffect, useState } from "react";
import { ExternalLink, GitFork, Star } from "lucide-react";
import { profile } from "../data/profile";
import { GithubIcon } from "../components/BrandIcons";
import Reveal from "../components/Reveal";
import SectionHeading from "../components/SectionHeading";

type Repo = {
  id: number;
  name: string;
  html_url: string;
  description: string | null;
  language: string | null;
  stargazers_count: number;
  forks_count: number;
  pushed_at: string;
  fork: boolean;
  topics?: string[];
};

type State = { status: "loading" } | { status: "ok"; repos: Repo[] } | { status: "error" };

// Shown only if the public API is unreachable. Repos are real; no statistics are shown for them.
const fallback = [
  { name: "kubernetes-DIVYANSH-ecommerce-microservices-app", desc: "Cloud Cart on Amazon EKS with Terraform, GitHub Actions and Argo CD." },
  { name: "3-tier-Author-book", desc: "Three-tier React, Node.js and MariaDB application on AWS with Dynatrace." },
  { name: "aws-project-opt-authentication", desc: "OTP email authentication app on AWS with SES, RDS, ALB and Nginx." },
];

export default function GitHubActivity() {
  const [state, setState] = useState<State>({ status: "loading" });

  useEffect(() => {
    const ctrl = new AbortController();
    fetch(`https://api.github.com/users/${profile.githubUser}/repos?per_page=30&sort=pushed`, {
      signal: ctrl.signal,
      headers: { Accept: "application/vnd.github+json" },
    })
      .then((r) => {
        if (!r.ok) throw new Error(String(r.status));
        return r.json() as Promise<Repo[]>;
      })
      .then((repos) => setState({ status: "ok", repos: repos.filter((r) => !r.fork).slice(0, 9) }))
      .catch((e) => {
        if ((e as Error).name !== "AbortError") setState({ status: "error" });
      });
    return () => ctrl.abort();
  }, []);

  return (
    <section id="github" className="section" aria-labelledby="github-title">
      <div className="container">
        <SectionHeading
          id="github-title"
          eyebrow="GitHub"
          title="Public repositories"
          intro="Pulled live from the GitHub API. Nothing here is hard-coded or estimated."
        />
        {state.status === "loading" && <p className="muted" role="status">Loading repositories…</p>}
        {state.status === "error" && (
          <>
            <p className="muted" role="status">
              Live data from GitHub is unavailable right now. Here are my main repositories; see the profile for everything else.
            </p>
            <div className="repo-grid">
              {fallback.map((r) => (
                <a key={r.name} className="card repo" href={`${profile.github}/${r.name}`} target="_blank" rel="noopener noreferrer">
                  <h3>{r.name}</h3>
                  <p>{r.desc}</p>
                </a>
              ))}
            </div>
          </>
        )}
        {state.status === "ok" && (
          <div className="repo-grid">
            {state.repos.length === 0 && <p className="muted">No public repositories found.</p>}
            {state.repos.map((r, i) => (
              <Reveal key={r.id} delay={(i % 3) * 60}>
                <a className="card repo" href={r.html_url} target="_blank" rel="noopener noreferrer">
                  <h3>{r.name}</h3>
                  <p>{r.description ?? "No description provided."}</p>
                  {r.topics && r.topics.length > 0 && (
                    <ul className="tag-list">
                      {r.topics.slice(0, 4).map((t) => (
                        <li key={t} className="tag">{t}</li>
                      ))}
                    </ul>
                  )}
                  <div className="repo-meta">
                    {r.language && <span className="lang">{r.language}</span>}
                    <span><Star size={13} aria-hidden="true" /> {r.stargazers_count}<span className="sr-only"> stars</span></span>
                    <span><GitFork size={13} aria-hidden="true" /> {r.forks_count}<span className="sr-only"> forks</span></span>
                    <span className="date">Updated {new Date(r.pushed_at).toLocaleDateString(undefined, { month: "short", year: "numeric" })}</span>
                  </div>
                </a>
              </Reveal>
            ))}
          </div>
        )}
        <p className="gh-link">
          <a className="btn btn-ghost" href={profile.github} target="_blank" rel="noopener noreferrer">
            <GithubIcon size={16} /> View full profile and contribution activity <ExternalLink size={14} />
          </a>
        </p>
      </div>
    </section>
  );
}
