import { motion } from 'framer-motion'
import { useUserStore } from '../../store/userStore'

export function StreakCounter({ large = false }: { large?: boolean }) {
  const streak = useUserStore((s) => s.streak)
  return (
    <div
      className={`inline-flex items-center gap-2 rounded-lg border border-line bg-paper-2 px-3 py-2 ${large ? 'text-lg' : 'text-sm'}`}
      aria-label={`Série de ${streak} jour${streak > 1 ? 's' : ''}`}
    >
      <motion.span animate={{ scale: [1, 1.15, 1] }} transition={{ repeat: Infinity, duration: 1.6 }} aria-hidden="true">
        🔥
      </motion.span>
      <span className="font-medium text-accent-deep">
        {streak} jour{streak > 1 ? 's' : ''}
      </span>
    </div>
  )
}
