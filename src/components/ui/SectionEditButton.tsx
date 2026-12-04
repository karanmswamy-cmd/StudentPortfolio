import { Pencil } from 'lucide-react';

interface SectionEditButtonProps {
  label?: string;
  onClick: () => void;
}

export function SectionEditButton({
  label = 'Edit',
  onClick,
}: SectionEditButtonProps) {
  return (
    <button
      type="button"
      onClick={onClick}
      className="inline-flex items-center gap-1.5 rounded-lg border border-line bg-surface px-3 py-1.5 text-xs font-medium text-ink-secondary transition hover:border-accent/50 hover:text-accent"
    >
      <Pencil className="h-3 w-3" aria-hidden="true" />
      <span>{label}</span>
    </button>
  );
}
