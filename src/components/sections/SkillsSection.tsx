import { Layers } from 'lucide-react';
import type { SkillCategory } from '../../types/portfolio';
import { EmptyState } from '../ui/EmptyState';
import { SectionShell } from '../ui/SectionShell';

interface SkillsSectionProps {
  skills: SkillCategory[];
}

export function SkillsSection({ skills }: SkillsSectionProps) {
  const populatedCategories = skills.filter((group) => group.items.length > 0);

  return (
    <SectionShell
      id="skills"
      indexLabel="02"
      eyebrow="Skills"
      title="Technical Toolkit"
      description="Languages, frameworks, databases, and tools organized cleanly by category."
    >
      {populatedCategories.length > 0 ? (
        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {populatedCategories.map((group) => (
            <article
              key={group.id}
              className="rounded-2xl border border-line bg-surface p-6 transition hover:border-line-strong"
            >
              <div className="mb-4 flex items-center justify-between gap-2">
                <h3 className="font-display text-base font-semibold text-ink">
                  {group.category}
                </h3>
                <span className="font-mono text-xs text-ink-muted">
                  {group.items.length}
                </span>
              </div>

              <ul className="flex flex-wrap gap-2">
                {group.items.map((skill) => (
                  <li
                    key={skill}
                    className="rounded-lg border border-line bg-elevated px-3 py-1.5 text-xs font-medium text-ink-secondary transition hover:border-line-strong hover:text-ink"
                  >
                    {skill}
                  </li>
                ))}
              </ul>
            </article>
          ))}
        </div>
      ) : (
        <div className="space-y-6">
          <EmptyState
            title="Add your technical skills"
            description="Add skills inside any category in the skills array — or rename, reorder, and add new categories without arbitrary proficiency percentages."
            icon={<Layers className="h-5 w-5" aria-hidden="true" />}
          />

          {skills.length > 0 && (
            <div className="flex flex-wrap items-center justify-center gap-2">
              {skills.map((group) => (
                <span
                  key={group.id}
                  className="rounded-lg border border-line bg-surface px-3 py-1.5 font-mono text-xs text-ink-muted"
                >
                  {group.category}
                </span>
              ))}
            </div>
          )}
        </div>
      )}
    </SectionShell>
  );
}
