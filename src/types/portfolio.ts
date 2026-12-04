/**
 * Type definitions for the centralized student portfolio configuration.
 * Students customize their site in `src/data/portfolio.ts` using these types.
 */

export type ThemeMode = 'dark' | 'light';

export type ProjectCategory =
  | 'Web Development'
  | 'AI / ML'
  | 'App Development'
  | 'Engineering'
  | 'Other';

export type ProjectStatus =
  | 'Completed'
  | 'In Progress'
  | 'Archived'
  | 'Template';

export type SocialPlatform =
  | 'github'
  | 'linkedin'
  | 'twitter'
  | 'website'
  | 'leetcode'
  | 'kaggle'
  | 'youtube'
  | 'other';

export type AchievementCategory =
  | 'Hackathon'
  | 'Competition'
  | 'Technical Event'
  | 'Workshop'
  | 'Leadership'
  | 'Internship'
  | 'Volunteering'
  | 'Other';

export interface PersonalInfo {
  /** Your full name (e.g., "Alex Rivera"). Leave placeholder until customized. */
  fullName: string;
  /** Short brand label shown in the navbar logo area (e.g., "AR." or "yourname.dev"). */
  brandMark: string;
  /** Professional headline / role title (e.g., "Computer Science Student & Full-Stack Developer"). */
  title: string;
  /** City, State/Country (leave empty to hide). */
  location?: string;
  /** Path to your profile photograph in `public/images/...` or an image URL. */
  profileImage?: string;
  /** Accessible alt text for your profile photograph. */
  profileImageAlt?: string;
}

export interface HeroConfig {
  /** Small eyebrow greeting above your name (e.g., "Hello, I'm"). */
  greeting: string;
  /** Short impactful tagline shown under or beside your role. */
  headline: string;
  /** 1–2 sentence personal introduction. */
  intro: string;
  /** Optional status pill (e.g., "Open to Summer Internships"). Leave empty to hide. */
  availabilityBadge?: string;
  /** Label for the primary CTA button that scrolls to projects. */
  primaryCtaLabel: string;
  /** Label for the secondary CTA button that downloads your resume. */
  secondaryCtaLabel: string;
}

export interface AboutConfig {
  /** Section heading shown above your bio. */
  heading: string;
  /** One or more paragraphs describing your background, interests, and goals. */
  bioParagraphs: string[];
  /** Topics, domains, or engineering areas you enjoy exploring. */
  interests: string[];
}

export interface EducationInfo {
  /** Degree name (e.g., "B.Tech in Computer Science & Engineering"). Leave empty to hide. */
  degree?: string;
  /** Academic department (e.g., "Department of Computer Science"). Leave empty to hide. */
  department?: string;
  /** College or university name. Leave empty to hide. */
  college?: string;
  /** Expected or actual graduation year (e.g., "2027"). Leave empty to hide. */
  graduationYear?: string;
  /** Optional GPA / CGPA (e.g., "8.9 / 10"). Leave empty to hide. */
  cgpa?: string;
}

export interface SkillCategory {
  /** Unique identifier for the category. */
  id: string;
  /** Display name (students can rename, reorder, or add categories). */
  category: string;
  /** List of skills in this category (no fake proficiency percentages). */
  items: string[];
}

export interface ProjectItem {
  /** Unique identifier for React keys. */
  id: string;
  /** Project name. */
  title: string;
  /** Concise summary of what the project does and the problem it solves. */
  description: string;
  /** Path to screenshot in `public/images/...` or external URL. */
  image?: string;
  /** Technologies, languages, and frameworks used. */
  techStack: string[];
  /** Link to the GitHub repository (leave empty if private/not yet published). */
  githubUrl?: string;
  /** Link to the deployed live demo (leave empty if unavailable). */
  liveUrl?: string;
  /** Category used by the interactive filter tabs. */
  category: ProjectCategory;
  /** Current project lifecycle state. */
  status: ProjectStatus;
  /** Highlight this project with a Featured indicator. */
  featured?: boolean;
  /** Marks generic template placeholder items so students know to replace them. */
  isTemplatePlaceholder?: boolean;
}

