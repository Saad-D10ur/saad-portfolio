import type { ProjectStatus } from '../data/projects'

const styles: Record<ProjectStatus, { dot: string; text: string }> = {
  Concept: { dot: 'bg-faint', text: 'text-muted' },
  'In Development': {
    dot: 'bg-neon-yellow shadow-[0_0_8px_rgb(255_210_63/0.95)]',
    text: 'text-neon-yellow',
  },
  Completed: {
    dot: 'bg-[#34d399] shadow-[0_0_8px_rgb(52_211_153/0.95)]',
    text: 'text-[#34d399]',
  },
}

export function StatusBadge({ status }: { status: ProjectStatus }) {
  const s = styles[status]
  return (
    <span
      className={`label-mono inline-flex items-center gap-2 rounded-full border border-line px-3 py-1 text-[0.65rem] ${s.text}`}
    >
      <span aria-hidden="true" className={`h-1.5 w-1.5 rounded-full ${s.dot}`} />
      {status}
    </span>
  )
}
