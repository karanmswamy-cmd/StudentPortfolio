import { useState } from 'react';
import { PortfolioCustomizer } from './components/customizer/PortfolioCustomizer';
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
const CUSTOM_CONFIG_STORAGE_KEY = 'student-portfolio-custom-config';

interface PortfolioAppProps {
  config?: PortfolioConfig;
}

export function PortfolioApp({ config = portfolioConfig }: PortfolioAppProps) {
  const [liveConfig, setLiveConfig] = useState<PortfolioConfig>(() => {
    if (config !== portfolioConfig) {
      return config;
    }
    try {
      const saved = localStorage.getItem(CUSTOM_CONFIG_STORAGE_KEY);
      if (saved) {
        return { ...portfolioConfig, ...JSON.parse(saved) };
      }
    } catch {
      // Ignore storage errors
    }
    return config;
  });

  const [customizerOpen, setCustomizerOpen] = useState(false);
  const activeSection = useActiveSection(SECTION_IDS);

  const handleConfigChange = (nextConfig: PortfolioConfig) => {
    setLiveConfig(nextConfig);
    try {
      localStorage.setItem(
        CUSTOM_CONFIG_STORAGE_KEY,
        JSON.stringify(nextConfig)
      );
    } catch {
      // Ignore storage errors
    }
  };

  const handleConfigReset = () => {
    setLiveConfig(config);
    try {
      localStorage.removeItem(CUSTOM_CONFIG_STORAGE_KEY);
    } catch {
      // Ignore storage errors
    }
  };

  const showCustomizerButton =
    liveConfig.appearance.showCustomizerButton !== false;

  return (
    <ThemeProvider config={liveConfig}>
      <div className="min-h-screen bg-canvas text-ink">
        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[60] focus:rounded-lg focus:bg-accent focus:px-4 focus:py-2 focus:text-sm focus:font-medium focus:text-white"
        >
          Skip to main content
        </a>

        <Navbar
          personal={liveConfig.personal}
          resume={liveConfig.resume}
          activeSection={activeSection}
          showCustomizerButton={showCustomizerButton}
          onOpenCustomizer={() => setCustomizerOpen(true)}
        />

        <main id="main-content">
          <HeroSection
            personal={liveConfig.personal}
            hero={liveConfig.hero}
            socialLinks={liveConfig.socialLinks}
            resume={liveConfig.resume}
            appearance={liveConfig.appearance}
          />

          <AboutSection
            personal={liveConfig.personal}
            about={liveConfig.about}
            education={liveConfig.education}
          />

          <SkillsSection skills={liveConfig.skills} />

          <ProjectsSection projects={liveConfig.projects} />

          <AchievementsSection
            achievements={liveConfig.achievements}
            experience={liveConfig.experience}
          />

          <CertificationsSection certifications={liveConfig.certifications} />

          <ContactSection
            contact={liveConfig.contact}
            socialLinks={liveConfig.socialLinks}
          />
        </main>

        <Footer
          personal={liveConfig.personal}
          socialLinks={liveConfig.socialLinks}
        />

        <BackToTop />

        {showCustomizerButton && (
          <PortfolioCustomizer
            open={customizerOpen}
            onClose={() => setCustomizerOpen(false)}
            config={liveConfig}
            onChange={handleConfigChange}
            onReset={handleConfigReset}
          />
        )}
      </div>
    </ThemeProvider>
  );
}

export default PortfolioApp;
