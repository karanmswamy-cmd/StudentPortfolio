import { FileCode2 } from 'lucide-react';
import type { ReactNode } from 'react';

interface EmptyStateProps {
  title: string;
  description: string;
  configHint?: string;
  icon?: ReactNode;
  action?: ReactNode;
}

export function EmptyState({
  title,
  description,
  configHint = 'src/data/portfolio.ts',
  icon,
  action,
}: EmptyStateProps) {
  return (
    <div className="rounded-2xl border border-dashed border-line-strong bg-surface/60 p-8 text-center sm:p-10">
      <div className="mx-auto mb-4 flex h-11 w-11 items-center justify-center rounded-xl border border-line bg-elevated text-ink-secondary">
        {icon ?? <FileCode2 className="h-5 w-5" aria-hidden="true" />}
      </div>
      <h3 className="font-display text-lg font-medium text-ink">{title}</h3>
      <p className="mx-auto mt-2 max-w-lg text-sm leading-relaxed text-ink-secondary">
        {description}
      </p>
      {configHint && (
        <div className="mt-4 inline-flex items-center gap-2 rounded-lg border border-line bg-canvas px-3 py-1.5 font-mono text-xs text-ink-muted">
          <span>Edit</span>
          <code className="text-ink">{configHint}</code>
        </div>
      )}
      {action && <div className="mt-5">{action}</div>}
    </div>
  );
}
