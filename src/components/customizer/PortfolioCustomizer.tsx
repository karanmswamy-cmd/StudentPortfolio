import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import {
  Check,
  Copy,
  Download,
  Eye,
  FileJson,
  Link2,
  Plus,
  RotateCcw,
  Trash2,
  Upload,
  X,
} from 'lucide-react';
import { useEffect, useState, type ChangeEvent } from 'react';
import type {
  AchievementCategory,
  PortfolioConfig,
  ProjectCategory,
  ProjectStatus,
  ThemeMode,
} from '../../types/portfolio';
import { generatePortfolioTs } from '../../utils/exportPortfolioTs';
import { encodeConfigToShareUrl } from '../../utils/shareConfig';
import type { CustomizerTab } from './customizerTabs';

const TABS: readonly { id: CustomizerTab; label: string }[] = [
  { id: 'profile', label: 'Profile & Bio' },
  { id: 'education', label: 'Education' },
  { id: 'skills', label: 'Skills' },
  { id: 'projects', label: 'Projects' },
  { id: 'experience', label: 'Experience & Awards' },
  { id: 'contact', label: 'Certs, Contact & Theme' },
];

const PROJECT_CATEGORIES: readonly ProjectCategory[] = [
  'Web Development',
  'AI / ML',
  'App Development',
  'Engineering',
  'Other',
];

const PROJECT_STATUSES: readonly ProjectStatus[] = [
  'Completed',
  'In Progress',
  'Archived',
  'Template',
];

const ACHIEVEMENT_CATEGORIES: readonly AchievementCategory[] = [
  'Hackathon',
  'Competition',
  'Technical Event',
  'Workshop',
  'Leadership',
  'Internship',
  'Volunteering',
  'Other',
];

interface FieldProps {
  id: string;
  label: string;
  value: string;
  onChange: (value: string) => void;
  placeholder?: string;
  type?: string;
}

function Field({
  id,
  label,
  value,
  onChange,
  placeholder,
  type = 'text',
}: FieldProps) {
  return (
    <div>
      <label
        htmlFor={id}
        className="mb-1 block font-mono text-[11px] uppercase tracking-wider text-ink-muted"
      >
        {label}
      </label>
      <input
        id={id}
        type={type}
        value={value}
        onChange={(e) => onChange(e.target.value)}
        placeholder={placeholder}
        className="w-full rounded-lg border border-line bg-canvas px-3 py-2 text-sm text-ink placeholder:text-ink-muted focus:border-accent"
      />
    </div>
  );
}

interface TextAreaFieldProps {
  id: string;
  label: string;
  value: string;
  onChange: (value: string) => void;
  placeholder?: string;
  rows?: number;
}

function TextAreaField({
  id,
  label,
  value,
  onChange,
  placeholder,
  rows = 3,
}: TextAreaFieldProps) {
  return (
    <div>
      <label
        htmlFor={id}
        className="mb-1 block font-mono text-[11px] uppercase tracking-wider text-ink-muted"
      >
        {label}
      </label>
      <textarea
        id={id}
        rows={rows}
        value={value}
        onChange={(e) => onChange(e.target.value)}
        placeholder={placeholder}
        className="w-full rounded-lg border border-line bg-canvas px-3 py-2 text-sm text-ink placeholder:text-ink-muted focus:border-accent"
      />
    </div>
  );
}

interface PortfolioCustomizerProps {
  open: boolean;
  initialTab?: CustomizerTab;
  onClose: () => void;
  onPreviewPublished: () => void;
  config: PortfolioConfig;
  onChange: (nextConfig: PortfolioConfig) => void;
  onReset: () => void;
}

