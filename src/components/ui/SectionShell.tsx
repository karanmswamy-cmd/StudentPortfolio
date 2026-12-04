import { motion, useReducedMotion } from 'framer-motion';
import type { ReactNode } from 'react';

interface SectionShellProps {
  id: string;
  indexLabel: string;
  eyebrow: string;
  title: string;
  description?: string;
  headerAction?: ReactNode;
  children: ReactNode;
  className?: string;
}

export function SectionShell({
  id,
  indexLabel,
  eyebrow,
  title,
  description,
  headerAction,
  children,
  className = '',
}: SectionShellProps) {
  const prefersReducedMotion = useReducedMotion();

  return (
    <section
      id={id}
      aria-labelledby={`${id}-heading`}
      className={`scroll-mt-24 border-t border-line py-20 sm:py-24 ${className}`}
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={prefersReducedMotion ? false : { opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.12 }}
          transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
        >
          <div className="mb-12 flex flex-col gap-3 md:flex-row md:items-end md:justify-between">
            <div className="space-y-3">
              <div className="flex items-center gap-2.5 font-mono text-xs uppercase tracking-[0.18em] text-ink-muted">
                <span className="text-accent">{indexLabel}</span>
                <span aria-hidden="true">/</span>
                <span>{eyebrow}</span>
              </div>
              <h2
                id={`${id}-heading`}
                className="font-display text-3xl font-semibold tracking-tight text-ink sm:text-4xl"
              >
                {title}
              </h2>
            </div>

            {(description || headerAction) && (
              <div className="flex flex-col items-start gap-3 md:items-end">
                {headerAction}
                {description && (
                  <p className="max-w-md text-sm leading-relaxed text-ink-secondary sm:text-base md:text-right">
                    {description}
                  </p>
                )}
              </div>
            )}
          </div>

          {children}
        </motion.div>
      </div>
    </section>
  );
}
