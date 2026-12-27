import { Link } from 'react-router-dom'
import { worlds } from '../data/worlds'

const world1 = worlds[0]
const totalLessons = world1.lessons.length

const statusChip: Record<string, { label: string; now?: boolean }> = {
  world1: { label: '● Jouable', now: true },
  world2: { label: 'En construction' },
  world3: { label: 'En construction' },
  world4: { label: 'À venir' },
  world5: { label: 'À venir' },
}

function TerminalDemo() {
  return (
    <div className="rotate-[0.6deg] overflow-hidden rounded-[14px] bg-code shadow-[10px_12px_0_rgba(20,18,16,0.14)]" role="img" aria-label="Exemple de leçon : la commande docker run hello-world et sa sortie">
      <div className="flex items-center gap-2 border-b border-[#2c2823] bg-[#201d19] px-3.5 py-2.5">
        <span className="h-[11px] w-[11px] rounded-full bg-accent" aria-hidden="true" />
        <span className="h-[11px] w-[11px] rounded-full bg-[#3a352e]" aria-hidden="true" />
        <span className="h-[11px] w-[11px] rounded-full bg-[#3a352e]" aria-hidden="true" />
        <span className="ml-2 font-mono text-xs text-[#8b8377]">leçon 1.1 — ton-premier-conteneur</span>
      </div>
      <pre className="overflow-x-auto p-5 font-mono text-[13px] leading-[1.7] text-[#e8e2d6]">{`➜  docker run hello-world

Unable to find image 'hello-world:latest' locally
latest: Pulling from library/hello-world
...
Status: Downloaded newer image for hello-world:latest

Hello from Docker!
This message shows that your installation appears to be working correctly.`}</pre>
    </div>
  )
}

const method = [
  { n: '1.', t: 'Tu choisis un monde', d: 'Commence par la Forge des Conteneurs si tu débutes, ou directement au Cluster des Origines si tu connais déjà Docker.' },
  { n: '2.', t: 'Tu lis, puis tu tapes', d: 'Chaque leçon alterne théorie courte et éditeur réel. La validation teste ta vraie commande, pas une case à cocher.' },
  { n: '3.', t: 'Tu progresses visiblement', d: 'XP, badges, streak : la progression sur ta carte reste ta meilleure preuve de compréhension.' },
  { n: '4.', t: 'Tu affrontes le boss', d: 'Chaque monde se termine par un défi intégrateur : une app complète à orchestrer par toi-même.' },
]

