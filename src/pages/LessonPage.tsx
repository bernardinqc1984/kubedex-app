import { useEffect, useMemo, useState } from 'react'
import { Link, useNavigate, useParams } from 'react-router-dom'
import { lessonById, worlds } from '../data/worlds'
import { lessonContentById } from '../data/lessons'
import { TheoryPanel } from '../components/lesson/TheoryPanel'
import { CodeEditor } from '../components/lesson/CodeEditor'
import { TerminalOutput } from '../components/lesson/TerminalOutput'
import { useProgressStore } from '../store/progressStore'
import { XPPopup } from '../components/gamification/XPPopup'
import { BadgeUnlock } from '../components/gamification/BadgeUnlock'

export function LessonPage() {
  const { lessonId = 'world1-l1' } = useParams()
  const navigate = useNavigate()
  const lesson = lessonById[lessonId]
  const content = lessonContentById[lessonId]
  const { completeLesson, startLesson, completedLessons, lastXpGain, lastUnlockedBadge } = useProgressStore()
  const [code, setCode] = useState(content?.initialCode ?? '')
  const [error, setError] = useState('')
  const [success, setSuccess] = useState(false)
  const [output, setOutput] = useState('')
  const [showHints, setShowHints] = useState(0)
  const [showBadge, setShowBadge] = useState<string | null>(null)
  const [showXp, setShowXp] = useState(0)

  useEffect(() => {
    if (!lesson || !content) return
    setCode(content.initialCode)
    setError('')
    setSuccess(false)
    setOutput('')
    setShowHints(0)
    startLesson(lesson.id)
  }, [lessonId, lesson, content, startLesson])

  const { prevId, nextId } = useMemo(() => {
    const list = worlds[0].lessons
    const idx = list.findIndex((l) => l.id === lessonId)
    return {
      prevId: idx > 0 ? list[idx - 1].id : null,
      nextId: idx >= 0 && idx < list.length - 1 ? list[idx + 1].id : null,
    }
  }, [lessonId])

  if (!lesson || !content) return <main className="p-6">Leçon introuvable.</main>

  const onValidate = () => {
    const result = content.validate(code)
    if (!result.ok) {
      setError(result.message)
      return
    }
    setError('')
    setSuccess(true)
    setOutput(content.simulatedOutput)
    if (!completedLessons.includes(lesson.id)) {
      completeLesson(lesson.id, lesson.xpReward)
      setShowXp(lastXpGain || lesson.xpReward)
      setTimeout(() => setShowXp(0), 1600)
      if (lastUnlockedBadge) setShowBadge(lastUnlockedBadge)
    }
  }

  return (
    <main className="mx-auto grid max-w-7xl gap-4 px-5 py-6 lg:grid-cols-5">
      <div className="lg:col-span-2">
        <TheoryPanel lesson={lesson} theory={content.theory} />
      </div>
      <section className="card space-y-3 p-5 lg:col-span-3">
        <div className="rounded-lg border border-line bg-paper-2 p-3 text-sm">{content.exerciseInstructions}</div>
        <div className="space-y-2">
          {content.hints.slice(0, showHints).map((hint, idx) => (
            <div key={hint} className="rounded-md border-l-[3px] border-accent bg-paper-2 p-2.5 text-sm">
              <strong className="text-accent-deep">Indice {idx + 1}.</strong> {hint}
            </div>
          ))}
          {showHints < content.hints.length ? (
            <button className="text-sm font-semibold text-accent-deep underline underline-offset-4" onClick={() => setShowHints((v) => v + 1)}>
              Afficher un indice
            </button>
          ) : null}
        </div>
        <CodeEditor value={code} onChange={setCode} mode={content.exerciseType} />
        <button className="btn-primary btn-accent w-full !py-3" onClick={onValidate}>
          Valider
        </button>
        {error ? <p className="text-sm font-medium text-accent-deep" role="alert">{error}</p> : null}
        {success ? <p className="text-sm font-medium text-teal" role="status">{content.successMessage}</p> : null}
        {output ? <TerminalOutput output={output} /> : null}
        <div className="flex justify-between pt-1">
          {prevId ? (
            <Link to={`/lesson/${prevId}`} className="text-sm text-ink-soft transition-colors hover:text-accent-deep">← Leçon précédente</Link>
          ) : (
            <span />
          )}
          {nextId ? (
            <button className="text-sm font-semibold text-accent-deep underline underline-offset-4" onClick={() => navigate(`/lesson/${nextId}`)}>
              Leçon suivante →
            </button>
          ) : null}
        </div>
      </section>
      <XPPopup xp={showXp} />
      <BadgeUnlock badgeId={showBadge} onClose={() => setShowBadge(null)} />
    </main>
  )
}
