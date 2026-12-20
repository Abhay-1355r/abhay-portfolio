import test from "node:test";
import assert from "node:assert/strict";
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
import {
  sectionConfig,
  profile,
  educationRecord,
  skillCategories,
  projects,
  verifiedAchievements,
  experiences,
  certifications,
  codingProfiles,
  galleryMoments,
  isValidHttpUrl,
} from "../src/data/portfolioData.js";

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");

test("profile contains verified identity and valid social URLs", () => {
  assert.equal(profile.name, "Abhay Pratap Singh");
  assert.equal(profile.institution, "IIIT Allahabad");
  assert.ok(isValidHttpUrl(profile.github));
  assert.ok(isValidHttpUrl(profile.linkedin));
  assert.match(profile.email, /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/);
  assert.match(profile.collegeEmail, /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/);
});

test("coding profiles all have valid http(s) URLs", () => {
  assert.ok(codingProfiles.length >= 3);
  for (const item of codingProfiles) {
    assert.ok(isValidHttpUrl(item.url), `Invalid URL for ${item.platform}: ${item.url}`);
    assert.ok(item.handle && item.handle.length > 0);
  }
});

test("projects have required case study fields and valid links", () => {
  assert.ok(projects.length >= 1);
  for (const project of projects) {
    assert.ok(project.title);
    assert.ok(project.problem);
    assert.ok(project.solution);
    assert.ok(project.architecture);
    assert.ok(project.challenges);
    assert.ok(project.contribution);
    assert.ok(Array.isArray(project.features) && project.features.length > 0);
    assert.ok(Array.isArray(project.technologies) && project.technologies.length > 0);
    assert.ok(isValidHttpUrl(project.repoUrl));
    assert.ok(isValidHttpUrl(project.liveUrl));
  }
});

test("experiences and certifications contain no placeholder strings", () => {
  assert.ok(sectionConfig && typeof sectionConfig.showGithubRepos === "boolean");
  assert.ok(profile.githubUsername && profile.githubUsername.length > 0);
  assert.ok(Array.isArray(experiences));
  assert.ok(Array.isArray(certifications));
  const serialized = JSON.stringify({ experiences, certifications }).toLowerCase();
  assert.ok(!serialized.includes("placeholder"));
  assert.ok(!serialized.includes("open slot"));
});

test("all referenced public images exist on disk", () => {
  for (const moment of galleryMoments) {
    const filePath = path.join(ROOT, "public", moment.src);
    assert.ok(fs.existsSync(filePath), `Missing public image: ${moment.src}`);
  }
  assert.ok(fs.existsSync(path.join(ROOT, "public", "og-image.png")));
  assert.ok(fs.existsSync(path.join(ROOT, "public", "images/portfolio/hero-portrait.jpg")));
  assert.ok(fs.existsSync(path.join(ROOT, "public", "images/portfolio/about-portrait.jpg")));
  assert.ok(fs.existsSync(path.join(ROOT, "public", "images/portfolio/desk.jpg")));
  assert.ok(fs.existsSync(path.join(ROOT, "public", "robots.txt")));
  assert.ok(fs.existsSync(path.join(ROOT, "public", "sitemap.xml")));
});

test("education and skills data are consistent", () => {
  assert.equal(educationRecord.cgpa, "8.12");
  assert.equal(educationRecord.jeePercentile, "99.71");
  assert.equal(educationRecord.jeeAir, "4,634");
  assert.ok(verifiedAchievements.length >= 3);
  const languages = skillCategories.find((c) => c.id === "languages");
  assert.deepEqual(
    languages.skills.map((s) => s.name),
    ["C", "C++", "Java", "Python"]
  );
});
