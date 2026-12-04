import { BookOpen, GraduationCap, Sparkles } from 'lucide-react';
import type {
  AboutConfig,
  EducationInfo,
  PersonalInfo,
} from '../../types/portfolio';
import type { CustomizerTab } from '../customizer/customizerTabs';
import { EmptyState } from '../ui/EmptyState';
import { SectionEditButton } from '../ui/SectionEditButton';
import { SectionShell } from '../ui/SectionShell';

interface AboutSectionProps {
  personal: PersonalInfo;
  about: AboutConfig;
  education: EducationInfo;
  onCustomize?: (tab: CustomizerTab) => void;
}

export function AboutSection({
  personal,
  about,
  education,
  onCustomize,
}: AboutSectionProps) {
  const educationRows = [
    { label: 'Degree', value: education.degree },
    { label: 'Department', value: education.department },
    { label: 'Institution', value: education.college },
    { label: 'Graduation', value: education.graduationYear },
    { label: 'CGPA / Score', value: education.cgpa },
  ].filter((row) => row.value && row.value.trim().length > 0);

  const hasBio = about.bioParagraphs.some((p) => p.trim().length > 0);
  const hasInterests = about.interests.length > 0;

  return (
    <SectionShell
      id="about"
      indexLabel="01"
      eyebrow="About"
      title={about.heading || 'About Me'}
      description={`Background, academic profile, and core areas of curiosity for ${personal.fullName}.`}
      headerAction={
        onCustomize ? (
          <SectionEditButton
            label="Edit About & Education"
            onClick={() => onCustomize('profile')}
          />
        ) : undefined
      }
    >
      <div className="grid gap-8 lg:grid-cols-12">
        <div className="space-y-6 lg:col-span-7">
          {hasBio ? (
            <div className="space-y-4 rounded-2xl border border-line bg-surface p-6 sm:p-8">
              {about.bioParagraphs.map((paragraph, idx) => (
                <p
                  key={idx}
                  className="text-base leading-relaxed text-ink-secondary"
                >
                  {paragraph}
                </p>
              ))}
            </div>
          ) : (
            <EmptyState
              title="Add your biography"
              description="Share your background, technical interests, and what you are currently exploring in the about.bioParagraphs array."
              icon={<BookOpen className="h-5 w-5" aria-hidden="true" />}
            />
          )}

          {hasInterests ? (
            <div className="rounded-2xl border border-line bg-surface p-6">
              <div className="mb-3 flex items-center gap-2 font-mono text-xs uppercase tracking-wider text-ink-muted">
                <Sparkles className="h-3.5 w-3.5 text-accent" aria-hidden="true" />
                <span>Areas of Interest</span>
              </div>
              <div className="flex flex-wrap gap-2">
                {about.interests.map((interest) => (
                  <span
                    key={interest}
                    className="rounded-lg border border-line bg-elevated px-3 py-1.5 text-xs font-medium text-ink"
                  >
                    {interest}
                  </span>
                ))}
              </div>
            </div>
          ) : (
            import.meta.env.DEV && (
              <div className="rounded-2xl border border-dashed border-line-strong bg-surface/50 px-5 py-4 text-xs text-ink-muted">
                Optional: Add your areas of interest in{' '}
                <code className="text-ink">about.interests</code> inside{' '}
                <code className="text-ink">src/data/portfolio.ts</code>.
              </div>
            )
          )}
        </div>

        <div className="lg:col-span-5">
          {educationRows.length > 0 ? (
            <div className="rounded-2xl border border-line bg-surface p-6 sm:p-8">
              <div className="mb-5 flex items-center gap-2.5">
                <div className="flex h-9 w-9 items-center justify-center rounded-lg border border-line bg-elevated text-accent">
                  <GraduationCap className="h-4 w-4" aria-hidden="true" />
                </div>
                <div>
                  <h3 className="font-display text-base font-semibold text-ink">
                    Education
                  </h3>
                  <p className="text-xs text-ink-muted">Academic background</p>
                </div>
              </div>

              <dl className="divide-y divide-line">
                {educationRows.map((row) => (
                  <div
                    key={row.label}
                    className="flex flex-col gap-1 py-3 first:pt-0 last:pb-0 sm:flex-row sm:items-baseline sm:justify-between sm:gap-4"
                  >
                    <dt className="font-mono text-xs uppercase tracking-wider text-ink-muted">
                      {row.label}
                    </dt>
                    <dd className="text-sm font-medium text-ink sm:text-right">
                      {row.value}
                    </dd>
                  </div>
                ))}
              </dl>
            </div>
          ) : (
            import.meta.env.DEV && (
              <EmptyState
                title="Add your academic details"
                description="Enter your degree, department, college or university, graduation year, and optional CGPA."
                icon={<GraduationCap className="h-5 w-5" aria-hidden="true" />}
                action={
                  onCustomize ? (
                    <button
                      type="button"
                      onClick={() => onCustomize('education')}
                      className="rounded-lg bg-accent px-4 py-2 text-xs font-medium text-white transition hover:opacity-90"
                    >
                      + Add Education Details
                    </button>
                  ) : undefined
                }
              />
            )
          )}
        </div>
      </div>
    </SectionShell>
  );
}
