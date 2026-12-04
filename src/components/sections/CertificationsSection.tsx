import { BadgeCheck, ExternalLink } from 'lucide-react';
import type { CertificationItem } from '../../types/portfolio';
import { EmptyState } from '../ui/EmptyState';
import { ImageWithFallback } from '../ui/ImageWithFallback';
import { SectionShell } from '../ui/SectionShell';

interface CertificationsSectionProps {
  certifications: CertificationItem[];
}

export function CertificationsSection({
  certifications,
}: CertificationsSectionProps) {
  return (
    <SectionShell
      id="certifications"
      indexLabel="05"
      eyebrow="Certifications"
      title="Credentials & Courses"
      description="Verified coursework, technical certifications, and specialized training."
    >
      {certifications.length > 0 ? (
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {certifications.map((cert) => (
            <article
              key={cert.id}
              className="flex flex-col overflow-hidden rounded-2xl border border-line bg-surface transition hover:-translate-y-0.5 hover:border-line-strong"
            >
              {cert.image && cert.image.trim().length > 0 && (
                <div className="aspect-[16/10] overflow-hidden border-b border-line bg-elevated">
                  <ImageWithFallback
                    src={cert.image}
                    fallbackSrc="/images/project-placeholder.svg"
                    alt={`${cert.title} certificate`}
                    className="h-full w-full object-cover"
                  />
                </div>
              )}

              <div className="flex flex-1 flex-col p-6">
                <div className="mb-2 flex items-center justify-between gap-2">
                  <span className="font-mono text-xs text-ink-muted">
                    {cert.date}
                  </span>
                  <BadgeCheck
                    className="h-4 w-4 shrink-0 text-accent"
                    aria-hidden="true"
                  />
                </div>

                <h3 className="font-display text-base font-semibold text-ink">
                  {cert.title}
                </h3>
                <p className="mt-1 flex-1 text-sm text-ink-secondary">
                  {cert.issuer}
                </p>

                {cert.credentialUrl && cert.credentialUrl.trim().length > 0 && (
                  <div className="mt-4 border-t border-line pt-4">
                    <a
                      href={cert.credentialUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 text-xs font-medium text-accent transition hover:underline"
                    >
                      <span>Verify Credential</span>
                      <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                    </a>
                  </div>
                )}
              </div>
            </article>
          ))}
        </div>
      ) : (
        <EmptyState
          title="No certifications added yet"
          description="Add your verified courses, cloud certifications, or technical credentials inside the certifications array."
          icon={<BadgeCheck className="h-5 w-5" aria-hidden="true" />}
        />
      )}
    </SectionShell>
  );
}
