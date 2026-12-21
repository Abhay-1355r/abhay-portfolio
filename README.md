# Abhay Pratap Singh — Developer Portfolio

A responsive, recruiter-ready React + Vite developer portfolio for Abhay Pratap Singh, a B.Tech Information Technology student at IIIT Allahabad (2025–2029). Preserves a dark grid notebook aesthetic with warm yellow accents, dual dark/light themes, Framer Motion fluid interactions, scrapbook personal photography with a swipeable Lightbox, interactive project case studies, an ATS-friendly printable resume, and a validated contact form.

**Live Production URL (Vercel):** https://abhay-portfolio-two-indol.vercel.app/

## Run locally

```bash
npm ci
npm run dev
```

Open the local URL printed by Vite (default: `http://localhost:5173`).

## Test & Production Build

```bash
npm test
npm run build
npm run preview
```

## Environment Variables

Copy `.env.example` to `.env` if you want direct contact-form delivery:

- `VITE_CONTACT_FORM_ENDPOINT` *(optional)* — Formspree, Web3Forms, or custom POST endpoint URL. When unset, the contact form validates input client-side and provides pre-filled `mailto:` and copy-to-clipboard fallbacks without claiming backend delivery.

## Adding Resume PDF, Projects & Experiences

- **Static Resume PDF**: Place your PDF at `public/resume.pdf`. `ResumeSection` automatically detects it at runtime and enables the direct **Download Resume PDF** button alongside the print-to-PDF layout.
- **Projects, Coding Profiles & Experiences**: Update `src/data/portfolioData.js`:
  - `projects`: Add verified projects with `problem`, `solution`, `architecture`, `challenges`, `features`, `contribution`, `technologies`, `screenshots`, `repoUrl`, and `liveUrl`.
  - `experiences`: Add verified internships, hackathons, or campus roles (`{ id, type, role, organization, period, summary }`).

## Deployment

- **Vercel (Primary)**: Connected to `Abhay-1355r/abhay-portfolio` (`main` branch). Every push to `main` automatically runs `npm run build` (`dist/`) and updates https://abhay-portfolio-two-indol.vercel.app/.
- **GitHub Pages (Optional)**: Build with `npx vite build --base=/abhay-portfolio/` and push `dist/` to `gh-pages`.

## License

[MIT](LICENSE)

