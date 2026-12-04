import { EyeOff } from 'lucide-react';
import { useState } from 'react';
import { PortfolioCustomizer } from './components/customizer/PortfolioCustomizer';
import type { CustomizerTab } from './components/customizer/customizerTabs';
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
import { decodeConfigFromHash } from './utils/shareConfig';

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

    const fromHash = decodeConfigFromHash(
      window.location.hash,
      portfolioConfig
    );
    if (fromHash) {
      return fromHash;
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
  const [customizerTab, setCustomizerTab] = useState<CustomizerTab>('profile');
  const [previewMode, setPreviewMode] = useState(false);
  const activeSection = useActiveSection(SECTION_IDS);

  const openCustomizerAt = (tab: CustomizerTab = 'profile') => {
    setCustomizerTab(tab);
    setCustomizerOpen(true);
  };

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
    if (window.location.hash.startsWith('#portfolio=')) {
      window.history.replaceState(null, '', window.location.pathname);
    }
    try {
      localStorage.removeItem(CUSTOM_CONFIG_STORAGE_KEY);
    } catch {
      // Ignore storage errors
    }
  };

  const customizerEnabled =
    liveConfig.appearance.showCustomizerButton !== false && !previewMode;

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
          showCustomizerButton={customizerEnabled}
          onOpenCustomizer={() => openCustomizerAt('profile')}
        />

        {previewMode && (
          <div className="sticky top-16 z-40 border-b border-accent/30 bg-accent/10 backdrop-blur-md">
            <div className="mx-auto flex max-w-6xl items-center justify-between gap-3 px-4 py-2 text-xs sm:px-6 lg:px-8">
              <span className="font-medium text-ink">
                Previewing published portfolio view (editor controls hidden).
              </span>
              <button
                type="button"
                onClick={() => setPreviewMode(false)}
                className="inline-flex items-center gap-1.5 rounded-lg bg-accent px-3 py-1 font-medium text-white transition hover:opacity-90"
              >
                <EyeOff className="h-3.5 w-3.5" aria-hidden="true" />
                <span>Exit Preview</span>
              </button>
            </div>
          </div>
        )}

        <main id="main-content">
          <HeroSection
            personal={liveConfig.personal}
            hero={liveConfig.hero}
            socialLinks={liveConfig.socialLinks}
            resume={liveConfig.resume}
            appearance={liveConfig.appearance}
            onOpenCustomizer={
              customizerEnabled ? () => openCustomizerAt('profile') : undefined
            }
          />

          <AboutSection
            personal={liveConfig.personal}
            about={liveConfig.about}
            education={liveConfig.education}
            onCustomize={customizerEnabled ? openCustomizerAt : undefined}
          />

          <SkillsSection
            skills={liveConfig.skills}
            onCustomize={customizerEnabled ? openCustomizerAt : undefined}
          />

          <ProjectsSection
            projects={liveConfig.projects}
            onCustomize={customizerEnabled ? openCustomizerAt : undefined}
          />

          <AchievementsSection
            achievements={liveConfig.achievements}
            experience={liveConfig.experience}
            onCustomize={customizerEnabled ? openCustomizerAt : undefined}
          />

          <CertificationsSection
            certifications={liveConfig.certifications}
            onCustomize={customizerEnabled ? openCustomizerAt : undefined}
          />

          <ContactSection
            contact={liveConfig.contact}
            socialLinks={liveConfig.socialLinks}
            onCustomize={customizerEnabled ? openCustomizerAt : undefined}
          />
        </main>

        <Footer
          personal={liveConfig.personal}
          socialLinks={liveConfig.socialLinks}
        />

        <BackToTop />

        {liveConfig.appearance.showCustomizerButton !== false && (
          <PortfolioCustomizer
            open={customizerOpen}
            initialTab={customizerTab}
            onClose={() => setCustomizerOpen(false)}
            onPreviewPublished={() => {
              setCustomizerOpen(false);
              setPreviewMode(true);
            }}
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
