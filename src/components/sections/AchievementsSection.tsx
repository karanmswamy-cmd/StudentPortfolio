import { Award, Briefcase, ExternalLink } from 'lucide-react';
import type { AchievementItem, ExperienceItem } from '../../types/portfolio';
import type { CustomizerTab } from '../customizer/customizerTabs';
import { EmptyState } from '../ui/EmptyState';
import { ImageWithFallback } from '../ui/ImageWithFallback';
import { SectionEditButton } from '../ui/SectionEditButton';
import { SectionShell } from '../ui/SectionShell';

interface AchievementsSectionProps {
  achievements: AchievementItem[];
  experience: ExperienceItem[];
  onCustomize?: (tab: CustomizerTab) => void;
}

export function AchievementsSection({
  achievements,
  experience,
  onCustomize,
}: AchievementsSectionProps) {
  const hasExperience = experience.length > 0;
  const hasAchievements = achievements.length > 0;

  return (
    <SectionShell
      id="achievements"
      indexLabel="04"
      eyebrow="Achievements & Experience"
      title="Milestones & Involvement"
      description="Internships, hackathons, leadership roles, workshops, and community contributions."
      headerAction={
        onCustomize ? (
          <SectionEditButton
            label="Edit Experience & Awards"
            onClick={() => onCustomize('experience')}
          />
        ) : undefined
      }
    >
      {!hasExperience && !hasAchievements ? (
        <EmptyState
          title="No experience or achievements added yet"
          description="Add your internships, hackathons, competition awards, workshops, leadership roles, or volunteering entries."
          icon={<Award className="h-5 w-5" aria-hidden="true" />}
          action={
            onCustomize ? (
              <button
                type="button"
                onClick={() => onCustomize('experience')}
                className="rounded-lg bg-accent px-4 py-2 text-xs font-medium text-white transition hover:opacity-90"
              >
                + Add Experience &amp; Achievements
              </button>
            ) : undefined
          }
        />
      ) : (
        <div className="space-y-12">
          {hasExperience && (
            <div className="space-y-4">
              <div className="flex items-center gap-2 font-mono text-xs uppercase tracking-wider text-ink-muted">
                <Briefcase className="h-3.5 w-3.5 text-accent" aria-hidden="true" />
                <span>Experience &amp; Internships</span>
              </div>

              <div className="grid gap-5 md:grid-cols-2">
                {experience.map((item) => (
                  <article
                    key={item.id}
                    className="flex flex-col justify-between rounded-2xl border border-line bg-surface p-6 transition hover:border-line-strong"
                  >
                    <div>
                      <div className="flex flex-wrap items-center justify-between gap-2 font-mono text-xs text-ink-muted">
                        <span>{item.date}</span>
                        {item.location && <span>{item.location}</span>}
                      </div>
                      <h3 className="mt-2 font-display text-lg font-semibold text-ink">
                        {item.role}
                      </h3>
                      <p className="text-sm font-medium text-accent">
                        {item.organization}
                      </p>
                      <p className="mt-3 text-sm leading-relaxed text-ink-secondary">
                        {item.description}
                      </p>
                    </div>

                    {item.externalUrl && item.externalUrl.trim().length > 0 && (
                      <div className="mt-4 border-t border-line pt-4">
                        <a
                          href={item.externalUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-1.5 text-xs font-medium text-ink-secondary transition hover:text-ink"
                        >
                          <span>View Details</span>
                          <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                        </a>
                      </div>
                    )}
                  </article>
                ))}
              </div>
            </div>
          )}

          {hasAchievements && (
            <div className="space-y-4">
              <div className="flex items-center gap-2 font-mono text-xs uppercase tracking-wider text-ink-muted">
                <Award className="h-3.5 w-3.5 text-accent" aria-hidden="true" />
                <span>Hackathons, Competitions &amp; Activities</span>
              </div>

              <div className="grid gap-5 md:grid-cols-2">
                {achievements.map((item) => (
                  <article
                    key={item.id}
                    className="flex flex-col overflow-hidden rounded-2xl border border-line bg-surface transition hover:border-line-strong"
                  >
                    {item.image && item.image.trim().length > 0 && (
                      <div className="aspect-[16/9] overflow-hidden border-b border-line bg-elevated">
                        <ImageWithFallback
                          src={item.image}
                          fallbackSrc="/images/project-placeholder.svg"
                          alt={item.title}
                          className="h-full w-full object-cover"
                        />
                      </div>
                    )}

                    <div className="flex flex-1 flex-col p-6">
                      <div className="flex flex-wrap items-center justify-between gap-2">
                        <span className="rounded-md border border-line bg-elevated px-2.5 py-0.5 font-mono text-[11px] text-ink-secondary">
                          {item.category}
                        </span>
                        <span className="font-mono text-xs text-ink-muted">
                          {item.date}
                        </span>
                      </div>

                      <h3 className="mt-3 font-display text-lg font-semibold text-ink">
                        {item.title}
                      </h3>
                      <p className="text-sm font-medium text-accent">
                        {item.organization}
                      </p>
                      <p className="mt-2 flex-1 text-sm leading-relaxed text-ink-secondary">
                        {item.description}
                      </p>

                      {item.externalUrl && item.externalUrl.trim().length > 0 && (
                        <div className="mt-4 border-t border-line pt-4">
                          <a
                            href={item.externalUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex items-center gap-1.5 text-xs font-medium text-ink-secondary transition hover:text-ink"
                          >
                            <span>View Reference</span>
                            <ExternalLink
                              className="h-3.5 w-3.5"
                              aria-hidden="true"
                            />
                          </a>
                        </div>
                      )}
                    </div>
                  </article>
                ))}
              </div>
            </div>
          )}
        </div>
      )}
    </SectionShell>
  );
}
