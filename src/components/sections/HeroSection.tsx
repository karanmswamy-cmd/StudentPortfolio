import { motion, useReducedMotion } from 'framer-motion';
import { ArrowDownRight, MapPin, SlidersHorizontal } from 'lucide-react';
import type {
  AppearanceConfig,
  HeroConfig,
  PersonalInfo,
  ResumeConfig,
  SocialLink,
} from '../../types/portfolio';
import { ImageWithFallback } from '../ui/ImageWithFallback';
import { ResumeButton } from '../ui/ResumeButton';
import { SocialIcon } from '../ui/SocialIcon';

interface HeroSectionProps {
  personal: PersonalInfo;
  hero: HeroConfig;
  socialLinks: SocialLink[];
  resume: ResumeConfig;
  appearance: AppearanceConfig;
  onOpenCustomizer?: () => void;
}

export function HeroSection({
  personal,
  hero,
  socialLinks,
  resume,
  appearance,
  onOpenCustomizer,
}: HeroSectionProps) {
  const prefersReducedMotion = useReducedMotion();
  const activeSocials = socialLinks.filter(
    (link) => link.url && link.url.trim().length > 0
  );

  const handleViewWork = () => {
    const el = document.getElementById('projects');
    if (el) {
      el.scrollIntoView({ behavior: prefersReducedMotion ? 'auto' : 'smooth' });
    }
  };

  return (
    <section
      id="home"
      aria-label="Hero introduction"
      className="relative overflow-hidden py-16 sm:py-24 lg:py-28"
    >
      {appearance.showGridBackdrop && (
        <div
          aria-hidden="true"
          className="bg-architectural-grid pointer-events-none absolute inset-0 opacity-40 [mask-image:radial-gradient(ellipse_at_center,black_25%,transparent_75%)]"
        />
      )}

      <div className="relative mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="grid items-center gap-12 lg:grid-cols-12 lg:gap-10">
          <motion.div
            initial={prefersReducedMotion ? false : { opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
            className="space-y-6 lg:col-span-7"
          >
            <div className="flex flex-wrap items-center gap-3">
              {hero.availabilityBadge && (
                <span className="inline-flex items-center gap-2 rounded-full border border-line bg-surface px-3.5 py-1 text-xs font-medium text-ink-secondary">
                  <span
                    className="h-1.5 w-1.5 rounded-full bg-accent"
                    aria-hidden="true"
                  />
                  {hero.availabilityBadge}
                </span>
              )}

              {personal.location && personal.location.trim().length > 0 && (
                <span className="inline-flex items-center gap-1.5 font-mono text-xs text-ink-muted">
                  <MapPin className="h-3.5 w-3.5 text-accent" aria-hidden="true" />
                  {personal.location}
                </span>
              )}
            </div>

            <div className="space-y-3">
              <p className="font-mono text-sm tracking-wide text-accent">
                {hero.greeting} {personal.fullName}
              </p>

              <h1 className="font-display text-4xl font-semibold leading-[1.1] tracking-tight text-ink sm:text-5xl lg:text-[3.25rem]">
                {hero.headline}
              </h1>

              <p className="text-base font-medium text-ink-secondary sm:text-lg">
                {personal.title}
              </p>
            </div>

            <p className="max-w-2xl text-base leading-relaxed text-ink-secondary">
              {hero.intro}
            </p>

            <div className="flex flex-wrap items-center gap-3 pt-2">
              <button
                type="button"
                onClick={handleViewWork}
                className="inline-flex items-center justify-center gap-2 rounded-xl bg-accent px-5 py-3 text-sm font-medium text-white transition hover:opacity-90"
              >
                <span>{hero.primaryCtaLabel}</span>
                <ArrowDownRight className="h-4 w-4" aria-hidden="true" />
              </button>

              <ResumeButton
                resume={resume}
                label={hero.secondaryCtaLabel}
                variant="secondary"
              />

              {onOpenCustomizer && (
                <button
                  type="button"
                  onClick={onOpenCustomizer}
                  className="inline-flex items-center justify-center gap-2 rounded-xl border border-accent/40 bg-accent/10 px-5 py-3 text-sm font-medium text-accent transition hover:bg-accent/20"
                >
                  <SlidersHorizontal className="h-4 w-4" aria-hidden="true" />
                  <span>
                    {personal.fullName === '[Your Name]'
                      ? 'Create Your Portfolio'
                      : 'Edit Portfolio'}
                  </span>
                </button>
              )}
            </div>

            <div className="flex flex-wrap items-center gap-3 pt-2">
              {activeSocials.length > 0 ? (
                activeSocials.map((link) => (
                  <a
                    key={`${link.platform}-${link.label}`}
                    href={link.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 rounded-lg border border-line bg-surface px-3 py-2 text-xs font-medium text-ink-secondary transition hover:border-line-strong hover:bg-elevated hover:text-ink"
                  >
                    <SocialIcon platform={link.platform} className="h-3.5 w-3.5" />
                    <span>{link.label}</span>
                  </a>
                ))
              ) : (
                import.meta.env.DEV && (
                  <p className="font-mono text-xs text-ink-muted">
                    Tip: Add your GitHub &amp; LinkedIn URLs in{' '}
                    <code className="text-ink">src/data/portfolio.ts</code>
                  </p>
                )
              )}
            </div>
          </motion.div>

          <motion.div
            initial={prefersReducedMotion ? false : { opacity: 0, scale: 0.97 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.55, delay: 0.08, ease: [0.22, 1, 0.36, 1] }}
            className="lg:col-span-5"
          >
            <div className="relative mx-auto max-w-sm lg:ml-auto lg:mr-0">
              <div
                aria-hidden="true"
                className="absolute -inset-2 rounded-3xl border border-line bg-surface/30"
              />
              <div className="relative overflow-hidden rounded-2xl border border-line-strong bg-surface p-3">
                <div className="aspect-square overflow-hidden rounded-xl border border-line bg-elevated">
                  <ImageWithFallback
                    src={personal.profileImage}
                    fallbackSrc="/images/profile-placeholder.svg"
                    alt={
                      personal.profileImageAlt ||
                      `${personal.fullName} profile photograph`
                    }
                    loading="eager"
                    className="h-full w-full object-cover"
                  />
                </div>
                <div className="mt-3 flex items-center justify-between px-1 font-mono text-xs text-ink-muted">
                  <span className="truncate">{personal.fullName}</span>
                  <span className="inline-flex items-center gap-1.5 text-ink-secondary">
                    <span
                      className="h-1.5 w-1.5 rounded-full bg-accent"
                      aria-hidden="true"
                    />
                    portfolio
                  </span>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
