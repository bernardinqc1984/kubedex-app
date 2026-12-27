import { useMemo } from 'react'
import { Link, useParams } from 'react-router-dom'
import { worlds } from '../data/worlds'
import { useProgressStore } from '../store/progressStore'
import { WorldMap } from '../components/world/WorldMap'

export function WorldMapPage() {
  const { worldId = 'world1' } = useParams()
  const world = useMemo(() => worlds.find((w) => w.id === worldId) ?? worlds[0], [worldId])
  const progress = useProgressStore((s) => s.getWorldProgress(world.id, world.lessons.length))
  const locked = world.id !== 'world1'
  const pct = Math.round(progress * 100)

  return (
    <main className="mx-auto max-w-6xl space-y-5 px-5 py-10">
      <header className="card p-6">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div>
            <span className="kicker">{locked ? 'Monde verrouillé' : 'Monde jouable'}</span>
            <h1 className="mt-1 font-display text-3xl font-semibold tracking-tight">
              <span aria-hidden="true">{world.emoji}</span> {world.title}
            </h1>
            <p className="mt-1 text-ink-soft">{world.subtitle}</p>
          </div>
          <span className="rounded-full border border-line bg-paper-2 px-3 py-1 font-mono text-sm">{pct}%</span>
        </div>
        <div className="mt-4 h-3 overflow-hidden rounded-full border border-line bg-paper-2">
          <div className="h-full rounded-full" style={{ width: `${pct}%`, background: '#c8502c' }} />
        </div>
      </header>

      {locked ? (
        <div className="card p-8 text-center">
          <p className="mx-auto max-w-[46ch] text-ink-soft">
            Ce monde est en cours d’écriture — les leçons arriveront régulièrement, une par une, plutôt qu’un catalogue vide.
          </p>
          <Link to="/world/world1" className="btn-primary btn-accent mt-5">Jouer le Monde 1 en attendant →</Link>
        </div>
      ) : (
        <WorldMap world={world} />
      )}
    </main>
  )
}
