import { useEffect, useState } from 'react'

export function TerminalOutput({ output }: { output: string }) {
  const [text, setText] = useState('')

  useEffect(() => {
    let i = 0
    setText('')
    const timer = setInterval(() => {
      i += 1
      setText(output.slice(0, i))
      if (i >= output.length) clearInterval(timer)
    }, 8)
    return () => clearInterval(timer)
  }, [output])

  return (
    <div className="mt-3 overflow-hidden rounded-xl border border-line bg-code">
      <div className="flex items-center gap-2 border-b border-[#2c2823] bg-[#201d19] px-3 py-2">
        <span className="h-2 w-2 rounded-full bg-accent" aria-hidden="true" />
        <span className="h-2 w-2 rounded-full bg-[#3a352e]" aria-hidden="true" />
        <span className="h-2 w-2 rounded-full bg-[#3a352e]" aria-hidden="true" />
        <span className="ml-1 font-mono text-xs text-[#8b8377]">terminal</span>
      </div>
      <pre className="min-h-36 whitespace-pre-wrap p-4 font-mono text-sm text-[#e8e2d6]">
        {text}
        <span className="animate-pulse" aria-hidden="true">|</span>
      </pre>
    </div>
  )
}