export interface AchievementItem {
  /** Unique identifier. */
  id: string;
  /** Achievement, award, internship, or leadership role title. */
  title: string;
  /** Organizing body, company, club, or institution. */
  organization: string;
  /** Summary of your contribution, outcome, or learning. */
  description: string;
  /** Date or duration (e.g., "Oct 2025" or "May 2025 – Jul 2025"). */
  date: string;
  /** Category badge shown on the card. */
  category: AchievementCategory;
  /** Optional photo or certificate preview path/URL. */
  image?: string;
  /** Optional external verification or event URL. */
  externalUrl?: string;
}

export interface ExperienceItem {
  /** Unique identifier. */
  id: string;
  /** Role or position title (e.g., "Software Engineering Intern"). */
  role: string;
  /** Company, lab, club, or organization name. */
  organization: string;
  /** Summary of responsibilities and impact. */
  description: string;
  /** Time period (e.g., "Jun 2025 – Aug 2025"). */
  date: string;
  /** Optional location or "Remote". */
  location?: string;
  /** Optional external link. */
  externalUrl?: string;
}

export interface CertificationItem {
  /** Unique identifier. */
  id: string;
  /** Official certificate title. */
  title: string;
  /** Issuing organization or platform. */
  issuer: string;
  /** Completion date (e.g., "Jan 2026"). */
  date: string;
  /** Optional certificate image path in `public/images/...` or URL. */
  image?: string;
  /** Optional credential verification URL. */
  credentialUrl?: string;
}

export interface SocialLink {
  /** Platform identifier used to select an appropriate icon. */
  platform: SocialPlatform;
  /** Human-readable label (e.g., "GitHub", "LinkedIn"). */
  label: string;
  /** Full URL to your profile (leave empty until you add yours). */
  url: string;
  /** Optional display handle (e.g., "@username"). */
  handle?: string;
}

export interface ContactConfig {
  /** Section heading. */
  heading: string;
  /** Short invitation / closing statement for visitors and recruiters. */
  closingStatement: string;
  /** Your email address (leave empty until customized). */
  email: string;
  /** Primary Call-To-Action button text. */
  ctaLabel: string;
  /** Optional external contact form endpoint (only used if configured). */
  formEndpoint?: string;
}

export interface AppearanceConfig {
  /** Default theme when a visitor arrives for the first time ('dark' recommended). */
  defaultTheme: ThemeMode;
  /** Primary accent hex color used sparingly across dark & light modes. */
  accentColor: string;
  /** Show subtle architectural grid backdrop in hero. */
  showGridBackdrop: boolean;
  /** Show the in-browser "Customize" button so students can enter details directly in the UI. */
  showCustomizerButton?: boolean;
}

export interface ResumeConfig {
  /** Path to your PDF resume in `public/` (e.g., "/resume.pdf") or external URL. Leave empty if not added yet. */
  fileUrl: string;
  /** Suggested filename when downloaded (e.g., "Student_Resume.pdf"). */
  fileName: string;
}

export interface SeoConfig {
  /** Document `<title>` shown in browser tabs and bookmarks. */
  title: string;
  /** Meta description for search engines and social previews. */
  description: string;
}

export interface PortfolioConfig {
  seo: SeoConfig;
  personal: PersonalInfo;
  hero: HeroConfig;
  about: AboutConfig;
  education: EducationInfo;
  skills: SkillCategory[];
  projects: ProjectItem[];
  achievements: AchievementItem[];
  experience: ExperienceItem[];
  certifications: CertificationItem[];
  socialLinks: SocialLink[];
  contact: ContactConfig;
  appearance: AppearanceConfig;
  resume: ResumeConfig;
}
