import { Link } from 'react-router-dom'
import { useUserStore } from '../store/userStore'
import { useProgressStore } from '../store/progressStore'
import { XPBar } from '../components/gamification/XPBar'
import { LevelBadge } from '../components/gamification/LevelBadge'
import { StreakCounter } from '../components/gamification/StreakCounter'

export function Leaderboard() {
  const user = useUserStore()
  const progress = useProgressStore()
  const done = progress.completedLessons.length

  return (
    <main className="mx-auto max-w-3xl space-y-6 px-5 py-10">
      <header>
        <span className="kicker">Classement</span>
        <h1 className="mt-2 font-display text-4xl font-semibold tracking-tight text-balance">
          Le classement arrive — pas de faux visages.
        </h1>
        <p className="mt-3 max-w-[58ch] text-ink-soft">
          Un classement ne vaut que si les joueurs derrière sont réels. Tant que les mondes 2 à 5 ne sont pas jouables,
          KubeDex affiche ta progression personnelle — rien d’autre. Pas de bots, pas de statistiques inventées.
        </p>
      </header>

      <section className="card space-y-5 p-6">
        <div className="flex items-center justify-between gap-3">
          <div>
            <p className="font-semibold">{user.username}</p>
            <p className="text-sm text-ink-soft">Ta position actuelle : la première, pour l’instant.</p>
          </div>
          <LevelBadge level={user.level} />
        </div>
        <XPBar />
        <div className="flex flex-wrap items-center gap-3 text-sm text-ink-soft">
          <span className="rounded-lg border border-line bg-paper-2 px-3 py-2">{done} leçon{done > 1 ? 's' : ''} terminée{done > 1 ? 's' : ''}</span>
          <StreakCounter />
        </div>
        <Link to="/world/world1" className="btn-primary btn-accent">Aller chercher de l’XP →</Link>
      </section>

      <p className="text-sm text-ink-soft">
        Le classement global ouvrira avec le Monde 2 (« Le Cluster des Origines »). En attendant, chaque leçon terminée compte —
        et tes données restent chez toi, dans ton navigateur.
      </p>
    </main>
  )
}
