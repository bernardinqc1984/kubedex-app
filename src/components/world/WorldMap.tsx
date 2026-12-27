import { Check, Lock, Sword, Star } from 'lucide-react'
import type { LessonMeta, WorldMeta } from '../../data/worlds'
import { useProgressStore } from '../../store/progressStore'
import { useNavigate } from 'react-router-dom'

const isAvailable = (lesson: LessonMeta, completedLessons: string[]) =>
  !lesson.prerequisite || completedLessons.includes(lesson.prerequisite)

export function WorldMap({ world }: { world: WorldMeta }) {
  const { completedLessons } = useProgressStore()
  const navigate = useNavigate()

  return (
    <div className="card relative h-[440px] overflow-hidden p-4">
      <svg className="absolute inset-0 h-full w-full opacity-60" aria-hidden="true">
        {world.lessons.map((lesson) => {
          if (!lesson.prerequisite) return null
          const from = world.lessons.find((l) => l.id === lesson.prerequisite)
          if (!from) return null
          return (
            <line
              key={lesson.id}
              x1={`${from.position.x}%`}
              y1={`${from.position.y}%`}
              x2={`${lesson.position.x}%`}
              y2={`${lesson.position.y}%`}
              stroke="#c8502c"
              strokeOpacity="0.35"
              strokeDasharray="5 5"
            />
          )
        })}
      </svg>
      {world.lessons.map((lesson) => {
        const completed = completedLessons.includes(lesson.id)
        const available = isAvailable(lesson, completedLessons)
        const size = lesson.type === 'boss' ? 56 : 40
        return (
          <button
            key={lesson.id}
            title={`${lesson.title} — ${lesson.xpReward} XP`}
            aria-label={`${lesson.title}, ${lesson.xpReward} XP${completed ? ', terminée' : available ? '' : ', verrouillée'}`}
            onClick={() => available && navigate(`/lesson/${lesson.id}`)}
            className="absolute -translate-x-1/2 -translate-y-1/2 rounded-full border transition-transform hover:scale-110"
            style={{
              left: `${lesson.position.x}%`,
              top: `${lesson.position.y}%`,
              width: size,
              height: size,
              borderColor: completed ? '#1f5e56' : available ? '#c8502c' : '#d8cfc0',
              background: completed ? '#1f5e56' : '#fbf8f1',
              color: completed ? '#f4efe6' : available ? '#8e3a20' : '#4a443c',
              opacity: available ? 1 : 0.55,
            }}
          >
            {completed ? <Check size={16} className="mx-auto" /> : available ? lesson.type === 'boss' ? <Sword size={16} className="mx-auto" /> : <Star size={16} className="mx-auto" /> : <Lock size={16} className="mx-auto" />}
          </button>
        )
      })}
    </div>
  )
}
