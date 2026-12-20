import React, { useEffect, useState } from "react";
import { m } from "framer-motion";
import { ArrowUpRight, GitFork, Github, Star } from "lucide-react";
import { profile, sectionConfig } from "../data/portfolioData";

const TAP_SPRING = { type: "spring", duration: 0.22, bounce: 0 };

export default function GithubRepos() {
  const [repos, setRepos] = useState([]);
  const [status, setStatus] = useState("idle");

  useEffect(() => {
    if (!sectionConfig.showGithubRepos || !profile.githubUsername) return undefined;

    const controller = new AbortController();
    setStatus("loading");

    fetch(
      `https://api.github.com/users/${encodeURIComponent(profile.githubUsername)}/repos?sort=updated&per_page=8&type=owner`,
      { signal: controller.signal }
    )
      .then((res) => {
        if (!res.ok) throw new Error(`HTTP ${res.status}`);
        return res.json();
      })
      .then((data) => {
        if (!Array.isArray(data)) {
          setRepos([]);
          setStatus("error");
          return;
        }
        const excluded = new Set(
          (sectionConfig.excludedGithubRepos || ["abhay-portfolio"]).map((name) =>
            name.toLowerCase()
          )
        );
        const filtered = data
          .filter((repo) => {
            const name = (repo.name || "").toLowerCase();
            return !repo.fork && !excluded.has(name);
          })
          .slice(0, 4);
        setRepos(filtered);
        setStatus("ready");
      })
      .catch((err) => {
        if (err.name !== "AbortError") {
          setStatus("error");
        }
      });

    return () => controller.abort();
  }, []);

  if (!sectionConfig.showGithubRepos) return null;

  return (
    <div className="github-repos-block">
      <div className="github-repos-header">
        <div>
          <h3>Public GitHub repositories</h3>
          <p>Recent open-source repositories synced directly from GitHub.</p>
        </div>
        <m.a
          className="paper-button paper-button-outline"
          href={`${profile.github}?tab=repositories`}
          target="_blank"
          rel="noreferrer"
          whileTap={{ scale: 0.96 }}
          transition={TAP_SPRING}
        >
          <Github size={15} /> View all on GitHub <ArrowUpRight size={14} />
        </m.a>
      </div>

      {status === "loading" && (
        <div className="github-repos-grid" aria-busy="true" aria-label="Loading repositories">
          {[0, 1].map((idx) => (
            <div className="github-repo-card paper-card github-repo-skeleton" key={idx}>
              <div className="skeleton-line skeleton-title" />
              <div className="skeleton-line skeleton-desc" />
            </div>
          ))}
        </div>
      )}

      {status === "ready" && repos.length > 0 && (
        <div className="github-repos-grid">
          {repos.map((repo) => (
            <m.a
              key={repo.id}
              href={repo.html_url}
              target="_blank"
              rel="noreferrer"
              className="github-repo-card paper-card"
              whileHover={{ y: -2 }}
              whileTap={{ scale: 0.98 }}
              transition={TAP_SPRING}
            >
              <div className="github-repo-top">
                <strong>{repo.name}</strong>
                <ArrowUpRight size={16} aria-hidden="true" />
              </div>
              <p>{repo.description || "Public repository on GitHub."}</p>
              <div className="github-repo-meta">
                {repo.language && <span>{repo.language}</span>}
                <span>
                  <Star size={12} aria-hidden="true" /> {repo.stargazers_count}
                </span>
                <span>
                  <GitFork size={12} aria-hidden="true" /> {repo.forks_count}
                </span>
              </div>
            </m.a>
          ))}
        </div>
      )}
    </div>
  );
}