export function PortfolioCustomizer({
  open,
  initialTab = 'profile',
  onClose,
  onPreviewPublished,
  config,
  onChange,
  onReset,
}: PortfolioCustomizerProps) {
  const prefersReducedMotion = useReducedMotion();
  const [activeTab, setActiveTab] = useState<CustomizerTab>(initialTab);
  const [copiedTs, setCopiedTs] = useState(false);
  const [copiedShare, setCopiedShare] = useState(false);
  const [shareNote, setShareNote] = useState<string | null>(null);

  const [newCategoryName, setNewCategoryName] = useState('');
  const [skillDrafts, setSkillDrafts] = useState<Record<string, string>>({});
  const [interestInput, setInterestInput] = useState('');

  useEffect(() => {
    if (open) {
      setActiveTab(initialTab);
    }
  }, [open, initialTab]);

  useEffect(() => {
    if (!open) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [open, onClose]);

  const handleFileAsDataUrl = (
    event: ChangeEvent<HTMLInputElement>,
    onLoaded: (dataUrl: string, fileName: string) => void
  ) => {
    const file = event.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      if (typeof reader.result === 'string') {
        onLoaded(reader.result, file.name);
      }
    };
    reader.readAsDataURL(file);
    event.target.value = '';
  };

  const handleCopyTs = async () => {
    try {
      await navigator.clipboard.writeText(generatePortfolioTs(config));
      setCopiedTs(true);
      setTimeout(() => setCopiedTs(false), 2000);
    } catch {
      setCopiedTs(false);
    }
  };

  const handleDownloadTs = () => {
    const content = generatePortfolioTs(config);
    const blob = new Blob([content], { type: 'text/typescript;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = 'portfolio.ts';
    document.body.appendChild(link);
    link.click();
    link.remove();
    URL.revokeObjectURL(url);
  };

  const handleCopyShareLink = async () => {
    try {
      const { url, omittedMedia } = encodeConfigToShareUrl(config);
      await navigator.clipboard.writeText(url);
      setCopiedShare(true);
      setShareNote(
        omittedMedia
          ? 'Share link copied (uploaded local files omitted from URL; use JSON export to back up local files).'
          : 'Shareable portfolio link copied!'
      );
      setTimeout(() => setCopiedShare(false), 2500);
    } catch {
      setShareNote('Unable to copy share link in this browser context.');
    }
  };

  const handleExportJson = () => {
    const json = JSON.stringify(config, null, 2);
    const blob = new Blob([json], { type: 'application/json;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = 'student-portfolio-backup.json';
    document.body.appendChild(link);
    link.click();
    link.remove();
    URL.revokeObjectURL(url);
  };

  const handleImportJson = (event: ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      try {
        const parsed = JSON.parse(String(reader.result)) as PortfolioConfig;
        if (parsed && typeof parsed === 'object' && parsed.personal) {
          onChange(parsed);
          setShareNote('Portfolio JSON imported successfully.');
        }
      } catch {
        setShareNote('Invalid JSON file. Please select a valid portfolio backup.');
      }
    };
    reader.readAsText(file);
    event.target.value = '';
  };

  const addSkill = (categoryId: string) => {
    const draft = (skillDrafts[categoryId] ?? '').trim();
    if (!draft) return;

    onChange({
      ...config,
      skills: config.skills.map((cat) =>
        cat.id === categoryId && !cat.items.includes(draft)
          ? { ...cat, items: [...cat.items, draft] }
          : cat
      ),
    });
    setSkillDrafts((prev) => ({ ...prev, [categoryId]: '' }));
  };

  const removeSkill = (categoryId: string, skill: string) => {
    onChange({
      ...config,
      skills: config.skills.map((cat) =>
        cat.id === categoryId
          ? { ...cat, items: cat.items.filter((item) => item !== skill) }
          : cat
      ),
    });
  };

  const addCategory = () => {
    const name = newCategoryName.trim();
    if (!name) return;
    onChange({
      ...config,
      skills: [
        ...config.skills,
        { id: `cat-${Date.now()}`, category: name, items: [] },
      ],
    });
    setNewCategoryName('');
  };

  const addProject = () => {
    onChange({
      ...config,
      projects: [
        {
          id: `proj-${Date.now()}`,
          title: 'New Project',
          description: 'Describe what you built, how it works, and its impact.',
          image: '/images/project-placeholder.svg',
          techStack: ['React', 'TypeScript'],
          githubUrl: '',
          liveUrl: '',
          category: 'Web Development',
          status: 'Completed',
          featured: false,
          isTemplatePlaceholder: false,
        },
        ...config.projects,
      ],
    });
  };

  const addExperience = () => {
    onChange({
      ...config,
      experience: [
        {
          id: `exp-${Date.now()}`,
          role: 'Software Engineering Intern',
          organization: 'Organization Name',
          description: 'Describe your responsibilities and key deliverables.',
          date: 'May 2026 – Jul 2026',
          location: 'Remote',
          externalUrl: '',
        },
        ...config.experience,
      ],
    });
  };

  const addAchievement = () => {
    onChange({
      ...config,
      achievements: [
        {
          id: `ach-${Date.now()}`,
          title: 'Hackathon / Award Title',
          organization: 'Organizer Name',
          description: 'Describe what you built or achieved.',
          date: '2026',
          category: 'Hackathon',
          externalUrl: '',
        },
        ...config.achievements,
      ],
    });
  };

  const addCertification = () => {
    onChange({
      ...config,
      certifications: [
        {
          id: `cert-${Date.now()}`,
          title: 'Certification Title',
          issuer: 'Issuing Organization',
          date: '2026',
          image: '',
          credentialUrl: '',
        },
        ...config.certifications,
      ],
    });
  };

  return (
    <AnimatePresence>
      {open && (
        <div className="fixed inset-0 z-50 flex justify-end">
          <motion.div
            initial={prefersReducedMotion ? false : { opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={prefersReducedMotion ? undefined : { opacity: 0 }}
            onClick={onClose}
            className="fixed inset-0 bg-black/60 backdrop-blur-sm"
            aria-hidden="true"
          />

          <motion.aside
            role="dialog"
            aria-modal="true"
            aria-label="Customize Portfolio"
            initial={prefersReducedMotion ? false : { x: '100%' }}
            animate={{ x: 0 }}
            exit={prefersReducedMotion ? undefined : { x: '100%' }}
            transition={{ type: 'spring', damping: 32, stiffness: 320 }}
            className="relative z-10 flex h-full w-full max-w-2xl flex-col border-l border-line bg-surface shadow-2xl"
          >
            <div className="flex items-center justify-between border-b border-line px-5 py-4">
              <div>
                <h2 className="font-display text-lg font-semibold text-ink">
                  Customize Portfolio
                </h2>
                <p className="text-xs text-ink-muted">
                  Enter your details live — saved automatically in this browser.
                </p>
              </div>
              <button
                type="button"
                onClick={onClose}
                aria-label="Close customizer"
                className="inline-flex h-8 w-8 items-center justify-center rounded-lg border border-line bg-elevated text-ink-secondary hover:text-ink"
              >
                <X className="h-4 w-4" aria-hidden="true" />
              </button>
            </div>

            <div className="flex flex-wrap gap-1.5 border-b border-line bg-canvas/50 px-5 py-3">
              {TABS.map((tab) => {
                const active = activeTab === tab.id;
                return (
                  <button
                    key={tab.id}
                    type="button"
                    onClick={() => setActiveTab(tab.id)}
                    className={`rounded-lg px-2.5 py-1.5 text-xs font-medium transition ${
                      active
                        ? 'bg-accent text-white'
                        : 'border border-line bg-surface text-ink-secondary hover:text-ink'
                    }`}
                  >
                    {tab.label}
                  </button>
                );
              })}
            </div>

            <div className="flex-1 space-y-5 overflow-y-auto p-5">
              {activeTab === 'profile' && (
                <div className="space-y-4">
                  <div className="grid gap-4 sm:grid-cols-2">
                    <Field
                      id="cust-fullname"
                      label="Full Name"
                      value={config.personal.fullName}
                      placeholder="Your Full Name"
                      onChange={(fullName) =>
                        onChange({
                          ...config,
                          personal: { ...config.personal, fullName },
                          seo: {
                            ...config.seo,
                            title: `${fullName || 'Student'} — Developer Portfolio`,
                          },
                        })
                      }
                    />
                    <Field
                      id="cust-brand"
                      label="Navbar Brand Mark"
                      value={config.personal.brandMark}
                      placeholder="yourname."
                      onChange={(brandMark) =>
                        onChange({
                          ...config,
                          personal: { ...config.personal, brandMark },
                        })
                      }
                    />
                  </div>

                  <div className="grid gap-4 sm:grid-cols-2">
                    <Field
                      id="cust-title"
                      label="Professional Title"
                      value={config.personal.title}
                      placeholder="CS Student & Software Engineer"
                      onChange={(title) =>
                        onChange({
                          ...config,
                          personal: { ...config.personal, title },
                        })
                      }
                    />
                    <Field
                      id="cust-location"
                      label="Location"
                      value={config.personal.location ?? ''}
                      placeholder="City, Country"
                      onChange={(location) =>
                        onChange({
                          ...config,
                          personal: { ...config.personal, location },
                        })
                      }
                    />
                  </div>

                  <Field
                    id="cust-badge"
                    label="Availability Status Pill"
                    value={config.hero.availabilityBadge ?? ''}
                    placeholder="Open to Summer 2027 Internships"
                    onChange={(availabilityBadge) =>
                      onChange({
                        ...config,
                        hero: { ...config.hero, availabilityBadge },
                      })
                    }
                  />

                  <Field
                    id="cust-headline"
                    label="Hero Headline"
                    value={config.hero.headline}
                    onChange={(headline) =>
                      onChange({
                        ...config,
                        hero: { ...config.hero, headline },
                      })
                    }
                  />

                  <TextAreaField
                    id="cust-intro"
                    label="Hero Short Introduction"
                    value={config.hero.intro}
                    rows={2}
                    onChange={(intro) =>
                      onChange({
                        ...config,
                        hero: { ...config.hero, intro },
                      })
                    }
                  />

                  <div className="grid gap-3 sm:grid-cols-12 sm:items-end">
                    <div className="sm:col-span-8">
                      <Field
                        id="cust-photo"
                        label="Profile Image URL / Path"
                        value={config.personal.profileImage ?? ''}
                        placeholder="/images/profile.jpg"
                        onChange={(profileImage) =>
                          onChange({
                            ...config,
                            personal: { ...config.personal, profileImage },
                          })
                        }
                      />
                    </div>
                    <div className="sm:col-span-4">
                      <label className="inline-flex w-full cursor-pointer items-center justify-center gap-1.5 rounded-lg border border-line bg-elevated px-3 py-2 text-xs font-medium text-ink transition hover:border-line-strong">
                        <Upload className="h-3.5 w-3.5" aria-hidden="true" />
                        <span>Upload Photo</span>
                        <input
                          type="file"
                          accept="image/*"
                          className="sr-only"
                          onChange={(e) =>
                            handleFileAsDataUrl(e, (dataUrl) =>
                              onChange({
                                ...config,
                                personal: {
                                  ...config.personal,
                                  profileImage: dataUrl,
                                },
                              })
                            )
                          }
                        />
                      </label>
                    </div>
                  </div>

                  <TextAreaField
                    id="cust-bio"
                    label="About Biography (separate paragraphs with a blank line)"
                    value={config.about.bioParagraphs.join('\n\n')}
                    rows={4}
                    onChange={(val) =>
                      onChange({
                        ...config,
                        about: {
                          ...config.about,
                          bioParagraphs: val
                            .split(/\n\s*\n/)
                            .map((p) => p.trim())
                            .filter(Boolean),
                        },
                      })
                    }
                  />

                  <div>
                    <label
                      htmlFor="cust-interest-input"
                      className="mb-1 block font-mono text-[11px] uppercase tracking-wider text-ink-muted"
                    >
                      Interests
                    </label>
                    <div className="flex gap-2">
                      <input
                        id="cust-interest-input"
                        type="text"
                        value={interestInput}
                        onChange={(e) => setInterestInput(e.target.value)}
                        onKeyDown={(e) => {
                          if (e.key === 'Enter') {
                            e.preventDefault();
                            const trimmed = interestInput.trim();
                            if (trimmed) {
                              onChange({
                                ...config,
                                about: {
                                  ...config.about,
                                  interests: [...config.about.interests, trimmed],
                                },
                              });
                              setInterestInput('');
                            }
                          }
                        }}
                        placeholder="e.g., Full-Stack Systems"
                        className="flex-1 rounded-lg border border-line bg-canvas px-3 py-2 text-sm text-ink"
                      />
                      <button
                        type="button"
                        onClick={() => {
                          const trimmed = interestInput.trim();
                          if (!trimmed) return;
                          onChange({
                            ...config,
                            about: {
                              ...config.about,
                              interests: [...config.about.interests, trimmed],
                            },
                          });
                          setInterestInput('');
                        }}
                        className="rounded-lg bg-accent px-3 py-2 text-xs font-medium text-white"
                      >
                        Add
                      </button>
                    </div>
                    {config.about.interests.length > 0 && (
                      <div className="mt-2 flex flex-wrap gap-1.5">
                        {config.about.interests.map((interest) => (
                          <span
                            key={interest}
                            className="inline-flex items-center gap-1 rounded-md border border-line bg-elevated px-2.5 py-1 text-xs text-ink"
                          >
                            {interest}
                            <button
                              type="button"
                              aria-label={`Remove ${interest}`}
                              onClick={() =>
                                onChange({
                                  ...config,
                                  about: {
                                    ...config.about,
                                    interests: config.about.interests.filter(
                                      (item) => item !== interest
                                    ),
                                  },
                                })
                              }
                              className="text-ink-muted hover:text-ink"
                            >
                              <X className="h-3 w-3" aria-hidden="true" />
                            </button>
                          </span>
                        ))}
                      </div>
                    )}
                  </div>
                </div>
              )}

              {activeTab === 'education' && (
                <div className="space-y-4">
                  <Field
                    id="cust-degree"
                    label="Degree"
                    value={config.education.degree ?? ''}
                    placeholder="e.g., B.Tech in Computer Science & Engineering"
                    onChange={(degree) =>
                      onChange({
                        ...config,
                        education: { ...config.education, degree },
                      })
                    }
                  />
                  <Field
                    id="cust-dept"
                    label="Department"
                    value={config.education.department ?? ''}
                    placeholder="e.g., School of Engineering"
                    onChange={(department) =>
                      onChange({
                        ...config,
                        education: { ...config.education, department },
                      })
                    }
                  />
                  <Field
                    id="cust-college"
                    label="College / University"
                    value={config.education.college ?? ''}
                    placeholder="Your University Name"
                    onChange={(college) =>
                      onChange({
                        ...config,
                        education: { ...config.education, college },
                      })
                    }
                  />
                  <div className="grid gap-4 sm:grid-cols-2">
                    <Field
                      id="cust-grad"
                      label="Graduation Year"
                      value={config.education.graduationYear ?? ''}
                      placeholder="e.g., 2027"
                      onChange={(graduationYear) =>
                        onChange({
                          ...config,
                          education: { ...config.education, graduationYear },
                        })
                      }
                    />
                    <Field
                      id="cust-cgpa"
                      label="CGPA / GPA (optional)"
                      value={config.education.cgpa ?? ''}
                      placeholder="e.g., 8.9 / 10"
                      onChange={(cgpa) =>
                        onChange({
                          ...config,
                          education: { ...config.education, cgpa },
                        })
                      }
                    />
                  </div>
                </div>
              )}

              {activeTab === 'skills' && (
                <div className="space-y-4">
                  <div className="flex gap-2">
                    <input
                      type="text"
                      aria-label="New skill category name"
                      value={newCategoryName}
                      onChange={(e) => setNewCategoryName(e.target.value)}
                      placeholder="Add new skill category..."
                      className="flex-1 rounded-lg border border-line bg-canvas px-3 py-2 text-sm text-ink"
                    />
                    <button
                      type="button"
                      onClick={addCategory}
                      className="inline-flex items-center gap-1 rounded-lg bg-accent px-3 py-2 text-xs font-medium text-white"
                    >
                      <Plus className="h-3.5 w-3.5" aria-hidden="true" />
                      <span>Category</span>
                    </button>
                  </div>

                  {config.skills.map((cat) => (
                    <div
                      key={cat.id}
                      className="space-y-3 rounded-xl border border-line bg-canvas/60 p-4"
                    >
                      <div className="flex items-center justify-between gap-2">
                        <input
                          type="text"
                          aria-label={`Category name for ${cat.category}`}
                          value={cat.category}
                          onChange={(e) =>
                            onChange({
                              ...config,
                              skills: config.skills.map((c) =>
                                c.id === cat.id
                                  ? { ...c, category: e.target.value }
                                  : c
                              ),
                            })
                          }
                          className="flex-1 rounded-md border border-line bg-surface px-2.5 py-1 text-sm font-medium text-ink"
                        />
                        <button
                          type="button"
                          onClick={() =>
                            onChange({
                              ...config,
                              skills: config.skills.filter(
                                (c) => c.id !== cat.id
                              ),
                            })
                          }
                          aria-label={`Delete ${cat.category}`}
                          className="inline-flex h-8 w-8 items-center justify-center rounded-lg border border-line text-ink-muted hover:text-red-400"
                        >
                          <Trash2 className="h-3.5 w-3.5" aria-hidden="true" />
                        </button>
                      </div>

                      <div className="flex gap-2">
                        <input
                          type="text"
                          aria-label={`Add skill to ${cat.category}`}
                          value={skillDrafts[cat.id] ?? ''}
                          onChange={(e) =>
                            setSkillDrafts((prev) => ({
                              ...prev,
                              [cat.id]: e.target.value,
                            }))
                          }
                          onKeyDown={(e) => {
                            if (e.key === 'Enter') {
                              e.preventDefault();
                              addSkill(cat.id);
                            }
                          }}
                          placeholder={`Add skill to ${cat.category}...`}
                          className="flex-1 rounded-lg border border-line bg-surface px-3 py-1.5 text-xs text-ink"
                        />
                        <button
                          type="button"
                          onClick={() => addSkill(cat.id)}
                          className="rounded-lg border border-line bg-elevated px-3 py-1.5 text-xs font-medium text-ink hover:border-line-strong"
                        >
                          Add
                        </button>
                      </div>

                      {cat.items.length > 0 && (
                        <div className="flex flex-wrap gap-1.5">
                          {cat.items.map((skill) => (
                            <span
                              key={skill}
                              className="inline-flex items-center gap-1 rounded-md border border-line bg-surface px-2.5 py-1 text-xs text-ink-secondary"
                            >
                              {skill}
                              <button
                                type="button"
                                aria-label={`Remove ${skill}`}
                                onClick={() => removeSkill(cat.id, skill)}
                                className="text-ink-muted hover:text-ink"
                              >
                                <X className="h-3 w-3" aria-hidden="true" />
                              </button>
                            </span>
                          ))}
                        </div>
                      )}
                    </div>
                  ))}
                </div>
              )}

              {activeTab === 'projects' && (
                <div className="space-y-4">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <button
                      type="button"
                      onClick={addProject}
                      className="inline-flex items-center gap-1.5 rounded-lg bg-accent px-3.5 py-2 text-xs font-medium text-white"
                    >
                      <Plus className="h-3.5 w-3.5" aria-hidden="true" />
                      <span>Add Project</span>
                    </button>

                    {config.projects.some((p) => p.isTemplatePlaceholder) && (
                      <button
                        type="button"
                        onClick={() =>
                          onChange({
                            ...config,
                            projects: config.projects.filter(
                              (p) => !p.isTemplatePlaceholder
                            ),
                          })
                        }
                        className="rounded-lg border border-line bg-elevated px-3 py-2 text-xs text-ink-secondary hover:text-ink"
                      >
                        Clear Template Samples
                      </button>
                    )}
                  </div>

                  {config.projects.map((project, index) => (
                    <div
                      key={project.id}
                      className="space-y-3 rounded-xl border border-line bg-canvas/60 p-4"
                    >
                      <div className="flex items-center justify-between gap-2">
                        <span className="font-mono text-xs text-ink-muted">
                          Project #{index + 1}
                        </span>
                        <button
                          type="button"
                          onClick={() =>
                            onChange({
                              ...config,
                              projects: config.projects.filter(
                                (p) => p.id !== project.id
                              ),
                            })
                          }
                          aria-label={`Remove ${project.title}`}
                          className="inline-flex items-center gap-1 text-xs text-ink-muted hover:text-red-400"
                        >
                          <Trash2 className="h-3.5 w-3.5" aria-hidden="true" />
                          <span>Remove</span>
                        </button>
                      </div>

                      <Field
                        id={`proj-title-${project.id}`}
                        label="Title"
                        value={project.title}
                        onChange={(title) =>
                          onChange({
                            ...config,
                            projects: config.projects.map((p) =>
                              p.id === project.id
                                ? { ...p, title, isTemplatePlaceholder: false }
                                : p
                            ),
                          })
                        }
                      />

                      <div className="grid gap-3 sm:grid-cols-2">
                        <div>
                          <label
                            htmlFor={`proj-cat-${project.id}`}
                            className="mb-1 block font-mono text-[11px] uppercase tracking-wider text-ink-muted"
                          >
                            Category
                          </label>
                          <select
                            id={`proj-cat-${project.id}`}
                            value={project.category}
                            onChange={(e) =>
                              onChange({
                                ...config,
                                projects: config.projects.map((p) =>
                                  p.id === project.id
                                    ? {
                                        ...p,
                                        category: e.target
                                          .value as ProjectCategory,
                                      }
                                    : p
                                ),
                              })
                            }
                            className="w-full rounded-lg border border-line bg-canvas px-3 py-2 text-sm text-ink"
                          >
                            {PROJECT_CATEGORIES.map((cat) => (
                              <option key={cat} value={cat}>
                                {cat}
                              </option>
                            ))}
                          </select>
                        </div>

                        <div>
                          <label
                            htmlFor={`proj-status-${project.id}`}
                            className="mb-1 block font-mono text-[11px] uppercase tracking-wider text-ink-muted"
                          >
                            Status
                          </label>
                          <select
                            id={`proj-status-${project.id}`}
                            value={project.status}
                            onChange={(e) =>
                              onChange({
                                ...config,
                                projects: config.projects.map((p) =>
                                  p.id === project.id
                                    ? {
                                        ...p,
                                        status: e.target.value as ProjectStatus,
                                      }
                                    : p
                                ),
                              })
                            }
                            className="w-full rounded-lg border border-line bg-canvas px-3 py-2 text-sm text-ink"
                          >
                            {PROJECT_STATUSES.map((status) => (
                              <option key={status} value={status}>
                                {status}
                              </option>
                            ))}
                          </select>
                        </div>
                      </div>

                      <TextAreaField
                        id={`proj-desc-${project.id}`}
                        label="Description"
                        rows={2}
                        value={project.description}
                        onChange={(description) =>
                          onChange({
                            ...config,
                            projects: config.projects.map((p) =>
                              p.id === project.id
                                ? {
                                    ...p,
                                    description,
                                    isTemplatePlaceholder: false,
                                  }
                                : p
                            ),
                          })
                        }
                      />

                      <Field
                        id={`proj-tech-${project.id}`}
                        label="Tech Stack (comma separated)"
                        value={project.techStack.join(', ')}
                        onChange={(val) =>
                          onChange({
                            ...config,
                            projects: config.projects.map((p) =>
                              p.id === project.id
                                ? {
                                    ...p,
                                    techStack: val
                                      .split(',')
                                      .map((s) => s.trim())
                                      .filter(Boolean),
                                  }
                                : p
                            ),
                          })
                        }
                      />

                      <div className="grid gap-3 sm:grid-cols-2">
                        <Field
                          id={`proj-gh-${project.id}`}
                          label="GitHub URL"
                          value={project.githubUrl ?? ''}
                          placeholder="https://github.com/..."
                          onChange={(githubUrl) =>
                            onChange({
                              ...config,
                              projects: config.projects.map((p) =>
                                p.id === project.id ? { ...p, githubUrl } : p
                              ),
                            })
                          }
                        />
                        <Field
                          id={`proj-live-${project.id}`}
                          label="Live Demo URL"
                          value={project.liveUrl ?? ''}
                          placeholder="https://..."
                          onChange={(liveUrl) =>
                            onChange({
                              ...config,
                              projects: config.projects.map((p) =>
                                p.id === project.id ? { ...p, liveUrl } : p
                              ),
                            })
                          }
                        />
                      </div>

                      <div className="flex flex-wrap items-center justify-between gap-3">
                        <label className="inline-flex items-center gap-2 text-xs text-ink-secondary">
                          <input
                            type="checkbox"
                            checked={Boolean(project.featured)}
                            onChange={(e) =>
                              onChange({
                                ...config,
                                projects: config.projects.map((p) =>
                                  p.id === project.id
                                    ? { ...p, featured: e.target.checked }
                                    : p
                                ),
                              })
                            }
                          />
                          Featured Project
                        </label>

                        <label className="inline-flex cursor-pointer items-center gap-1.5 rounded-lg border border-line bg-elevated px-2.5 py-1.5 text-xs text-ink">
                          <Upload className="h-3.5 w-3.5" aria-hidden="true" />
                          <span>Upload Screenshot</span>
                          <input
                            type="file"
                            accept="image/*"
                            className="sr-only"
                            onChange={(e) =>
                              handleFileAsDataUrl(e, (dataUrl) =>
                                onChange({
                                  ...config,
                                  projects: config.projects.map((p) =>
                                    p.id === project.id
                                      ? { ...p, image: dataUrl }
                                      : p
                                  ),
                                })
                              )
                            }
                          />
                        </label>
                      </div>
                    </div>
                  ))}
                </div>
              )}

              {activeTab === 'experience' && (
                <div className="space-y-6">
                  <div className="space-y-3">
                    <div className="flex items-center justify-between">
                      <h3 className="font-display text-sm font-semibold text-ink">
                        Experience &amp; Internships
                      </h3>
                      <button
                        type="button"
                        onClick={addExperience}
                        className="inline-flex items-center gap-1 rounded-lg bg-accent px-3 py-1.5 text-xs font-medium text-white"
                      >
                        <Plus className="h-3.5 w-3.5" aria-hidden="true" />
                        <span>Add Experience</span>
                      </button>
                    </div>

                    {config.experience.map((exp) => (
                      <div
                        key={exp.id}
                        className="space-y-3 rounded-xl border border-line bg-canvas/60 p-4"
                      >
                        <div className="flex justify-end">
                          <button
                            type="button"
                            onClick={() =>
                              onChange({
                                ...config,
                                experience: config.experience.filter(
                                  (item) => item.id !== exp.id
                                ),
                              })
                            }
                            className="inline-flex items-center gap-1 text-xs text-ink-muted hover:text-red-400"
                          >
                            <Trash2 className="h-3.5 w-3.5" aria-hidden="true" />
                            <span>Remove</span>
                          </button>
                        </div>
                        <div className="grid gap-3 sm:grid-cols-2">
                          <Field
                            id={`exp-role-${exp.id}`}
                            label="Role"
                            value={exp.role}
                            onChange={(role) =>
                              onChange({
                                ...config,
                                experience: config.experience.map((item) =>
                                  item.id === exp.id ? { ...item, role } : item
                                ),
                              })
                            }
                          />
                          <Field
                            id={`exp-org-${exp.id}`}
                            label="Organization"
                            value={exp.organization}
                            onChange={(organization) =>
                              onChange({
                                ...config,
                                experience: config.experience.map((item) =>
                                  item.id === exp.id
                                    ? { ...item, organization }
                                    : item
                                ),
                              })
                            }
                          />
                        </div>
                        <div className="grid gap-3 sm:grid-cols-2">
                          <Field
                            id={`exp-date-${exp.id}`}
                            label="Date / Duration"
                            value={exp.date}
                            onChange={(date) =>
                              onChange({
                                ...config,
                                experience: config.experience.map((item) =>
                                  item.id === exp.id ? { ...item, date } : item
                                ),
                              })
                            }
                          />
                          <Field
                            id={`exp-loc-${exp.id}`}
                            label="Location"
                            value={exp.location ?? ''}
                            onChange={(location) =>
                              onChange({
                                ...config,
                                experience: config.experience.map((item) =>
                                  item.id === exp.id
                                    ? { ...item, location }
                                    : item
                                ),
                              })
                            }
                          />
                        </div>
                        <TextAreaField
                          id={`exp-desc-${exp.id}`}
                          label="Description"
                          rows={2}
                          value={exp.description}
                          onChange={(description) =>
                            onChange({
                              ...config,
                              experience: config.experience.map((item) =>
                                item.id === exp.id
                                  ? { ...item, description }
                                  : item
                              ),
                            })
                          }
                        />
                      </div>
                    ))}
                  </div>

                  <div className="space-y-3 border-t border-line pt-5">
                    <div className="flex items-center justify-between">
                      <h3 className="font-display text-sm font-semibold text-ink">
                        Achievements &amp; Hackathons
                      </h3>
                      <button
                        type="button"
                        onClick={addAchievement}
                        className="inline-flex items-center gap-1 rounded-lg bg-accent px-3 py-1.5 text-xs font-medium text-white"
                      >
                        <Plus className="h-3.5 w-3.5" aria-hidden="true" />
                        <span>Add Achievement</span>
                      </button>
                    </div>

                    {config.achievements.map((ach) => (
                      <div
                        key={ach.id}
                        className="space-y-3 rounded-xl border border-line bg-canvas/60 p-4"
                      >
                        <div className="flex justify-end">
                          <button
                            type="button"
                            onClick={() =>
                              onChange({
                                ...config,
                                achievements: config.achievements.filter(
                                  (item) => item.id !== ach.id
                                ),
                              })
                            }
                            className="inline-flex items-center gap-1 text-xs text-ink-muted hover:text-red-400"
                          >
                            <Trash2 className="h-3.5 w-3.5" aria-hidden="true" />
                            <span>Remove</span>
                          </button>
                        </div>
                        <div className="grid gap-3 sm:grid-cols-2">
                          <Field
                            id={`ach-title-${ach.id}`}
                            label="Title"
                            value={ach.title}
                            onChange={(title) =>
                              onChange({
                                ...config,
                                achievements: config.achievements.map((item) =>
                                  item.id === ach.id ? { ...item, title } : item
                                ),
                              })
                            }
                          />
                          <Field
                            id={`ach-org-${ach.id}`}
                            label="Organization"
                            value={ach.organization}
                            onChange={(organization) =>
                              onChange({
                                ...config,
                                achievements: config.achievements.map((item) =>
                                  item.id === ach.id
                                    ? { ...item, organization }
                                    : item
                                ),
                              })
                            }
                          />
                        </div>
                        <div className="grid gap-3 sm:grid-cols-2">
                          <div>
                            <label
                              htmlFor={`ach-cat-${ach.id}`}
                              className="mb-1 block font-mono text-[11px] uppercase tracking-wider text-ink-muted"
                            >
                              Category
                            </label>
                            <select
                              id={`ach-cat-${ach.id}`}
                              value={ach.category}
                              onChange={(e) =>
                                onChange({
                                  ...config,
                                  achievements: config.achievements.map((item) =>
                                    item.id === ach.id
                                      ? {
                                          ...item,
                                          category: e.target
                                            .value as AchievementCategory,
                                        }
                                      : item
                                  ),
                                })
                              }
                              className="w-full rounded-lg border border-line bg-canvas px-3 py-2 text-sm text-ink"
                            >
                              {ACHIEVEMENT_CATEGORIES.map((c) => (
                                <option key={c} value={c}>
                                  {c}
                                </option>
                              ))}
                            </select>
                          </div>
                          <Field
                            id={`ach-date-${ach.id}`}
                            label="Date"
                            value={ach.date}
                            onChange={(date) =>
                              onChange({
                                ...config,
                                achievements: config.achievements.map((item) =>
                                  item.id === ach.id ? { ...item, date } : item
                                ),
                              })
                            }
                          />
                        </div>
                        <TextAreaField
                          id={`ach-desc-${ach.id}`}
                          label="Description"
                          rows={2}
                          value={ach.description}
                          onChange={(description) =>
                            onChange({
                              ...config,
                              achievements: config.achievements.map((item) =>
                                item.id === ach.id
                                  ? { ...item, description }
                                  : item
                              ),
                            })
                          }
                        />
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {activeTab === 'contact' && (
                <div className="space-y-6">
                  <div className="space-y-4">
                    <h3 className="font-display text-sm font-semibold text-ink">
                      Contact &amp; Social Profiles
                    </h3>
                    <Field
                      id="cust-email"
                      label="Email Address"
                      type="email"
                      value={config.contact.email}
                      placeholder="you@example.com"
                      onChange={(email) =>
                        onChange({
                          ...config,
                          contact: { ...config.contact, email },
                        })
                      }
                    />
                    <TextAreaField
                      id="cust-closing"
                      label="Closing Statement"
                      rows={2}
                      value={config.contact.closingStatement}
                      onChange={(closingStatement) =>
                        onChange({
                          ...config,
                          contact: { ...config.contact, closingStatement },
                        })
                      }
                    />

                    <div className="grid gap-3 sm:grid-cols-2">
                      {config.socialLinks.map((social) => (
                        <Field
                          key={social.platform}
                          id={`social-${social.platform}`}
                          label={`${social.label} URL`}
                          value={social.url}
                          placeholder={`https://${social.platform}.com/...`}
                          onChange={(url) =>
                            onChange({
                              ...config,
                              socialLinks: config.socialLinks.map((item) =>
                                item.platform === social.platform
                                  ? { ...item, url }
                                  : item
                              ),
                            })
                          }
                        />
                      ))}
                    </div>
                  </div>

                  <div className="space-y-3 border-t border-line pt-5">
                    <h3 className="font-display text-sm font-semibold text-ink">
                      Resume &amp; Theme Appearance
                    </h3>

                    <div className="grid gap-3 sm:grid-cols-12 sm:items-end">
                      <div className="sm:col-span-8">
                        <Field
                          id="cust-resume-url"
                          label="Resume PDF URL / Path"
                          value={config.resume.fileUrl}
                          placeholder="/resume.pdf"
                          onChange={(fileUrl) =>
                            onChange({
                              ...config,
                              resume: { ...config.resume, fileUrl },
                            })
                          }
                        />
                      </div>
                      <div className="sm:col-span-4">
                        <label className="inline-flex w-full cursor-pointer items-center justify-center gap-1.5 rounded-lg border border-line bg-elevated px-3 py-2 text-xs font-medium text-ink transition hover:border-line-strong">
                          <Upload className="h-3.5 w-3.5" aria-hidden="true" />
                          <span>Upload PDF</span>
                          <input
                            type="file"
                            accept="application/pdf"
                            className="sr-only"
                            onChange={(e) =>
                              handleFileAsDataUrl(e, (dataUrl, fileName) =>
                                onChange({
                                  ...config,
                                  resume: { fileUrl: dataUrl, fileName },
                                })
                              )
                            }
                          />
                        </label>
                      </div>
                    </div>

                    <div className="grid gap-4 sm:grid-cols-2">
                      <div>
                        <label
                          htmlFor="cust-accent"
                          className="mb-1 block font-mono text-[11px] uppercase tracking-wider text-ink-muted"
                        >
                          Accent Color
                        </label>
                        <div className="flex items-center gap-2">
                          <input
                            id="cust-accent"
                            type="color"
                            value={config.appearance.accentColor}
                            onChange={(e) =>
                              onChange({
                                ...config,
                                appearance: {
                                  ...config.appearance,
                                  accentColor: e.target.value,
                                },
                              })
                            }
                            className="h-9 w-12 cursor-pointer rounded border border-line bg-canvas p-0.5"
                          />
                          <span className="font-mono text-xs text-ink-secondary">
                            {config.appearance.accentColor}
                          </span>
                        </div>
                      </div>

                      <div>
                        <label
                          htmlFor="cust-default-theme"
                          className="mb-1 block font-mono text-[11px] uppercase tracking-wider text-ink-muted"
                        >
                          Default Theme
                        </label>
                        <select
                          id="cust-default-theme"
                          value={config.appearance.defaultTheme}
                          onChange={(e) =>
                            onChange({
                              ...config,
                              appearance: {
                                ...config.appearance,
                                defaultTheme: e.target.value as ThemeMode,
                              },
                            })
                          }
                          className="w-full rounded-lg border border-line bg-canvas px-3 py-2 text-sm text-ink"
                        >
                          <option value="dark">Dark (Default)</option>
                          <option value="light">Light</option>
                        </select>
                      </div>
                    </div>
                  </div>

                  <div className="space-y-3 border-t border-line pt-5">
                    <div className="flex items-center justify-between">
                      <h3 className="font-display text-sm font-semibold text-ink">
                        Certifications
                      </h3>
                      <button
                        type="button"
                        onClick={addCertification}
                        className="inline-flex items-center gap-1 rounded-lg bg-accent px-3 py-1.5 text-xs font-medium text-white"
                      >
                        <Plus className="h-3.5 w-3.5" aria-hidden="true" />
                        <span>Add Certificate</span>
                      </button>
                    </div>

                    {config.certifications.map((cert) => (
                      <div
                        key={cert.id}
                        className="space-y-3 rounded-xl border border-line bg-canvas/60 p-4"
                      >
                        <div className="flex justify-end">
                          <button
                            type="button"
                            onClick={() =>
                              onChange({
                                ...config,
                                certifications: config.certifications.filter(
                                  (item) => item.id !== cert.id
                                ),
                              })
                            }
                            className="inline-flex items-center gap-1 text-xs text-ink-muted hover:text-red-400"
                          >
                            <Trash2 className="h-3.5 w-3.5" aria-hidden="true" />
                            <span>Remove</span>
                          </button>
                        </div>
                        <div className="grid gap-3 sm:grid-cols-2">
                          <Field
                            id={`cert-title-${cert.id}`}
                            label="Title"
                            value={cert.title}
                            onChange={(title) =>
                              onChange({
                                ...config,
                                certifications: config.certifications.map(
                                  (item) =>
                                    item.id === cert.id
                                      ? { ...item, title }
                                      : item
                                ),
                              })
                            }
                          />
                          <Field
                            id={`cert-issuer-${cert.id}`}
                            label="Issuer"
                            value={cert.issuer}
                            onChange={(issuer) =>
                              onChange({
                                ...config,
                                certifications: config.certifications.map(
                                  (item) =>
                                    item.id === cert.id
                                      ? { ...item, issuer }
                                      : item
                                ),
                              })
                            }
                          />
                        </div>
                        <div className="grid gap-3 sm:grid-cols-2">
                          <Field
                            id={`cert-date-${cert.id}`}
                            label="Completion Date"
                            value={cert.date}
                            onChange={(date) =>
                              onChange({
                                ...config,
                                certifications: config.certifications.map(
                                  (item) =>
                                    item.id === cert.id
                                      ? { ...item, date }
                                      : item
                                ),
                              })
                            }
                          />
                          <Field
                            id={`cert-url-${cert.id}`}
                            label="Credential URL"
                            value={cert.credentialUrl ?? ''}
                            onChange={(credentialUrl) =>
                              onChange({
                                ...config,
                                certifications: config.certifications.map(
                                  (item) =>
                                    item.id === cert.id
                                      ? { ...item, credentialUrl }
                                      : item
                                ),
                              })
                            }
                          />
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              )}
            </div>

            <div className="space-y-2.5 border-t border-line bg-canvas/80 px-5 py-3.5">
              {shareNote && (
                <p role="status" className="text-[11px] text-accent">
                  {shareNote}
                </p>
              )}

              <div className="flex flex-wrap items-center justify-between gap-2">
                <div className="flex flex-wrap items-center gap-1.5">
                  <button
                    type="button"
                    onClick={onReset}
                    className="inline-flex items-center gap-1.5 rounded-lg border border-line bg-surface px-2.5 py-1.5 text-xs font-medium text-ink-secondary transition hover:text-ink"
                  >
                    <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
                    <span>Reset</span>
                  </button>

                  <button
                    type="button"
                    onClick={onPreviewPublished}
                    className="inline-flex items-center gap-1.5 rounded-lg border border-line bg-surface px-2.5 py-1.5 text-xs font-medium text-ink transition hover:border-line-strong"
                  >
                    <Eye className="h-3.5 w-3.5" aria-hidden="true" />
                    <span>Preview</span>
                  </button>

                  <button
                    type="button"
                    onClick={handleExportJson}
                    className="inline-flex items-center gap-1.5 rounded-lg border border-line bg-surface px-2.5 py-1.5 text-xs font-medium text-ink transition hover:border-line-strong"
                  >
                    <FileJson className="h-3.5 w-3.5" aria-hidden="true" />
                    <span>Export JSON</span>
                  </button>

                  <label className="inline-flex cursor-pointer items-center gap-1.5 rounded-lg border border-line bg-surface px-2.5 py-1.5 text-xs font-medium text-ink transition hover:border-line-strong">
                    <Upload className="h-3.5 w-3.5" aria-hidden="true" />
                    <span>Import JSON</span>
                    <input
                      type="file"
                      accept="application/json"
                      className="sr-only"
                      onChange={handleImportJson}
                    />
                  </label>
                </div>

                <div className="flex flex-wrap items-center gap-1.5">
                  <button
                    type="button"
                    onClick={handleCopyShareLink}
                    className="inline-flex items-center gap-1.5 rounded-lg border border-line bg-surface px-2.5 py-1.5 text-xs font-medium text-ink transition hover:border-line-strong"
                  >
                    {copiedShare ? (
                      <>
                        <Check
                          className="h-3.5 w-3.5 text-accent"
                          aria-hidden="true"
                        />
                        <span>Link Copied</span>
                      </>
                    ) : (
                      <>
                        <Link2 className="h-3.5 w-3.5" aria-hidden="true" />
                        <span>Share Link</span>
                      </>
                    )}
                  </button>

                  <button
                    type="button"
                    onClick={handleCopyTs}
                    className="inline-flex items-center gap-1.5 rounded-lg border border-line bg-surface px-2.5 py-1.5 text-xs font-medium text-ink transition hover:border-line-strong"
                  >
                    {copiedTs ? (
                      <>
                        <Check
                          className="h-3.5 w-3.5 text-accent"
                          aria-hidden="true"
                        />
                        <span>Copied .ts</span>
                      </>
                    ) : (
                      <>
                        <Copy className="h-3.5 w-3.5" aria-hidden="true" />
                        <span>Copy .ts</span>
                      </>
                    )}
                  </button>

                  <button
                    type="button"
                    onClick={handleDownloadTs}
                    className="inline-flex items-center gap-1.5 rounded-lg bg-accent px-3 py-1.5 text-xs font-medium text-white transition hover:opacity-90"
                  >
                    <Download className="h-3.5 w-3.5" aria-hidden="true" />
                    <span>Download .ts</span>
                  </button>
                </div>
              </div>
            </div>
          </motion.aside>
        </div>
      )}
    </AnimatePresence>
  );
}
