export interface Project {
  id: string;
  title: string;
  tagline: string;
  description: string;
  featured: boolean;
  category: "Full-Stack" | "Frontend" | "Backend" | "Mobile";
  tags: string[];
  liveUrl?: string;
  githubUrl?: string;
  highlights: string[];
  architecture?: {
    frontend: string;
    backend: string;
    database: string;
    storage: string;
  };
}

export interface SkillCategory {
  title: string;
  description: string;
  skills: {
    name: string;
    level?: string;
    highlight?: boolean;
  }[];
}

export interface ExperienceItem {
  period: string;
  role: string;
  organization: string;
  description: string;
  highlights: string[];
}

export interface PortfolioData {
  personal: {
    name: string;
    preferredName: string;
    headline: string;
    bio: string;
    location: string;
    email: string;
    github: string;
    linkedin: string;
    availability: string;
    stats: { label: string; value: string }[];
  };
  featuredProject: Project;
  otherProjects: Project[];
  skillCategories: SkillCategory[];
  journey: ExperienceItem[];
}

export const portfolioData: PortfolioData = {
  personal: {
    name: "Manujana Ranketh",
    preferredName: "Manujana",
    headline: "Junior Full-Stack Developer & Software Engineering Student (Beginner Level)",
    bio: "Passionate software engineering student and aspiring full-stack developer. Currently at a beginner level across my tech stack, actively learning by building hands-on projects—exploring FastAPI & Python backend services, Supabase & PostgreSQL databases, and modern Next.js & React user interfaces.",
    location: "Sri Lanka",
    email: "mrmanujana@gmail.com",
    github: "https://github.com/mrmanujana-spec",
    linkedin: "https://www.linkedin.com/in/manujana-ranketh-8b25913a0/",
    availability: "🌱 Beginner Level Developer • Open to Internships, Junior Roles & Learning Opportunities",
    stats: [
      { label: "Experience Level", value: "Beginner Level" },
      { label: "Core Backend Stack", value: "FastAPI & Python" },
      { label: "Core Frontend Stack", value: "Next.js & React" },
      { label: "Database Engine", value: "Supabase & Postgres" },
    ],
  },
  featuredProject: {
    id: "taxease-lk",
    title: "TaxEase LK",
    tagline: "Comprehensive Tax Compliance & Auditor Collaboration Platform for Sri Lanka",
    description:
      "A specialized full-stack platform bridging Sri Lankan businesses and certified tax auditors. Built with role-based workflows, automated income tax filings, realtime audit activities, client-auditor discussions, and secure document verification.",
    featured: true,
    category: "Full-Stack",
    tags: ["Next.js", "React", "TypeScript", "FastAPI", "Python", "Supabase", "PostgreSQL", "Google Drive API", "Vercel"],
    liveUrl: "https://taxeaselk.vercel.app",
    githubUrl: "https://github.com/mrmanujana-spec/Infoschol-TaxEaseLk-Backend-new-logic",
    highlights: [
      "Engineered dual specialized dashboards for Business Clients (/dashboard) and Certified Auditors (/auditor-dashboard).",
      "Architected relational PostgreSQL database schema with custom UUID integrity, role-based row security, and status tracking in Supabase.",
      "Implemented seamless document browse, check-off workflows, and cloud file management via Google Drive API.",
      "Integrated real-time discussion rooms, auditor rating & review scoring, and live activity feeds.",
      "Designed a rapid demonstration flow with instant autofill profiles for live evaluator mock reviews.",
    ],
    architecture: {
      frontend: "Next.js 14 App Router, TypeScript, Tailwind CSS, Vercel Hosting",
      backend: "FastAPI, Uvicorn, Python, RESTful API architecture",
      database: "Supabase PostgreSQL with strict foreign keys & UUID handling",
      storage: "Google Drive API for automated client document archival",
    },
  },
  otherProjects: [
    {
      id: "taxease-backend",
      title: "TaxEase LK API Service",
      tagline: "High-throughput asynchronous REST API for tax audits",
      description:
        "Modular backend architecture with clean separation of concerns across authentication, auditor invitations, discussions, notifications, and file syncing.",
      featured: false,
      category: "Backend",
      tags: ["FastAPI", "Python", "Supabase", "Pydantic", "Uvicorn"],
      githubUrl: "https://github.com/mrmanujana-spec/Infoschol-TaxEaseLk-Backend-new-logic",
      highlights: [
        "Structured modular routes for notifications, discussions, and company audit registries.",
        "Secure environment configuration and error-handling pipelines.",
        "Zero-leak CORS policies configured for production Next.js frontend clients.",
      ],
    },
    {
      id: "developer-portfolio",
      title: "Interactive Personal Portfolio",
      tagline: "Modern responsive portfolio built with Next.js & Tailwind CSS",
      description:
        "High-performance portfolio website built with clean modular architecture, customizable single-source data model, and fluid mobile-first layouts.",
      featured: false,
      category: "Frontend",
      tags: ["Next.js", "React", "Tailwind CSS", "TypeScript"],
      liveUrl: "#",
      githubUrl: "https://github.com/mrmanujana-spec",
      highlights: [
        "Configured with decoupled single data source for instant project updates.",
        "Glassmorphism styling, subtle glow accents, and responsive layout.",
        "One-click direct contact and social integration.",
      ],
    },
  ],
  skillCategories: [
    {
      title: "Frontend Engineering",
      description: "Developing responsive and modern interfaces at a beginner / foundational level",
      skills: [
        { name: "Next.js (App Router)", highlight: true, level: "Beginner" },
        { name: "React.js", highlight: true, level: "Beginner" },
        { name: "TypeScript", highlight: true, level: "Beginner" },
        { name: "Tailwind CSS", highlight: true, level: "Beginner" },
        { name: "JavaScript (ES6+)", level: "Beginner" },
        { name: "HTML5 / Modern CSS", level: "Beginner" },
        { name: "Responsive UI/UX", level: "Beginner" },
      ],
    },
    {
      title: "Backend & Systems",
      description: "Exploring backend architecture, REST APIs, and server logic at a beginner level",
      skills: [
        { name: "FastAPI", highlight: true, level: "Beginner" },
        { name: "Python", highlight: true, level: "Beginner" },
        { name: "RESTful APIs", highlight: true, level: "Beginner" },
        { name: "Uvicorn", level: "Beginner" },
        { name: "Authentication & Role RBAC", level: "Beginner" },
        { name: "Microservice Logic", level: "Beginner" },
      ],
    },
    {
      title: "Database & Cloud Infrastructure",
      description: "Learning relational data modeling, cloud setups, and secure deployments",
      skills: [
        { name: "Supabase", highlight: true, level: "Beginner" },
        { name: "PostgreSQL", highlight: true, level: "Beginner" },
        { name: "Google Drive API", level: "Beginner" },
        { name: "Vercel Deployment", highlight: true, level: "Beginner" },
        { name: "Environment & Secret Mgmt", level: "Beginner" },
      ],
    },
    {
      title: "Developer Tools & Practices",
      description: "Foundational workflows for source control, API testing, and documentation",
      skills: [
        { name: "Git & GitHub", highlight: true, level: "Beginner" },
        { name: "VS Code", level: "Beginner" },
        { name: "Postman API Testing", level: "Beginner" },
        { name: "Agile & Team Reviews", highlight: true, level: "Beginner" },
        { name: "Technical Documentation", level: "Beginner" },
      ],
    },
  ],
  journey: [
    {
      period: "2025 - Present",
      role: "Lead Full-Stack Developer",
      organization: "Infoschol Initiative - TaxEase LK",
      description:
        "Spearheaded the complete end-to-end development of the TaxEase LK tax auditing platform. Directed system architecture, database modeling in Supabase, and full integration with Next.js frontend dashboards.",
      highlights: [
        "Created an end-to-end collaborative platform bridging auditors and corporate clients.",
        "Prepared architecture breakdowns, mock evaluation demos, and technical reviews.",
        "Collaborated with student team members and provided architectural guidance.",
      ],
    },
    {
      period: "2024 - 2025",
      role: "Software Engineering Student & Explorer",
      organization: "Academic & Personal Projects",
      description:
        "Deepened mastery in full-stack web technologies, modern Python backend development, REST API design principles, and modern frontend ecosystems.",
      highlights: [
        "Built various modular utility scripts and web prototypes.",
        "Mastered database normalization, schema design, and asynchronous Python programming.",
      ],
    },
  ],
};
