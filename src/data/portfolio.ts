import type { PortfolioConfig } from '../types/portfolio';

/**
 * ============================================================================
 * CENTRALIZED STUDENT PORTFOLIO CONFIGURATION
 * ============================================================================
 * Edit ONLY this file (`src/data/portfolio.ts`) and add your assets inside
 * `public/` (such as `public/resume.pdf` and `public/images/...`) to customize
 * your entire portfolio. No React knowledge is required!
 *
 * Guidelines:
 * - Replace placeholder text in brackets (e.g., "[Your Name]") with your own.
 * - Leave optional fields empty (`""` or `[]`) if you do not want to show them
 *   yet — the UI automatically handles missing/empty fields gracefully.
 * ============================================================================
 */
export const portfolioConfig: PortfolioConfig = {
  /**
   * 1. SEO & BROWSER METADATA
   * Updates the browser tab title and Open Graph / meta description.
   */
  seo: {
    title: '[Your Name] — Student Developer Portfolio',
    description:
      'Personal developer portfolio showcasing software projects, technical skills, academic background, and certifications.',
  },

  /**
   * 2. PERSONAL IDENTITY
   * Core details used in the Navbar, Hero, About, and Footer.
   */
  personal: {
    fullName: '[Your Name]',
    brandMark: 'portfolio.',
    title: 'Computer Science Student & Aspiring Software Engineer',
    location: '', // Example: 'City, Country'
    profileImage: '/images/profile-placeholder.svg',
    profileImageAlt: 'Student profile photograph placeholder',
  },

  /**
   * 3. HERO SECTION
   * First impression above the fold.
   */
  hero: {
    greeting: "Hello, I'm",
    headline: 'Building ideas into meaningful digital experiences.',
    intro:
      'An aspiring developer passionate about technology, creativity, and solving real-world problems through clean, thoughtful software.',
    availabilityBadge: 'Open to internships & collaborative builds',
    primaryCtaLabel: 'View My Work',
    secondaryCtaLabel: 'Download Resume',
  },

  /**
   * 4. ABOUT ME
   * Tell visitors who you are, what you study, and what excites you.
   * Leave `bioParagraphs` or `interests` empty if you want to fill them in later.
   */
  about: {
    heading: 'A bit about my background and curiosity.',
    bioParagraphs: [
      'Replace this paragraph in src/data/portfolio.ts with your own story — how you got interested in software development, the problems you enjoy working on, and what you are currently learning.',
      'You can add as many paragraphs as you like, highlight domains you care about, or keep it short and focused.',
    ],
    interests: [
      // Example: 'Full-Stack Engineering', 'Machine Learning', 'Open Source', 'Systems Design'
    ],
  },

  /**
   * 5. EDUCATION
   * All fields are optional. Empty fields are automatically hidden in production,
   * and a customization reminder appears in development mode (`npm run dev`).
   */
  education: {
    degree: '', // Example: 'B.Tech in Computer Science & Engineering'
    department: '', // Example: 'School of Engineering & Technology'
    college: '', // Example: 'Your University Name'
    graduationYear: '', // Example: '2027'
    cgpa: '', // Example: '8.8 / 10' (optional)
  },

  /**
   * 6. SKILLS
   * Add, remove, rename, or reorder categories and skill items freely.
   * Intentionally avoids arbitrary proficiency percentages.
   */
  skills: [
    {
      id: 'languages',
      category: 'Programming Languages',
      items: [
        // Example: 'TypeScript', 'Python', 'Java', 'C++', 'SQL'
      ],
    },
    {
      id: 'web',
      category: 'Web Development',
      items: [
        // Example: 'HTML5', 'CSS3', 'Tailwind CSS', 'REST APIs'
      ],
    },
    {
      id: 'frameworks',
      category: 'Frameworks & Libraries',
      items: [
        // Example: 'React', 'Next.js', 'Node.js', 'Express', 'FastAPI'
      ],
    },
    {
      id: 'databases',
      category: 'Databases',
      items: [
        // Example: 'PostgreSQL', 'MongoDB', 'Redis', 'SQLite'
      ],
    },
    {
      id: 'tools',
      category: 'Developer Tools',
      items: [
        // Example: 'Git', 'GitHub', 'Docker', 'Linux', 'VS Code'
      ],
    },
    {
      id: 'ai',
      category: 'Artificial Intelligence',
      items: [
        // Example: 'PyTorch', 'scikit-learn', 'Pandas', 'LangChain'
      ],
    },
    {
      id: 'other',
      category: 'Other Technologies',
      items: [
        // Example: 'Figma', 'Firebase', 'Vercel', 'CI/CD'
      ],
    },
  ],

  /**
   * 7. PROJECTS
   * Replace these clearly marked template sample entries with your own projects,
   * or empty the array (`projects: []`) to see the built-in empty state.
   *
   * Supported categories for filtering:
   * 'Web Development' | 'AI / ML' | 'App Development' | 'Engineering' | 'Other'
   */
  projects: [
    {
      id: 'sample-web-project',
      title: 'Sample Project 01 — Web Application',
      description:
        'Template placeholder entry. Replace this title, summary, screenshot, technology tags, and repository links in src/data/portfolio.ts with your own web project.',
      image: '/images/project-placeholder.svg',
      techStack: ['React', 'TypeScript', 'Tailwind CSS'],
      githubUrl: '',
      liveUrl: '',
      category: 'Web Development',
      status: 'Template',
      featured: true,
      isTemplatePlaceholder: true,
    },
    {
      id: 'sample-ai-project',
      title: 'Sample Project 02 — AI / ML Experiment',
      description:
        'Template placeholder entry. Document a machine learning model, dataset pipeline, or data science notebook you built, along with measurable outcomes.',
      image: '/images/project-placeholder.svg',
      techStack: ['Python', 'scikit-learn', 'FastAPI'],
      githubUrl: '',
      liveUrl: '',
      category: 'AI / ML',
      status: 'Template',
      featured: false,
      isTemplatePlaceholder: true,
    },
    {
      id: 'sample-app-project',
      title: 'Sample Project 03 — Mobile or Desktop App',
      description:
        'Template placeholder entry. Showcase a cross-platform mobile app, CLI tool, or hardware/engineering build with links to source code and live demos.',
      image: '/images/project-placeholder.svg',
      techStack: ['React Native', 'Node.js', 'SQLite'],
      githubUrl: '',
      liveUrl: '',
      category: 'App Development',
      status: 'Template',
      featured: false,
      isTemplatePlaceholder: true,
    },
  ],

  /**
   * 8. ACHIEVEMENTS (Hackathons, Competitions, Workshops, Leadership, Volunteering)
   * Starts empty — never invent achievements. Copy the commented template below to add yours:
   *
   * {
   *   id: 'hackathon-1',
   *   title: 'Finalist — Regional University Hackathon',
   *   organization: 'University Coding Club',
   *   description: 'Built an accessibility-focused study planner in 24 hours with a team of 3.',
   *   date: 'Oct 2025',
   *   category: 'Hackathon',
   *   externalUrl: 'https://example.com',
   * }
   */
  achievements: [],

  /**
   * 9. EXPERIENCE (Internships, Research, Teaching Assistantships, Club Roles)
   * Starts empty — copy the commented template below to add your experience:
   *
   * {
   *   id: 'intern-1',
   *   role: 'Software Engineering Intern',
   *   organization: 'Organization Name',
   *   description: 'Contributed to frontend UI components and automated integration tests.',
   *   date: 'May 2025 – Jul 2025',
   *   location: 'Remote',
   *   externalUrl: 'https://example.com',
   * }
   */
  experience: [],

  /**
   * 10. CERTIFICATIONS
   * Starts empty — copy the commented template below to add verified credentials:
   *
   * {
   *   id: 'cert-1',
   *   title: 'Cloud Foundations Certificate',
   *   issuer: 'Issuing Organization',
   *   date: 'Jan 2026',
   *   image: '/images/project-placeholder.svg',
   *   credentialUrl: 'https://example.com/verify/123',
   * }
   */
  certifications: [],

  /**
   * 11. SOCIAL LINKS
   * Add your real profile URLs below. Links with empty `url` values are safely
   * omitted in production or marked as unconfigured in development mode.
   */
  socialLinks: [
    {
      platform: 'github',
      label: 'GitHub',
      url: '', // Example: 'https://github.com/your-username'
      handle: '',
    },
    {
      platform: 'linkedin',
      label: 'LinkedIn',
      url: '', // Example: 'https://linkedin.com/in/your-username'
      handle: '',
    },
    {
      platform: 'twitter',
      label: 'X / Twitter',
      url: '', // Example: 'https://x.com/your-username'
      handle: '',
    },
    {
      platform: 'website',
      label: 'Website',
      url: '', // Example: 'https://yourdomain.dev'
      handle: '',
    },
  ],

  /**
   * 12. CONTACT SECTION
   * Do not invent an email address — add your own below when ready.
   * `formEndpoint` is optional; leave empty unless you connect a real service
   * like Formspree or Web3Forms.
   */
  contact: {
    heading: "Let's build something meaningful together.",
    closingStatement:
      'Whether you have an internship opportunity, an open-source collaboration, or simply want to connect about software engineering, feel free to reach out.',
    email: '', // Example: 'you@example.com'
    ctaLabel: 'Send an Email',
    formEndpoint: '',
  },

  /**
   * 13. APPEARANCE & THEME
   * Dark mode is the default; visitors can switch between Dark and Light modes,
   * and their preference is saved in localStorage.
   */
  appearance: {
    defaultTheme: 'dark',
    accentColor: '#3B82F6', // Restrained cobalt blue (try '#10B981' for emerald or '#6366F1' for indigo)
    showGridBackdrop: true,
    showCustomizerButton: true, // Set to false once you export and publish your personalized portfolio
  },

  /**
   * 14. RESUME DOWNLOAD
   * Place your PDF inside `public/resume.pdf` and set `fileUrl: '/resume.pdf'`.
   */
  resume: {
    fileUrl: '', // Set to '/resume.pdf' after placing your file in `public/resume.pdf`
    fileName: 'Resume.pdf',
  },
};
