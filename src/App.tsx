import { BackToTop } from './components/layout/BackToTop';
import { Footer } from './components/layout/Footer';
import { NAV_ITEMS, Navbar } from './components/layout/Navbar';
import { AboutSection } from './components/sections/AboutSection';
import { AchievementsSection } from './components/sections/AchievementsSection';
import { CertificationsSection } from './components/sections/CertificationsSection';
import { ContactSection } from './components/sections/ContactSection';
import { HeroSection } from './components/sections/HeroSection';
import { ProjectsSection } from './components/sections/ProjectsSection';
import { SkillsSection } from './components/sections/SkillsSection';
import { ThemeProvider } from './context/ThemeContext';
import { portfolioConfig } from './data/portfolio';
import { useActiveSection } from './hooks/useActiveSection';
import type { PortfolioConfig } from './types/portfolio';

const SECTION_IDS = NAV_ITEMS.map((item) => item.id);

interface PortfolioAppProps {
  config?: PortfolioConfig;
}

export function PortfolioApp({ config = portfolioConfig }: PortfolioAppProps) {
  const activeSection = useActiveSection(SECTION_IDS);

  return (
    <ThemeProvider config={config}>
      <div className="min-h-screen bg-canvas text-ink">
        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[60] focus:rounded-lg focus:bg-accent focus:px-4 focus:py-2 focus:text-sm focus:font-medium focus:text-white"
        >
          Skip to main content
        </a>

        <Navbar
          personal={config.personal}
          resume={config.resume}
          activeSection={activeSection}
        />

        <main id="main-content">
          <HeroSection
            personal={config.personal}
            hero={config.hero}
            socialLinks={config.socialLinks}
            resume={config.resume}
            appearance={config.appearance}
          />

          <AboutSection
            personal={config.personal}
            about={config.about}
            education={config.education}
          />

          <SkillsSection skills={config.skills} />

          <ProjectsSection projects={config.projects} />

          <AchievementsSection
            achievements={config.achievements}
            experience={config.experience}
          />

          <CertificationsSection certifications={config.certifications} />

          <ContactSection
            contact={config.contact}
            socialLinks={config.socialLinks}
          />
        </main>

        <Footer
          personal={config.personal}
          socialLinks={config.socialLinks}
        />

        <BackToTop />
      </div>
    </ThemeProvider>
  );
}

export default PortfolioApp;
