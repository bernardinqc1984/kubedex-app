import { motion } from 'framer-motion'
import { levelThresholds, useUserStore } from '../../store/userStore'

const nextTarget = (xp: number) => levelThresholds.find((t) => t > xp) ?? 3000
const currentTarget = (xp: number) => [...levelThresholds].reverse().find((t) => t <= xp) ?? 0

export function XPBar({ compact = false }: { compact?: boolean }) {
  const xp = useUserStore((s) => s.xp)
  const level = useUserStore((s) => s.level)
  const min = currentTarget(xp)
  const max = nextTarget(xp)
  const percent = max === min ? 100 : ((xp - min) / (max - min)) * 100

  return (
    <div className={compact ? 'space-y-1' : 'space-y-2'}>
      <div className="flex justify-between text-xs text-ink-soft">
        <span>{level}</span>
        <span className="font-mono">{xp} / {max} XP</span>
      </div>
      <div className="h-3 overflow-hidden rounded-full border border-line bg-paper-2">
        <motion.div
          className="h-full rounded-full bg-accent"
          initial={{ width: 0 }}
          animate={{ width: `${Math.max(0, Math.min(percent, 100))}%` }}
        />
      </div>
    </div>
  )
}
