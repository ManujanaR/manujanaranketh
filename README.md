# Manujana Ranketh — Developer Portfolio

A responsive developer portfolio showcasing my projects, technical skills, and software engineering journey through an interactive cyber-HUD interface.

[View Portfolio](https://manujanar.github.io/manujanaranketh/) · [GitHub](https://github.com/ManujanaR) · [LinkedIn](https://www.linkedin.com/in/manujana-ranketh-8b25913a0/) · [Email](mailto:mrmanujana@gmail.com)

## Highlights

- Interactive Three.js particle portrait
- Responsive layouts for mobile, tablet, and desktop
- Projects, skills, and experience driven by one data file
- Accessible contact form with direct email composition
- Reduced-motion support and optimized static assets
- Automatic deployment to GitHub Pages

## Tech Stack

- Next.js 16 and React 19
- TypeScript
- Tailwind CSS
- Three.js
- Lucide React
- GitHub Actions and GitHub Pages

## Getting Started

Requirements: Node.js 22 and npm.

```bash
git clone git@github.com:ManujanaR/manujanaranketh.git
cd manujanaranketh
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

## Available Commands

```bash
npm run dev      # Start the development server
npm run build    # Create the static production export in out/
npm run lint     # Run ESLint
npm test         # Run smoke tests
```

## Updating Portfolio Content

Portfolio text, links, projects, skills, and experience are stored in [`data/portfolioData.ts`](./data/portfolioData.ts).

Add another project to `otherProjects`:

```ts
{
  id: "project-id",
  title: "Project Name",
  tagline: "One-line project summary",
  description: "What the project does and why it matters.",
  featured: false,
  category: "Full-Stack",
  tags: ["Next.js", "FastAPI", "PostgreSQL"],
  liveUrl: "https://example.com",
  githubUrl: "https://github.com/ManujanaR/project",
  highlights: [
    "A meaningful technical achievement",
    "A measurable result or important feature",
  ],
}
```

Use `skillCategories` to update skills and `journey` to update experience.

## Deployment

The site is exported as static HTML, CSS, and JavaScript and deployed by [`.github/workflows/deploy.yml`](./.github/workflows/deploy.yml).

Every push to `main`:

1. Installs dependencies with `npm ci`.
2. Builds the static site into `out/`.
3. Uploads the output as a GitHub Pages artifact.
4. Deploys it to GitHub Pages.

GitHub Pages must be enabled under **Repository Settings → Pages → Source → GitHub Actions**.

## Project Structure

```text
app/                    Next.js layout, page, and global styles
components/             Portfolio sections and interactive UI
data/portfolioData.ts   Portfolio content and TypeScript models
public/                 Static assets
tests/                  Dependency-free smoke tests
.github/workflows/      GitHub Pages deployment
```

## Contact

Manujana Ranketh — Sri Lanka

- Email: [mrmanujana@gmail.com](mailto:mrmanujana@gmail.com)
- LinkedIn: [manujana-ranketh](https://www.linkedin.com/in/manujana-ranketh-8b25913a0/)
- GitHub: [@ManujanaR](https://github.com/ManujanaR)
