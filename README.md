# Student Portfolio

A clean, minimalist, open-source developer portfolio starter template built for engineering, computer science, and university students.

Designed with an editorial dark-first aesthetic, full light-mode support, accessible semantics, and a **single centralized configuration file** (`src/data/portfolio.ts`) so any student can personalize and deploy their portfolio in minutes without editing React components.

---

## Table of Contents

1. [Project Overview](#project-overview)
2. [Screenshots](#screenshots)
3. [Features](#features)
4. [Technology Stack](#technology-stack)
5. [Prerequisites & Installation](#prerequisites--installation)
6. [Development Commands](#development-commands)
7. [Customization Guide](#customization-guide)
8. [How to Add Projects](#how-to-add-projects)
9. [How to Change Images & Resume](#how-to-change-images--resume)
10. [How to Change Themes & Accent Colors](#how-to-change-themes--accent-colors)
11. [How to Fork & Push to GitHub](#how-to-fork--push-to-github)
12. [How to Deploy (Vercel & GitHub Pages)](#how-to-deploy-vercel--github-pages)
13. [Contributing](#contributing)
14. [License](#license)

---

## Project Overview

`student-portfolio` solves a common problem for students applying for internships, hackathons, and entry-level roles: building a clean, fast, modern personal website without getting bogged down in boilerplate or generic templates.

All personal content, education, skills, projects, achievements, experience, certifications, contact links, and theme defaults live inside **`src/data/portfolio.ts`**. Optional fields and unconfigured sections render graceful empty states rather than fabricated data.

---

## Screenshots

> **Note for template users:** Add screenshots of your customized dark and light themes inside `public/images/` and link them below before pushing your own showcase.

| Dark Mode (Default) | Light Mode |
| --- | --- |
| `public/images/preview-dark.png` *(add your capture)* | `public/images/preview-light.png` *(add your capture)* |

---

## Features

- **Centralized Configuration (`src/data/portfolio.ts`)**: Edit one strongly typed TypeScript file to update every section.
- **Dark & Light Themes**: Near-black obsidian dark theme by default with a warm off-white light theme, persistent via `localStorage` (`student-portfolio-theme`), and zero flash of unstyled content.
- **Customizable Accent Color**: Change a single hex color in `appearance.accentColor`.
- **Sticky Responsive Navigation**: Active section indicator, smooth scrolling, mobile drawer menu, theme switcher, and resume download button.
- **Interactive Project Filtering**: Filter projects by `All`, `Web Development`, `AI / ML`, `App Development`, `Engineering`, and `Other`.
- **Honest Empty States**: Missing academic fields, empty skill groups, achievements, certifications, or unconfigured resumes degrade gracefully without fabricated data or broken links.
- **Copy-to-Clipboard Contact**: One-click email copy + optional real form endpoint support (no fake contact forms).
- **Accessible & Motion-Safe**: Semantic landmarks, keyboard focus states, skip-to-content link, image error fallbacks, and `prefers-reduced-motion` support.

---

## Technology Stack

| Layer | Technology |
| --- | --- |
| UI Library | React 18 |
| Language | TypeScript 5 |
| Build Tool | Vite |
| Styling | Tailwind CSS 3 |
| Animations | Framer Motion |
| Icons | Lucide React |
| Testing | Vitest + React Testing Library |

---

## Prerequisites & Installation

Ensure **Node.js 18+** and **npm 9+** are installed.

### 1. Clone the Repository

```bash
git clone https://github.com/<your-username>/student-portfolio.git
cd student-portfolio
```

### 2. Configure Optional Environment Variables

```bash
# macOS / Linux
cp .env.example .env

# Windows PowerShell
Copy-Item .env.example .env
```

Available variables in `.env`:

- `VITE_SITE_URL` — Canonical URL of your deployed site (e.g., `https://your-name.vercel.app`)
- `VITE_CONTACT_FORM_ENDPOINT` — Optional Formspree/Web3Forms URL if you enable a contact form

### 3. Install Dependencies & Start the Dev Server

```bash
npm install
npm run dev
```

Open **`http://localhost:5173`** in your browser.

### One-Command Windows Launcher

From the project root in PowerShell, you can also run:

```powershell
.\start-portfolio.ps1
```

This automatically creates `.env` from `.env.example` (if missing), installs `node_modules` (if missing), and starts the Vite dev server on `http://localhost:5173`.

---

## Development Commands

| Command | Description |
| --- | --- |
| `npm run dev` | Start Vite development server at `http://localhost:5173` |
| `npm run build` | Type-check (`tsc -b`) and create production bundle in `dist/` |
| `npm run preview` | Preview the production `dist/` build locally |
| `npm test` | Run Vitest unit & component tests once |
| `npm run test:watch` | Run Vitest in watch mode |
| `npm run typecheck` | Run TypeScript compiler checks without emitting files |
| `npm run lint` | Run ESLint across the codebase |

---

## Customization Guide

You only need to edit **`src/data/portfolio.ts`** and place your images/PDF in **`public/`** to customize the entire site.

### 1. Replace Your Name & Title
Update `personal.fullName`, `personal.brandMark`, `personal.title`, and `personal.location`:
```ts
personal: {
  fullName: 'Your Full Name',
  brandMark: 'yourname.',
  title: 'Computer Science Student & Software Developer',
  location: 'City, Country',
  profileImage: '/images/profile.jpg',
  profileImageAlt: 'Portrait of Your Full Name',
}
```

### 2. Add Your Profile Image
1. Save your photo in `public/images/profile.jpg` (or `.png` / `.webp`).
2. Set `personal.profileImage: '/images/profile.jpg'` in `src/data/portfolio.ts`.

### 3. Update Your Biography
Edit `about.heading`, `about.bioParagraphs`, and `about.interests`:
```ts
about: {
  heading: 'Building reliable software with curiosity.',
  bioParagraphs: [
    'First paragraph introducing yourself...',
    'Second paragraph about what you are learning or building...',
  ],
  interests: ['Full-Stack Web', 'Distributed Systems', 'Open Source'],
}
```

### 4. Add Your College Details
Fill in `education` (any empty field is hidden automatically in production):
```ts
education: {
  degree: 'B.Tech in Computer Science & Engineering',
  department: 'Department of Computer Science',
  college: 'Your University Name',
  graduationYear: '2027',
  cgpa: '8.9 / 10', // Optional — leave "" to hide
}
```

### 5. Add Skills
Update the `skills` array. You can add skills, remove skills, rename categories, or reorder them:
```ts
skills: [
  {
    id: 'languages',
    category: 'Programming Languages',
    items: ['TypeScript', 'Python', 'Java', 'SQL'],
  },
  // Add, rename, or remove categories freely
]
```

### 6. Add Projects
See [How to Add Projects](#how-to-add-projects) below.

### 7. Add Project Screenshots
1. Place screenshots inside `public/images/projects/` (for example, `public/images/projects/app-demo.png`).
2. Reference them as `image: '/images/projects/app-demo.png'` inside each project object.

### 8. Add GitHub Links
Set `githubUrl` on each project in `projects[]`, and add your profile URL in `socialLinks[]`:
```ts
{
  platform: 'github',
  label: 'GitHub',
  url: 'https://github.com/your-username',
  handle: '@your-username',
}
```

### 9. Add Achievements & Experience
Populate `achievements` (hackathons, competitions, workshops, leadership, volunteering) and `experience` (internships, research, teaching assistantships):
```ts
achievements: [
  {
    id: 'ach-1',
    title: 'Finalist — University Hackathon',
    organization: 'Engineering Society',
    description: 'Built a real-time study collaboration app in 24 hours.',
    date: 'Nov 2025',
    category: 'Hackathon',
    externalUrl: 'https://example.com',
  },
],
```

### 10. Add Certificates
Populate `certifications`:
```ts
certifications: [
  {
    id: 'cert-1',
    title: 'Cloud Developer Foundations',
    issuer: 'Issuing Organization',
    date: 'Jan 2026',
    image: '/images/certs/cloud.png',
    credentialUrl: 'https://example.com/verify/id',
  },
],
```

### 11. Add Social Media Links & Email
Update `socialLinks` and `contact.email` in `src/data/portfolio.ts`:
```ts
contact: {
  heading: "Let's build something meaningful together.",
  closingStatement: 'Open to internships and collaborative software projects.',
  email: 'you@example.com',
  ctaLabel: 'Send an Email',
  formEndpoint: '',
}
```

### 12. Upload Your Resume
1. Place your PDF inside `public/resume.pdf`.
2. Update `resume` in `src/data/portfolio.ts`:
```ts
resume: {
  fileUrl: '/resume.pdf',
  fileName: 'Your_Name_Resume.pdf',
}
```

### 13. Change Accent Colors
Update `appearance.accentColor` with any valid hex color:
```ts
appearance: {
  defaultTheme: 'dark',
  accentColor: '#10B981', // Try '#3B82F6', '#6366F1', or '#0EA5E9'
  showGridBackdrop: true,
}
```

### 14. Switch Themes
- **Default Theme**: Set `appearance.defaultTheme` to `'dark'` or `'light'`.
- **Visitor Toggle**: Visitors can switch anytime using the Sun/Moon button in the navigation bar; their choice is saved to `localStorage`.

---

## How to Add Projects

Add an object to the `projects` array in `src/data/portfolio.ts` (and remove the template placeholder entries once yours are ready):

```ts
{
  id: 'unique-project-id',
  title: 'Project Name',
  description: 'Clear summary of the problem solved, architecture, and outcome.',
  image: '/images/projects/my-project.png',
  techStack: ['React', 'TypeScript', 'Node.js', 'PostgreSQL'],
  githubUrl: 'https://github.com/your-username/project-repo',
  liveUrl: 'https://your-project-demo.vercel.app',
  category: 'Web Development', // 'Web Development' | 'AI / ML' | 'App Development' | 'Engineering' | 'Other'
  status: 'Completed',         // 'Completed' | 'In Progress' | 'Archived'
  featured: true,
}
```

If a category has zero projects (or `projects` is `[]`), a clean empty state with setup instructions is shown automatically.

---

## How to Change Images & Resume

All static files live inside `public/`:

```text
public/
├── favicon.svg
├── resume.pdf                        <-- Add your resume PDF here
└── images/
    ├── profile-placeholder.svg       <-- Replace or add profile.jpg
    ├── project-placeholder.svg       <-- Replace or add projects/*.png
    └── certs/                        <-- Optional certificate screenshots
```

Any file in `public/` is served at the root `/` path (for example, `public/images/profile.jpg` becomes `'/images/profile.jpg'`).

---

## How to Change Themes & Accent Colors

- Theme CSS custom properties are defined in `src/index.css` under `html.dark` and `html.light`.
- The active accent color (`appearance.accentColor`) is dynamically applied by `src/context/ThemeContext.tsx`.
- Update `seo.title` and `seo.description` in `src/data/portfolio.ts` to customize browser tab titles and Open Graph tags.

---

## How to Fork & Push to GitHub

### Option A: Fork on GitHub (Recommended for Template Users)

1. Click **Fork** at the top right of the original GitHub repository.
2. Clone your fork locally:
   ```bash
   git clone https://github.com/<your-username>/student-portfolio.git
   cd student-portfolio
   ```
3. Customize `src/data/portfolio.ts` and add your assets to `public/`.
4. Verify tests and production build pass:
   ```bash
   npm install
   npm test
   npm run build
   ```
5. Commit and push to your repository:
   ```bash
   git add .
   git commit -m "chore: customize portfolio with personal details and projects"
   git push origin main
   ```

### Option B: Push as a Brand-New Repository

If you downloaded or initialized the project locally:

```bash
git init
git add .
git commit -m "feat: initial student portfolio setup"
git branch -M main
git remote add origin https://github.com/<your-username>/student-portfolio.git
git push -u origin main
```

---

## How to Deploy (Vercel & GitHub Pages)

### Deploy with Vercel (Recommended)

1. Push your customized repository to GitHub.
2. Sign in at [vercel.com](https://vercel.com) and click **Add New Project**.
3. Import your `student-portfolio` repository.
4. Confirm the build settings (auto-detected by Vite):
   - **Framework Preset:** Vite
   - **Build Command:** `npm run build`
   - **Output Directory:** `dist`
5. Click **Deploy**. Every future `git push` to `main` redeploys automatically.

### Optional: Deploy with GitHub Pages

1. If deploying to `https://<username>.github.io/<repo-name>/`, set `base: '/<repo-name>/'` in `vite.config.ts` and update asset paths in `src/data/portfolio.ts` if needed (or deploy to `https://<username>.github.io/` at root).
2. Run `npm run build` and publish the `dist/` directory using GitHub Actions (`actions/deploy-pages`).

---

## Contributing

Contributions are welcome! Please read [CONTRIBUTING.md](CONTRIBUTING.md) before opening a pull request. Make sure not to include personal details in template PRs.

---

## License

This project is open source and available under the [MIT License](LICENSE).
