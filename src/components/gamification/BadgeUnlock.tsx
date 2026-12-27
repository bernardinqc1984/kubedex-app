import { AnimatePresence, motion } from 'framer-motion'
import { badgeById } from '../../data/badges'

export function BadgeUnlock({ badgeId, onClose }: { badgeId: string | null; onClose: () => void }) {
  const badge = badgeId ? badgeById[badgeId] : null
  return (
    <AnimatePresence>
      {badge ? (
        <motion.div
          className="fixed inset-0 z-50 flex items-center justify-center bg-ink/60 p-4"
          onClick={onClose}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
        >
          <motion.div
            className="w-full max-w-md rounded-2xl border border-line bg-card p-6 text-center shadow-2xl"
            initial={{ scale: 0.6, rotate: -6 }}
            animate={{ scale: 1, rotate: 0 }}
            onClick={(e) => e.stopPropagation()}
            role="dialog"
            aria-label="Badge débloqué"
          >
            <div className="text-6xl" aria-hidden="true">{badge.emoji}</div>
            <h3 className="mt-3 font-display text-xl font-semibold">Badge débloqué</h3>
            <p className="font-medium text-accent-deep">{badge.name}</p>
            <p className="mt-1 text-sm text-ink-soft">{badge.description}</p>
            <button className="btn-primary btn-accent mt-6" onClick={onClose}>
              Continuer
            </button>
          </motion.div>
        </motion.div>
      ) : null}
    </AnimatePresence>
  )
}
