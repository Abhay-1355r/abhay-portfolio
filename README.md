# Abhay Pratap Singh — Developer Portfolio

A responsive, recruiter-ready React + Vite developer portfolio for Abhay Pratap Singh, a B.Tech Information Technology student at IIIT Allahabad (2025–2029). Preserves a dark grid notebook aesthetic with warm yellow accents, dual dark/light themes, Framer Motion (`LazyMotion`) animations, scrapbook personal photography, interactive project case studies, an ATS-friendly printable resume, and a validated contact form.

## Run locally

```bash
npm install
npm run dev
```

Open the local URL printed by Vite (default: `http://localhost:5173`).

## Production build

```bash
npm run build
npm run preview
```

## Editing verified details & placeholders

All profile data, links, skills, projects, and editable placeholders live in one file:

- `src/data/portfolioData.js`
  - **Email**: Set `profile.email` to your verified email address.
  - **Direct Resume PDF**: Place your PDF at `public/resume.pdf` and set `profile.resumePdfUrl` to `"/resume.pdf"` (until then, the built-in ATS-friendly print-to-PDF layout is used).
  - **Contact Form Delivery**: Optionally set `profile.contactFormEndpoint` (e.g., Formspree URL) for live submissions. Until set, the form validates input and offers a copy-to-clipboard message fallback.
  - **Coding Profiles**: Fill in verified `handle` and `url` entries in `codingProfiles` (LeetCode, Codeforces, CodeChef).
  - **Project Links**: Update `repoUrl`, `liveUrl`, and `contribution` for each project once ready to share.
  - **Experience & Hackathons**: Replace entries in `experiencePlaceholders` only with verified roles, hackathons, or achievements.

## Assets

- Optimized images served in production live in `public/images/portfolio/`.
- Social preview card: `public/og-image.png` (`1200×630`).
- Original high-resolution photos and unrendered gallery files were archived in `assets-backup/` so they are not copied into `dist/`.

## Deploy

- **Vercel / Netlify**: Connect the repository, set build command `npm run build` and output directory `dist`.
- Once live, add your site URL to your GitHub profile and LinkedIn Featured section.
