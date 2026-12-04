import {
  ArrowUpRight,
  Check,
  Copy,
  Mail,
  Send,
} from 'lucide-react';
import { useState, type FormEvent } from 'react';
import type { ContactConfig, SocialLink } from '../../types/portfolio';
import type { CustomizerTab } from '../customizer/customizerTabs';
import { SectionEditButton } from '../ui/SectionEditButton';
import { SectionShell } from '../ui/SectionShell';
import { SocialIcon } from '../ui/SocialIcon';

interface ContactSectionProps {
  contact: ContactConfig;
  socialLinks: SocialLink[];
  onCustomize?: (tab: CustomizerTab) => void;
}

export function ContactSection({
  contact,
  socialLinks,
  onCustomize,
}: ContactSectionProps) {
  const [copied, setCopied] = useState(false);
  const [formState, setFormState] = useState<
    'idle' | 'submitting' | 'sent' | 'error'
  >('idle');

  const hasEmail = Boolean(contact.email && contact.email.trim().length > 0);
  const hasEndpoint = Boolean(
    contact.formEndpoint && contact.formEndpoint.trim().length > 0
  );
  const activeSocials = socialLinks.filter(
    (link) => link.url && link.url.trim().length > 0
  );

  const handleCopyEmail = async () => {
    if (!hasEmail) return;
    try {
      await navigator.clipboard.writeText(contact.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      setCopied(false);
    }
  };

  const handleFormSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (!hasEndpoint || !contact.formEndpoint) return;

    setFormState('submitting');
    const form = event.currentTarget;
    const formData = new FormData(form);

    try {
      const response = await fetch(contact.formEndpoint, {
        method: 'POST',
        body: formData,
        headers: { Accept: 'application/json' },
      });

      if (response.ok) {
        setFormState('sent');
        form.reset();
      } else {
        setFormState('error');
      }
    } catch {
      setFormState('error');
    }
  };

  return (
    <SectionShell
      id="contact"
      indexLabel="06"
      eyebrow="Contact"
      title={contact.heading || 'Get in Touch'}
      description="Direct channels for internships, collaborations, and engineering conversations."
      headerAction={
        onCustomize ? (
          <SectionEditButton
            label="Edit Contact & Socials"
            onClick={() => onCustomize('contact')}
          />
        ) : undefined
      }
    >
      <div className="grid gap-8 lg:grid-cols-12">
        <div className="rounded-2xl border border-line bg-surface p-6 sm:p-8 lg:col-span-7">
          <p className="text-base leading-relaxed text-ink-secondary sm:text-lg">
            {contact.closingStatement}
          </p>

          <div className="mt-8 space-y-4">
            {hasEmail ? (
              <div className="flex flex-col gap-3 rounded-xl border border-line bg-elevated p-4 sm:flex-row sm:items-center sm:justify-between">
                <div className="flex min-w-0 items-center gap-3">
                  <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg border border-line bg-surface text-accent">
                    <Mail className="h-4 w-4" aria-hidden="true" />
                  </div>
                  <div className="min-w-0">
                    <p className="font-mono text-[11px] uppercase tracking-wider text-ink-muted">
                      Email
                    </p>
                    <p className="truncate text-sm font-medium text-ink">
                      {contact.email}
                    </p>
                  </div>
                </div>

                <div className="flex flex-wrap items-center gap-2">
                  <button
                    type="button"
                    onClick={handleCopyEmail}
                    className="inline-flex items-center gap-1.5 rounded-lg border border-line bg-surface px-3 py-2 text-xs font-medium text-ink transition hover:border-line-strong"
                  >
                    {copied ? (
                      <>
                        <Check
                          className="h-3.5 w-3.5 text-accent"
                          aria-hidden="true"
                        />
                        <span>Copied!</span>
                      </>
                    ) : (
                      <>
                        <Copy className="h-3.5 w-3.5" aria-hidden="true" />
                        <span>Copy Email</span>
                      </>
                    )}
                  </button>

                  <a
                    href={`mailto:${contact.email}`}
                    className="inline-flex items-center gap-1.5 rounded-lg bg-accent px-3.5 py-2 text-xs font-medium text-white transition hover:opacity-90"
                  >
                    <span>{contact.ctaLabel || 'Send Email'}</span>
                    <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                  </a>
                </div>
              </div>
            ) : (
              <div className="rounded-xl border border-dashed border-line-strong bg-elevated/50 p-5">
                <p className="text-sm font-medium text-ink">
                  Email address not configured yet
                </p>
                <p className="mt-1 text-xs leading-relaxed text-ink-secondary">
                  Add your email to enable the Copy Email button and direct mailto link.
                </p>
                {onCustomize && (
                  <button
                    type="button"
                    onClick={() => onCustomize('contact')}
                    className="mt-3 rounded-lg bg-accent px-3.5 py-1.5 text-xs font-medium text-white transition hover:opacity-90"
                  >
                    + Add Email &amp; Social Links
                  </button>
                )}
              </div>
            )}
          </div>
        </div>

        <div className="space-y-6 lg:col-span-5">
          <div className="rounded-2xl border border-line bg-surface p-6 sm:p-8">
            <h3 className="font-display text-base font-semibold text-ink">
              Social &amp; Developer Profiles
            </h3>
            <p className="mt-1 text-xs text-ink-muted">
              Connect across platforms and inspect public repositories.
            </p>

            {activeSocials.length > 0 ? (
              <ul className="mt-5 space-y-2.5">
                {activeSocials.map((link) => (
                  <li key={`${link.platform}-${link.label}`}>
                    <a
                      href={link.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex items-center justify-between rounded-xl border border-line bg-elevated px-4 py-3 text-sm transition hover:border-line-strong hover:text-accent"
                    >
                      <span className="flex items-center gap-3 font-medium text-ink">
                        <SocialIcon
                          platform={link.platform}
                          className="h-4 w-4 text-ink-secondary"
                        />
                        <span>{link.label}</span>
                      </span>
                      <span className="flex items-center gap-1.5 font-mono text-xs text-ink-muted">
                        {link.handle && <span>{link.handle}</span>}
                        <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                      </span>
                    </a>
                  </li>
                ))}
              </ul>
            ) : (
              <div className="mt-5 rounded-xl border border-dashed border-line-strong bg-elevated/40 p-4 text-xs leading-relaxed text-ink-secondary">
                No social URLs configured yet. Add your GitHub, LinkedIn, or
                personal website inside{' '}
                <code className="text-ink">socialLinks</code> in{' '}
                <code className="text-ink">src/data/portfolio.ts</code>.
              </div>
            )}
          </div>

          {hasEndpoint && (
            <form
              onSubmit={handleFormSubmit}
              className="space-y-4 rounded-2xl border border-line bg-surface p-6 sm:p-8"
            >
              <h3 className="font-display text-base font-semibold text-ink">
                Send a Message
              </h3>

              <div>
                <label
                  htmlFor="contact-name"
                  className="mb-1.5 block font-mono text-xs text-ink-secondary"
                >
                  Name
                </label>
                <input
                  id="contact-name"
                  name="name"
                  type="text"
                  required
                  className="w-full rounded-lg border border-line bg-canvas px-3 py-2 text-sm text-ink"
                />
              </div>

              <div>
                <label
                  htmlFor="contact-email"
                  className="mb-1.5 block font-mono text-xs text-ink-secondary"
                >
                  Email
                </label>
                <input
                  id="contact-email"
                  name="email"
                  type="email"
                  required
                  className="w-full rounded-lg border border-line bg-canvas px-3 py-2 text-sm text-ink"
                />
              </div>

              <div>
                <label
                  htmlFor="contact-message"
                  className="mb-1.5 block font-mono text-xs text-ink-secondary"
                >
                  Message
                </label>
                <textarea
                  id="contact-message"
                  name="message"
                  rows={3}
                  required
                  className="w-full rounded-lg border border-line bg-canvas px-3 py-2 text-sm text-ink"
                />
              </div>

              <button
                type="submit"
                disabled={formState === 'submitting'}
                className="inline-flex w-full items-center justify-center gap-2 rounded-xl bg-accent px-4 py-2.5 text-sm font-medium text-white transition hover:opacity-90 disabled:opacity-60"
              >
                <Send className="h-4 w-4" aria-hidden="true" />
                <span>
                  {formState === 'submitting' ? 'Sending...' : 'Send Message'}
                </span>
              </button>

              {formState === 'sent' && (
                <p role="status" className="text-xs text-accent">
                  Message delivered successfully.
                </p>
              )}
              {formState === 'error' && (
                <p role="alert" className="text-xs text-red-400">
                  Unable to send right now. Please use the email link instead.
                </p>
              )}
            </form>
          )}
        </div>
      </div>
    </SectionShell>
  );
}
