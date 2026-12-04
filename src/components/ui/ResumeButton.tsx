import { Download } from 'lucide-react';
import { useState } from 'react';
import type { ResumeConfig } from '../../types/portfolio';
import { resolvePublicPath } from '../../utils/assetPath';

interface ResumeButtonProps {
  resume: ResumeConfig;
  label?: string;
  variant?: 'compact' | 'primary' | 'secondary';
  className?: string;
}

export function ResumeButton({
  resume,
  label = 'Resume',
  variant = 'secondary',
  className = '',
}: ResumeButtonProps) {
  const [showSetupHint, setShowSetupHint] = useState(false);
  const hasResume = Boolean(resume.fileUrl && resume.fileUrl.trim().length > 0);

  const baseStyles =
    variant === 'compact'
      ? 'inline-flex items-center gap-1.5 rounded-lg border border-line bg-surface px-3 py-1.5 text-xs font-medium text-ink transition hover:border-line-strong hover:bg-elevated'
      : variant === 'primary'
        ? 'inline-flex items-center justify-center gap-2 rounded-xl bg-accent px-5 py-3 text-sm font-medium text-white transition hover:opacity-90'
        : 'inline-flex items-center justify-center gap-2 rounded-xl border border-line bg-surface px-5 py-3 text-sm font-medium text-ink transition hover:border-line-strong hover:bg-elevated';

  if (hasResume) {
    return (
      <a
        href={resolvePublicPath(resume.fileUrl)}
        download={resume.fileName || 'Resume.pdf'}
        className={`${baseStyles} ${className}`}
      >
        <Download className="h-4 w-4 shrink-0" aria-hidden="true" />
        <span>{label}</span>
      </a>
    );
  }

  return (
    <div className="relative inline-flex">
      <button
        type="button"
        onClick={() => setShowSetupHint((prev) => !prev)}
        className={`${baseStyles} ${className}`}
        aria-expanded={showSetupHint}
      >
        <Download className="h-4 w-4 shrink-0" aria-hidden="true" />
        <span>{label}</span>
      </button>

      {showSetupHint && (
        <div
          role="status"
          className="absolute right-0 top-full z-50 mt-2 w-72 rounded-xl border border-line-strong bg-surface p-3.5 text-left text-xs leading-relaxed text-ink-secondary shadow-lg"
        >
          <p className="font-medium text-ink">Resume not configured yet</p>
          <p className="mt-1">
            Place your PDF at <code className="text-ink">public/resume.pdf</code>{' '}
            and set <code className="text-ink">resume.fileUrl</code> in{' '}
            <code className="text-ink">src/data/portfolio.ts</code>.
          </p>
          <button
            type="button"
            onClick={() => setShowSetupHint(false)}
            className="mt-2 font-mono text-[11px] text-accent hover:underline"
          >
            Dismiss
          </button>
        </div>
      )}
    </div>
  );
}
