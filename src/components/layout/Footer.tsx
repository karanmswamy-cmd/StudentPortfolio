import type { PersonalInfo, SocialLink } from '../../types/portfolio';
import { SocialIcon } from '../ui/SocialIcon';

interface FooterProps {
  personal: PersonalInfo;
  socialLinks: SocialLink[];
}

export function Footer({ personal, socialLinks }: FooterProps) {
  const activeLinks = socialLinks.filter(
    (link) => link.url && link.url.trim().length > 0
  );
  const year = new Date().getFullYear();

  return (
    <footer className="border-t border-line bg-canvas py-10">
      <div className="mx-auto flex max-w-6xl flex-col items-start justify-between gap-6 px-4 sm:flex-row sm:items-center sm:px-6 lg:px-8">
        <div className="space-y-1">
          <p className="font-display text-sm font-medium text-ink">
            {personal.fullName}
          </p>
          <p className="text-xs text-ink-muted">
            &copy; {year} &middot; Built with the open-source Student Portfolio template.
          </p>
        </div>

        {activeLinks.length > 0 && (
          <div className="flex flex-wrap items-center gap-2">
            {activeLinks.map((link) => (
              <a
                key={`${link.platform}-${link.label}`}
                href={link.url}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={link.label}
                className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-line bg-surface text-ink-secondary transition hover:border-line-strong hover:bg-elevated hover:text-ink"
              >
                <SocialIcon platform={link.platform} className="h-4 w-4" />
              </a>
            ))}
          </div>
        )}
      </div>
    </footer>
  );
}
