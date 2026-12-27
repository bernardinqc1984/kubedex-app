import { Link } from 'react-router-dom'
import { badges, badgeById } from '../data/badges'
import { worlds } from '../data/worlds'
import { XPBar } from '../components/gamification/XPBar'
import { LevelBadge } from '../components/gamification/LevelBadge'
import { StreakCounter } from '../components/gamification/StreakCounter'
import { useUserStore } from '../store/userStore'
import { useProgressStore } from '../store/progressStore'

export function Dashboard() {
  const user = useUserStore()
  const progress = useProgressStore()
  const next = worlds[0].lessons.find((l) => !progress.completedLessons.includes(l.id))
  const totalLessons = worlds.reduce((acc, world) => acc + world.lessons.length, 0)
  const globalPct = Math.round((progress.completedLessons.length / totalLessons) * 100)
  const started = progress.completedLessons.length > 0 || user.xp > 0

  return (
    <main className="mx-auto grid max-w-6xl gap-6 px-5 py-10 md:grid-cols-5">
      <section className="card space-y-5 p-6 md:col-span-2">
        <div className="flex items-center gap-3">
          <div className="flex h-12 w-12 items-center justify-center rounded-full bg-accent font-display text-lg font-semibold text-[#fff7f0]" aria-hidden="true">{user.username[0]}</div>
          <div>
            <p className="font-semibold">{user.username}</p>
            <LevelBadge level={user.level} />
          </div>
        </div>
        <XPBar />
        <StreakCounter large />
        {next ? (
          <Link to={`/lesson/${next.id}`} className="btn-primary btn-accent w-full">
            Continuer — {next.title}
          </Link>
        ) : (
          <p className="rounded-lg border border-line bg-paper-2 p-3 text-sm text-ink-soft">
            Monde 1 terminé, bravo. Les mondes suivants arrivent bientôt — surveille la roadmap.
          </p>
        )}
        {!started ? (
          <p className="text-sm text-ink-soft">
            Rien à afficher pour l’instant&nbsp;: c’est normal. Ta première leçon t’attend dans la Forge des Conteneurs.
          </p>
        ) : null}
      </section>

      <section className="card space-y-6 p-6 md:col-span-3">
        <div>
          <h2 className="font-display text-xl font-semibold">Badges</h2>
          <div className="mt-3 grid grid-cols-2 gap-2 sm:grid-cols-4">
            {badges.map((badge) => {
              const unlocked = user.badges.includes(badge.id)
              return (
                <div
                  key={badge.id}
                  title={badge.description}
                  aria-label={`${badge.name} — ${unlocked ? 'débloqué' : 'à débloquer'}`}
                  className={`rounded-lg border border-line p-3 text-center transition ${unlocked ? 'bg-paper-2' : 'opacity-40'}`}
                >
                  <div className="text-2xl" aria-hidden="true">{badge.emoji}</div>
                  <div className="mt-1 text-xs font-medium">{badge.name}</div>
                </div>
              )
            })}
          </div>
        </div>
        <div>
          <h3 className="text-sm font-semibold text-ink-soft">Progression par monde</h3>
          <div className="mt-2 space-y-3">
            {worlds.map((world) => {
              const pct = Math.round(progress.getWorldProgress(world.id, world.lessons.length) * 100)
              const playable = world.id === 'world1'
              return (
                <div key={world.id}>
                  <div className="mb-1 flex justify-between text-xs">
                    <span>{world.emoji} {world.title}</span>
                    <span className="font-mono">{pct}%</span>
                  </div>
                  <div className="h-2 overflow-hidden rounded-full bg-paper-2">
                    <div className="h-full rounded-full" style={{ width: `${pct}%`, background: playable ? '#c8502c' : '#c9c0b0' }} />
                  </div>
                </div>
              )
            })}
          </div>
          <p className="mt-3 text-xs text-ink-soft">Progression globale : {globalPct}% · {progress.completedLessons.length} leçon{progress.completedLessons.length > 1 ? 's' : ''} terminée{progress.completedLessons.length > 1 ? 's' : ''}.</p>
          {user.badges.length > 0 ? (
            <p className="mt-1 text-xs text-ink-soft">Dernier badge : {badgeById[user.badges[user.badges.length - 1]]?.name}.</p>
          ) : null}
        </div>
      </section>
    </main>
  )
}
