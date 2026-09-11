# Manujana Ranketh - Developer Portfolio

A personal developer portfolio website built with **Next.js (App Router)**, **Tailwind CSS**, and **TypeScript**, specifically designed to showcase full-stack projects, architecture expertise, and technical skills.

## 🚀 Live Demo & Projects Featured
- **Flagship Project:** [TaxEase LK](https://taxeaselk.vercel.app/) — Sri Lanka Tax Compliance & Auditor Platform
- **GitHub Profile:** [@mrmanujana-spec](https://github.com/mrmanujana-spec)
- **LinkedIn:** [Manujana Ranketh](https://www.linkedin.com/in/manujana-ranketh-8b25913a0/)
- **Contact:** mrmanujana@gmail.com

---

## 🛠️ How to Make Future Updates Easily

All project descriptions, skill tags, links, and personal information are decoupled into a single configuration file:
👉 **[`data/portfolioData.ts`](./data/portfolioData.ts)**

### 1. Adding a New Project
Simply open `data/portfolioData.ts` and add a new item to `otherProjects`:
```ts
{
  id: "your-new-project",
  title: "Project Title",
  tagline: "Short 1-line impact statement",
  description: "Detailed description of what you built and problem solved.",
  featured: false,
  category: "Full-Stack", // or "Frontend" | "Backend" | "Mobile"
  tags: ["Next.js", "FastAPI", "PostgreSQL"],
  liveUrl: "https://your-demo-url.com", // or omit if no live link
  githubUrl: "https://github.com/mrmanujana-spec/your-repo",
  highlights: [
    "Key architectural achievement 1",
    "Key architectural achievement 2"
  ]
}
```
The new project card will automatically render in the **Projects** section with its category badge, links, and tags!

### 2. Updating Skills or Experience
In `data/portfolioData.ts`:
- Update `skillCategories` to add or modify technical tools.
- Update `journey` to record new internships, certifications, or roles.

---

## 💻 Local Development

1. **Install dependencies:**
   ```bash
   npm install
   ```

2. **Run the local development server:**
   ```bash
   npm run dev
   ```

3. **Open in browser:**
   Open [http://localhost:3000](http://localhost:3000) to view your portfolio.

4. **Build for production:**
   ```bash
   npm run build
   ```

---

## 🌐 Deployment to Vercel

1. Push this repository to GitHub:
   ```bash
   git init
   git add .
   git commit -m "Initial portfolio release"
   git branch -M main
   git remote add origin https://github.com/mrmanujana-spec/portfolio.git
   git push -u origin main
   ```
2. Import the repository in [Vercel Dashboard](https://vercel.com) and click **Deploy**.
