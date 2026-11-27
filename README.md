# Carlos A. Soler — Portfolio

A responsive React + Vite personal portfolio configured for GitHub Pages.

## Portfolio content

The site condenses three supplied resumes into one broad professional profile rather than presenting separate job-targeted versions. It includes:
- Profile combining Forestry Engineering, GIS, computer science, data analytics, and financial-services interests.
- Professional experience at MTA, Ecologic Group, LaGuardia Community College, and NYC Department of Small Business Services.
- Education, FINRA SIE, Bloomberg Market Concepts, and CFI programs marked in progress.
- Technical, analytics, geospatial, financial, and project-coordination skills.
- Project showcase cards for FlorAI, Financial Market Analytics, and Banking & Credit Analytics.
- Contact form that opens the visitor's email application addressed to `carlossolerg319@gmail.com`.
- GitHub and LinkedIn profile links.

## Resume accuracy notes

Content was consolidated from the three supplied resumes. Where the resumes differ, this site uses the most complete compatible description:
- MTA internship: August 2025–September 2026 (two resumes show this end date; one earlier resume version says Present).
- Ecologic Group: October 2019–June 2023.
- Student Success Mentor: January 2025–September 2025.
- Tech Talent Pipeline Intern: May 2025–July 2025.
- FMVA and FPWMP are explicitly shown as **in progress**, not completed.
- FINRA SIE is shown as passed in November 2026; Bloomberg Market Concepts is shown as 2026.
- Master's program is shown as in progress.

Please review these details before public launch, especially any changes after the dates on the uploaded resume versions.

## Run locally

Install Node.js LTS from https://nodejs.org/ and open this folder in Visual Studio Code.

```bash
npm install
npm run dev
```

Open the local address Vite prints (usually `http://localhost:5173`).

To check the production build:

```bash
npm run build
npm run preview
```

## GitHub Pages deployment

The Vite configuration uses `base: '/portfolio/'`, matching `https://github.com/carlos1soler/portfolio`.

If this folder is a fresh clone/download and Git has not been connected yet:

```bash
git init
git add .
git commit -m "Add resume-based portfolio and video folders"
git branch -M main
git remote add origin https://github.com/carlos1soler/portfolio.git
git push -u origin main
```

If the repository already has the starter project connected, use:

```bash
git add .
git commit -m "Add consolidated resume and project video structure"
git push
```

In GitHub, open **Settings → Pages → Build and deployment → Source** and select **GitHub Actions**. The workflow at `.github/workflows/deploy.yml` installs dependencies with `npm install`, builds, and deploys the site after pushes to `main`.

## Adding project videos

See `public/videos/README.md`. Use the exact folders and filenames documented there. Recommended export is MP4 (H.264 video, AAC audio), 1080p, 16:9. Large videos are better hosted on YouTube or another video host and embedded, rather than stored directly in GitHub.

## Adding Streamlit applications

When an app is publicly deployed, we can add its URL to its project detail page. An iframe embed requires a publicly accessible Streamlit app that permits embedding. Never commit API keys, passwords, tokens, or private data to this public repository.

## Contact and social profiles

- Email: carlossolerg319@gmail.com
- GitHub: https://github.com/carlos1soler
- LinkedIn: https://www.linkedin.com/in/carlos-soler-2424842a3/
