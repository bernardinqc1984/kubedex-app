import { Link } from 'react-router-dom'
import { useUserStore } from '../../store/userStore'
import { useProgressStore } from '../../store/progressStore'
import { XPBar } from '../gamification/XPBar'
import { StreakCounter } from '../gamification/StreakCounter'

function CubeMark() {
  return (
    <svg width="26" height="26" viewBox="0 0 26 26" fill="none" aria-hidden="true">
      <path d="M13 2 23 7.5v11L13 24 3 18.5v-11L13 2Z" stroke="var(--color-ink)" strokeWidth="1.6" strokeLinejoin="round" />
      <path d="M13 2v11m0 0 10-5.5M13 13 3 7.5M13 13v11" stroke="var(--color-accent)" strokeWidth="1.6" strokeLinejoin="round" />
    </svg>
  )
}

export function Navbar() {
  const xp = useUserStore((s) => s.xp)
  const completed = useProgressStore((s) => s.completedLessons.length)
  const started = xp > 0 || completed > 0

  return (
    <header className="sticky top-0 z-40 border-b border-line bg-paper/90 backdrop-blur">
      <div className="mx-auto flex h-16 max-w-6xl items-center gap-5 px-5">
        <Link to="/" className="flex items-center gap-2.5 font-display text-[22px] font-semibold tracking-tight text-ink">
          <CubeMark />
          KubeDex
        </Link>
        <nav className="ml-auto hidden items-center gap-5 text-sm font-medium text-ink-soft sm:flex" aria-label="Navigation principale">
          <Link className="transition-colors hover:text-accent-deep" to="/dashboard">Tableau de bord</Link>
          <Link className="transition-colors hover:text-accent-deep" to="/leaderboard">Classement</Link>
          <Link className="transition-colors hover:text-accent-deep" to="/profile">Profil</Link>
        </nav>
        {started ? (
          <div className="ml-auto flex items-center gap-3 sm:ml-2">
            <div className="hidden w-44 md:block">
              <XPBar compact />
            </div>
            <StreakCounter />
          </div>
        ) : null}
        <Link
          to={started ? '/dashboard' : '/world/world1'}
          className={started ? 'btn-ghost !px-4 !py-2 !text-sm' : 'btn-accent !px-4 !py-2 !text-sm'}
        >
          {started ? 'Continuer' : 'Commencer'}
        </Link>
      </div>
    </header>
  )
}