export function Landing() {
  return (
    <main>
      {/* ---- Hero ---- */}
      <section className="mx-auto max-w-6xl px-5 pb-16 pt-14">
        <div className="grid items-center gap-12 lg:grid-cols-[1.12fr_0.88fr]">
          <div>
            <span className="inline-flex items-center gap-2 rounded-full border border-line bg-paper-2 px-3.5 py-1.5 text-[13px] font-semibold uppercase tracking-wide text-accent-deep">
              <span className="h-[7px] w-[7px] rounded-full bg-accent" aria-hidden="true" /> Plateforme francophone · open source
            </span>
            <h1 className="mt-6 font-display text-[clamp(38px,5vw,58px)] font-semibold leading-[1.06] tracking-tight text-balance">
              Apprendre Docker et Kubernetes, <em className="italic text-accent">sans perdre une semaine.</em>
            </h1>
            <p className="mt-5 max-w-[52ch] text-[18.5px] text-ink-soft">
              KubeDex transforme la courbe d’apprentissage en carte du monde : chaque leçon se joue dans le navigateur, chaque notion se valide par la pratique. Pas de compte, pas d’installation, pas de fausses statistiques.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <Link to="/world/world1" className="btn-primary btn-accent">Lancer le Monde 1 →</Link>
              <a href="#parcours" className="btn-ghost">Voir le parcours complet</a>
            </div>
            <p className="mt-4 max-w-[52ch] text-[13.5px] text-ink-soft">
              <strong className="text-ink">Honnêteté d’abord :</strong> le Monde 1 (Docker) est jouable aujourd’hui, avec {totalLessons} leçons réelles. Les mondes 2 à 5 arrivent par étapes — la roadmap est publique, sans fausse promesse.
            </p>
          </div>
          <TerminalDemo />
        </div>
      </section>

      {/* ---- Chiffres honnêtes ---- */}
      <section className="border-y border-line bg-paper-2/60">
        <div className="mx-auto grid max-w-6xl grid-cols-2 divide-x divide-line px-5 md:grid-cols-4">
          {[
            ['1', 'monde jouable aujourd’hui'],
            [String(totalLessons), 'leçons réelles, pas du lorem'],
            ['~70 min', 'de contenu effectif'],
            ['0', 'compte requis, rien sur un serveur'],
          ].map(([v, l]) => (
            <div key={l} className="px-5 py-6 first:pl-0 md:first:pl-0">
              <div className="font-display text-3xl font-semibold text-accent-deep">{v}</div>
              <div className="mt-1 text-[13.5px] text-ink-soft">{l}</div>
            </div>
          ))}
        </div>
      </section>

      {/* ---- Roadmap ---- */}
      <section id="parcours" className="mx-auto max-w-6xl px-5 py-16">
        <span className="kicker">La roadmap, sans artifice</span>
        <h2 className="mt-2 max-w-[22ch] font-display text-4xl font-semibold tracking-tight text-balance">Cinq mondes, un seul est ouvert.</h2>
        <p className="mt-3 max-w-[60ch] text-ink-soft">
          Plutôt qu’un faux catalogue de cinq mondes annoncés « disponibles », nous construisons dans l’ordre : le Monde 1 est fini, les suivants se remplissent leçon par leçon.
        </p>
        <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-5">
          {worlds.map((world) => {
            const chip = statusChip[world.id]
            return (
              <article key={world.id} className={`card flex flex-col p-4 ${world.id === 'world1' ? 'ring-2 ring-accent/40' : ''}`}>
                <div className="flex items-center justify-between">
                  <span className="text-2xl" aria-hidden="true">{world.emoji}</span>
                  <span className={`rounded-full px-2.5 py-0.5 text-[11px] font-semibold ${chip.now ? 'bg-accent text-[#fff7f0]' : 'border border-line bg-paper-2 text-ink-soft'}`}>{chip.label}</span>
                </div>
                <h3 className="mt-3 font-display text-lg font-semibold leading-tight">{world.title}</h3>
                <p className="mt-1 text-[13.5px] text-ink-soft">{world.subtitle}</p>
                <p className="mt-auto pt-3 text-xs text-ink-soft">{world.lessons.length} leçon{world.lessons.length > 1 ? 's' : ''} prévue{world.lessons.length > 1 ? 's' : ''}</p>
                {world.id === 'world1' ? (
                  <Link to="/world/world1" className="mt-3 text-sm font-semibold text-accent-deep underline underline-offset-4 hover:text-accent">Ouvrir la carte →</Link>
                ) : (
                  <span className="mt-3 text-sm text-ink-soft">En cours d’écriture</span>
                )}
              </article>
            )
          })}
        </div>
      </section>

      {/* ---- Méthode ---- */}
      <section className="border-t border-line bg-paper-2/60">
        <div className="mx-auto max-w-6xl px-5 py-16">
          <span className="kicker">La méthode</span>
          <h2 className="mt-2 font-display text-4xl font-semibold tracking-tight">Quatre étapes, puis c’est à toi.</h2>
          <div className="mt-8 grid gap-4 md:grid-cols-4">
            {method.map((m) => (
              <article key={m.n} className="card p-5">
                <div className="font-display text-3xl font-semibold text-accent">{m.n}</div>
                <h3 className="mt-2 font-semibold">{m.t}</h3>
                <p className="mt-1 text-[13.5px] text-ink-soft">{m.d}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* ---- Bandeau d’honnêteté ---- */}
      <section className="mx-auto max-w-6xl px-5 py-16">
        <div className="rounded-2xl bg-ink px-6 py-10 text-paper md:px-10">
          <blockquote className="max-w-[46ch] font-display text-2xl font-medium leading-snug text-balance">
            « Pas de faux témoignages. Pas de compteur gonflé. KubeDex affiche son avancement réel — et c’est exactement ce qui le rend utile. »
          </blockquote>
          <p className="mt-4 text-sm text-[#b9b0a2]">Le projet est open source : chaque contenu est relisible, corrigeable, améliorable par la communauté.</p>
          <Link to="/world/world1" className="btn-primary btn-accent mt-6">Commencer — c’est gratuit</Link>
        </div>
      </section>

      {/* ---- Footer ---- */}
      <footer className="border-t border-line">
        <div className="mx-auto flex max-w-6xl flex-col items-start justify-between gap-3 px-5 py-8 text-sm text-ink-soft sm:flex-row sm:items-center">
          <p>KubeDex — projet open source francophone. La progression Docker est réservée dans ton navigateur (localStorage).</p>
          <nav className="flex gap-5" aria-label="Liens de pied de page">
            <a className="hover:text-accent-deep" href="https://github.com/bernardinqc1984/kubedex-app" target="_blank" rel="noreferrer">GitHub</a>
            <a className="hover:text-accent-deep" href="#parcours">Roadmap</a>
            <Link className="hover:text-accent-deep" to="/leaderboard">Classement</Link>
          </nav>
        </div>
      </footer>
    </main>
  )
}
