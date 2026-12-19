import React, { useEffect, useState } from "react";
import { m } from "framer-motion";
import { Download, Printer, Info } from "lucide-react";

const TAP_SPRING = { type: "spring", duration: 0.22, bounce: 0 };
import {
  profile,
  educationRecord,
  skillCategories,
  projects,
  verifiedAchievements,
  codingProfiles,
} from "../data/portfolioData";

export default function ResumeSection() {
  const [hasPdf, setHasPdf] = useState(false);

  useEffect(() => {
    if (!profile.resumePdfUrl) return undefined;
    let cancelled = false;

    fetch(profile.resumePdfUrl, { method: "HEAD" })
      .then((res) => {
        const type = res.headers.get("content-type") || "";
        if (!cancelled && res.ok && type.toLowerCase().includes("application/pdf")) {
          setHasPdf(true);
        }
      })
      .catch(() => {
        if (!cancelled) setHasPdf(false);
      });

    return () => {
      cancelled = true;
    };
  }, []);

  const handlePrintResume = () => {
    window.print();
  };

  return (
    <section className="content-section resume-section" id="resume">
      <div className="section-title">
        <p className="section-eyebrow">RESUME / CV</p>
        <h2>ATS-friendly one-page summary.</h2>
        <p className="section-description">
          Compiled strictly from verified academic details, skills, and active projects. Print or
          save as PDF directly from your browser.
        </p>
      </div>

      <div className="resume-toolbar">
        {hasPdf && (
          <m.a
            className="paper-button paper-button-primary"
            href={profile.resumePdfUrl}
            download="Abhay-Pratap-Singh-Resume.pdf"
            whileTap={{ scale: 0.96 }}
            transition={TAP_SPRING}
          >
            <Download size={16} /> Download Resume PDF
          </m.a>
        )}
        <m.button
          type="button"
          className={`paper-button ${hasPdf ? "paper-button-outline" : "paper-button-primary"}`}
          onClick={handlePrintResume}
          whileTap={{ scale: 0.96 }}
          transition={TAP_SPRING}
        >
          <Printer size={16} /> {hasPdf ? "Print / Save as PDF" : "Download / Print Resume"}
        </m.button>
        <span className="resume-toolbar-note">
          <Info size={14} aria-hidden="true" />
          {hasPdf
            ? "Verified PDF ready for direct download, or print this ATS view."
            : "Print-to-PDF layout active (drop a static PDF at public/resume.pdf anytime to enable direct file download)."}
        </span>
      </div>

      <article className="resume-sheet" aria-label="ATS-friendly resume preview">
        <header className="resume-header">
          <div>
            <h3>{profile.name}</h3>
            <p className="resume-subtitle">
              {profile.degree} · {profile.institution} ({profile.duration})
            </p>
          </div>
          <div className="resume-contact-lines">
            <span>
              {profile.location} · <a href={`tel:${profile.phone.replace(/\s+/g, "")}`}>{profile.phone}</a>
            </span>
            <span>
              <a href={`mailto:${profile.email}`}>{profile.email}</a>
              {" · "}
              <a href={`mailto:${profile.collegeEmail}`}>{profile.collegeEmail}</a>
            </span>
            <span>
              <a href={profile.github} target="_blank" rel="noreferrer">
                github.com/Abhay-1355r
              </a>
              {" · "}
              <a href={profile.linkedin} target="_blank" rel="noreferrer">
                linkedin.com/in/abhay-pratap-singh-265a31244
              </a>
            </span>
          </div>
        </header>

        <div className="resume-block">
          <h4>Summary</h4>
          <p>
            B.Tech Information Technology student at IIIT Allahabad (expected graduation 2029) with
            strong foundational interest in software engineering, problem solving, data structures,
            and full-stack web development.
          </p>
        </div>

        <div className="resume-block">
          <h4>Education</h4>
          <div className="resume-row">
            <div>
              <strong>{educationRecord.institution}</strong>
              <p>
                {educationRecord.program} · CGPA: {educationRecord.cgpa} ({educationRecord.cgpaNote})
              </p>
            </div>
            <span className="resume-date">{educationRecord.period}</span>
          </div>
          <ul className="resume-bullets compact">
            <li>
              <strong>JEE Main:</strong> {educationRecord.jeePercentile} percentile (
              {educationRecord.jeePercentileBand}) · AIR {educationRecord.jeeAir}
            </li>
            <li>
              <strong>Class 12:</strong> 81% · <strong>Class 10:</strong> 89.80%
            </li>
            <li>
              <strong>Relevant Coursework:</strong> Data Structures & Algorithms, OOP, Operating
              Systems, Software Engineering
            </li>
          </ul>
        </div>

        <div className="resume-block">
          <h4>Technical Skills</h4>
          <div className="resume-skills-list">
            {skillCategories.map((group) => (
              <p key={group.id}>
                <strong>{group.category}:</strong>{" "}
                {group.skills
                  .map((s) =>
                    s.level === "Learning" || s.level === "In progress"
                      ? `${s.name} (${s.level.toLowerCase()})`
                      : s.name
                  )
                  .join(", ")}
              </p>
            ))}
          </div>
        </div>

        <div className="resume-block">
          <h4>Projects</h4>
          {projects.map((proj) => (
            <div className="resume-project-item" key={proj.id}>
              <div className="resume-row">
                <strong>
                  {proj.title}{" "}
                  <span className="resume-status-inline">({proj.status})</span>
                </strong>
                <span className="resume-date">{proj.technologies.slice(0, 4).join(", ")}</span>
              </div>
              <ul className="resume-bullets compact">
                <li>{proj.solution}</li>
                <li>
                  <em>Stack:</em> {proj.technologies.join(", ")}
                </li>
              </ul>
            </div>
          ))}
        </div>

        <div className="resume-block">
          <h4>Achievements &amp; Problem Solving Profiles</h4>
          <ul className="resume-bullets compact">
            <li>
              <strong>{verifiedAchievements[0].title}:</strong> {verifiedAchievements[0].description}
            </li>
            <li>
              <strong>Coding Profiles:</strong>{" "}
              {codingProfiles
                .filter((p) => p.url)
                .map((p, idx) => (
                  <React.Fragment key={p.platform}>
                    {idx > 0 && " · "}
                    <a href={p.url} target="_blank" rel="noreferrer">
                      {p.platform} ({p.handle})
                    </a>
                  </React.Fragment>
                ))}
            </li>
          </ul>
        </div>
      </article>
    </section>
  );
}
