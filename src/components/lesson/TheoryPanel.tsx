import ReactMarkdown from 'react-markdown'
import remarkGfm from 'remark-gfm'
import type { LessonMeta, LessonType } from '../../data/worlds'

const typeLabel: Record<LessonType, string> = {
  cli: 'CLI',
  yaml: 'YAML',
  theory: 'Théorie',
  boss: 'Boss',
}

export function TheoryPanel({ lesson, theory }: { lesson: LessonMeta; theory: string }) {
  return (
    <aside className="card h-full overflow-auto p-5">
      <div className="mb-3 font-mono text-xs text-ink-soft">
        {lesson.id} · {typeLabel[lesson.type]} · {lesson.estimatedMinutes} min
      </div>
      <h1 className="mb-4 font-display text-2xl font-semibold">{lesson.title}</h1>
      <article className="lesson-prose">
        <ReactMarkdown remarkPlugins={[remarkGfm]}>{theory}</ReactMarkdown>
      </article>
    </aside>
  )
}
