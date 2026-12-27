import { Trophy } from 'lucide-react'
import type { Level } from '../../store/userStore'

const styles: Record<Level, string> = {
  Apprenti: 'border border-line bg-paper-2 text-ink-soft',
  Ingénieur: 'bg-teal text-paper',
  Architecte: 'bg-accent text-[#fff7f0]',
  'Maître du Cluster': 'bg-ink text-paper',
}

export function LevelBadge({ level }: { level: Level }) {
  return (
    <span className={`inline-flex items-center gap-1 rounded-full px-3 py-1 text-xs font-semibold ${styles[level]}`}>
      <Trophy size={14} aria-hidden="true" /> {level}
    </span>
  )
}
