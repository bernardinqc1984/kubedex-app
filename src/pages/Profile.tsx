import { badges } from '../data/badges'
import { worlds } from '../data/worlds'
import { XPBar } from '../components/gamification/XPBar'
import { LevelBadge } from '../components/gamification/LevelBadge'
import { useProgressStore } from '../store/progressStore'
import { useUserStore } from '../store/userStore'

export function Profile() {
  const user = useUserStore()
  const progress = useProgressStore()
  const worldsDone = worlds.filter((world) => world.lessons.every((l) => progress.completedLessons.includes(l.id))).length
  const totalLessons = worlds.reduce((acc, world) => acc + world.lessons.length, 0)
  const globalProgress = Math.round((progress.completedLessons.length / totalLessons) * 100)

  return (
    <main className="mx-auto max-w-5xl space-y-5 px-5 py-10">
      <section className="card p-6">
        <div className="flex items-center gap-3">
          <div className="flex h-12 w-12 items-center justify-center rounded-full bg-accent font-display text-lg font-semibold text-[#fff7f0]" aria-hidden="true">{user.username[0]}</div>
          <div>
            <h1 className="font-display text-2xl font-semibold">{user.username}</h1>
            <LevelBadge level={user.level} />
          </div>
        </div>
        <div className="mt-4">
          <XPBar />
        </div>
      </section>

      <section className="grid gap-4 sm:grid-cols-3">
        {[
          ['Leçons terminées', String(progress.completedLessons.length)],
          ['Mondes complétés', String(worldsDone)],
          ['Progression globale', `${globalProgress}%`],
        ].map(([label, value]) => (
          <div key={label} className="card p-4">
            <div className="font-display text-3xl font-semibold text-accent-deep">{value}</div>
            <div className="mt-1 text-sm text-ink-soft">{label}</div>
          </div>
        ))}
      </section>

      <section className="card p-6">
        <h2 className="font-display text-xl font-semibold">Tous les badges</h2>
        <div className="mt-3 grid grid-cols-2 gap-2 sm:grid-cols-4">
          {badges.map((b) => (
            <div key={b.id} title={b.description} className={`rounded-lg border border-line p-3 text-center ${user.badges.includes(b.id) ? 'bg-paper-2' : 'opacity-40'}`}>
              <div className="text-2xl" aria-hidden="true">{b.emoji}</div>
              <div className="mt-1 text-xs font-medium">{b.name}</div>
            </div>
          ))}
        </div>
        <p className="mt-4 text-sm text-ink-soft">
          Tes données vivent dans ton navigateur (localStorage). Pas de compte, pas de serveur, pas de revente : c’est toi qui possèdes ta progression.
        </p>
      </section>
    </main>
  )
}
