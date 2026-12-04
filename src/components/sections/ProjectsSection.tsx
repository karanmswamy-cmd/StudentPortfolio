import { ArrowUpRight, FolderGit2, Github, Star } from 'lucide-react';
import { useMemo, useState } from 'react';
import type { ProjectCategory, ProjectItem } from '../../types/portfolio';
import type { CustomizerTab } from '../customizer/customizerTabs';
import { EmptyState } from '../ui/EmptyState';
import { ImageWithFallback } from '../ui/ImageWithFallback';
import { SectionEditButton } from '../ui/SectionEditButton';
import { SectionShell } from '../ui/SectionShell';

const PROJECT_CATEGORIES: readonly ('All' | ProjectCategory)[] = [
  'All',
  'Web Development',
  'AI / ML',
  'App Development',
  'Engineering',
  'Other',
];

interface ProjectsSectionProps {
  projects: ProjectItem[];
  onCustomize?: (tab: CustomizerTab) => void;
}

export function ProjectsSection({ projects, onCustomize }: ProjectsSectionProps) {
  const [selectedCategory, setSelectedCategory] = useState<
    'All' | ProjectCategory
  >('All');

  const filteredProjects = useMemo(() => {
    if (selectedCategory === 'All') return projects;
    return projects.filter((project) => project.category === selectedCategory);
  }, [projects, selectedCategory]);

  return (
    <SectionShell
      id="projects"
      indexLabel="03"
      eyebrow="Projects"
      title="Selected Work"
      description="Filterable showcase of applications, experiments, and engineering builds."
      headerAction={
        onCustomize ? (
          <SectionEditButton
            label="Manage Projects"
            onClick={() => onCustomize('projects')}
          />
        ) : undefined
      }
    >
      <div
        role="tablist"
        aria-label="Filter projects by category"
        className="mb-8 flex flex-wrap gap-2"
      >
        {PROJECT_CATEGORIES.map((category) => {
          const isSelected = selectedCategory === category;
          const count =
            category === 'All'
              ? projects.length
              : projects.filter((p) => p.category === category).length;

          return (
            <button
              key={category}
              type="button"
              role="tab"
              aria-selected={isSelected}
              onClick={() => setSelectedCategory(category)}
              className={`inline-flex items-center gap-2 rounded-xl border px-3.5 py-2 text-xs font-medium transition sm:text-sm ${
                isSelected
                  ? 'border-accent bg-accent text-white'
                  : 'border-line bg-surface text-ink-secondary hover:border-line-strong hover:bg-elevated hover:text-ink'
              }`}
            >
              <span>{category}</span>
              <span
                className={`font-mono text-[11px] ${
                  isSelected ? 'text-white/80' : 'text-ink-muted'
                }`}
              >
                {count}
              </span>
            </button>
          );
        })}
      </div>

      {filteredProjects.length > 0 ? (
        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {filteredProjects.map((project) => {
            const hasGithub = Boolean(
              project.githubUrl && project.githubUrl.trim().length > 0
            );
            const hasLive = Boolean(
              project.liveUrl && project.liveUrl.trim().length > 0
            );

            return (
              <article
                key={project.id}
                className="group flex flex-col overflow-hidden rounded-2xl border border-line bg-surface transition duration-200 hover:-translate-y-0.5 hover:border-line-strong"
              >
                <div className="relative aspect-video overflow-hidden border-b border-line bg-elevated">
                  <ImageWithFallback
                    src={project.image}
                    fallbackSrc="/images/project-placeholder.svg"
                    alt={`${project.title} preview`}
                    className="h-full w-full object-cover transition duration-300 group-hover:scale-[1.02]"
                  />

                  <div className="absolute left-3 top-3 flex flex-wrap gap-1.5">
                    {project.featured && (
                      <span className="inline-flex items-center gap-1 rounded-md border border-accent/40 bg-canvas/85 px-2 py-0.5 font-mono text-[11px] font-medium text-accent backdrop-blur-sm">
                        <Star className="h-3 w-3" aria-hidden="true" />
                        Featured
                      </span>
                    )}
                    {project.isTemplatePlaceholder && (
                      <span className="rounded-md border border-line-strong bg-canvas/85 px-2 py-0.5 font-mono text-[11px] text-ink-secondary backdrop-blur-sm">
                        Template Sample
                      </span>
                    )}
                  </div>
                </div>

                <div className="flex flex-1 flex-col p-6">
                  <div className="mb-2 flex items-center justify-between gap-2 font-mono text-[11px] uppercase tracking-wider text-ink-muted">
                    <span>{project.category}</span>
                    <span>{project.status}</span>
                  </div>

                  <h3 className="font-display text-lg font-semibold text-ink">
                    {project.title}
                  </h3>

                  <p className="mt-2 flex-1 text-sm leading-relaxed text-ink-secondary">
                    {project.description}
                  </p>

                  {project.techStack.length > 0 && (
                    <ul className="mt-4 flex flex-wrap gap-1.5">
                      {project.techStack.map((tech) => (
                        <li
                          key={tech}
                          className="rounded-md border border-line bg-elevated px-2.5 py-1 font-mono text-[11px] text-ink-secondary"
                        >
                          {tech}
                        </li>
                      ))}
                    </ul>
                  )}

                  <div className="mt-5 flex items-center gap-3 border-t border-line pt-4">
                    {hasGithub ? (
                      <a
                        href={project.githubUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1.5 text-xs font-medium text-ink-secondary transition hover:text-ink"
                      >
                        <Github className="h-3.5 w-3.5" aria-hidden="true" />
                        <span>Source Code</span>
                      </a>
                    ) : (
                      <span className="inline-flex items-center gap-1.5 text-xs text-ink-muted">
                        <Github className="h-3.5 w-3.5" aria-hidden="true" />
                        <span>Add GitHub URL</span>
                      </span>
                    )}

                    {hasLive && (
                      <a
                        href={project.liveUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="ml-auto inline-flex items-center gap-1 text-xs font-medium text-accent transition hover:underline"
                      >
                        <span>Live Demo</span>
                        <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                      </a>
                    )}
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      ) : (
        <EmptyState
          title={
            projects.length === 0
              ? 'No projects added yet'
              : `No projects in "${selectedCategory}"`
          }
          description={
            projects.length === 0
              ? 'Add your projects inside the projects array in src/data/portfolio.ts. You can add unlimited entries with images, tech tags, and links.'
              : 'Add a project with this category in src/data/portfolio.ts or switch back to view all projects.'
          }
          icon={<FolderGit2 className="h-5 w-5" aria-hidden="true" />}
          action={
            <div className="flex flex-wrap items-center justify-center gap-2">
              {selectedCategory !== 'All' && (
                <button
                  type="button"
                  onClick={() => setSelectedCategory('All')}
                  className="rounded-lg border border-line bg-elevated px-4 py-2 text-xs font-medium text-ink transition hover:border-line-strong"
                >
                  Show All Projects
                </button>
              )}
              {onCustomize && (
                <button
                  type="button"
                  onClick={() => onCustomize('projects')}
                  className="rounded-lg bg-accent px-4 py-2 text-xs font-medium text-white transition hover:opacity-90"
                >
                  + Add Project
                </button>
              )}
            </div>
          }
        />
      )}
    </SectionShell>
  );
}
