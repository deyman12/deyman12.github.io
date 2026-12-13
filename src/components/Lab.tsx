import { useEffect, useState } from 'react'
import { motion } from 'motion/react'

interface Mode {
  id: string
  jp: string
  label: string
  lines: string[]
}

const modes: Mode[] = [
  {
    id: 're',
    jp: '解析',
    label: 'Reverse engineering',
    lines: [
      '$ strings target.bin | grep -i key',
      '  found 3 candidate routines',
      '$ trace --calls routine_0x2f',
      '  41 calls · 2 hidden branches',
      '→ behavior mapped. no guessing left.',
    ],
  },
  {
    id: 'scrape',
    jp: '収集',
    label: 'Scraping',
    lines: [
      '$ fetch --pages 120 --respect-robots',
      '  120 pages · 0 errors · 8,412 rows',
      '$ clean --dedupe --normalize',
      '→ scattered pages, one clean dataset.',
    ],
  },
  {
    id: 'ai',
    jp: '人工知能',
    label: 'AI exploration',
    lines: [
      '$ run model --local --offline',
      '  prompt → structure → verify',
      '$ compare outputs --n 5',
      '→ the model is a tool, not an answer.',
    ],
  },
  {
    id: 'research',
    jp: '研究',
    label: 'Research',
    lines: [
      '$ read papers --topic lattice-attacks',
      '  6 papers · notes in one place',
      '$ reproduce --small-scale',
      '→ understood well enough to rebuild.',
    ],
  },
]

export default function Lab() {
  const [active, setActive] = useState<Mode>(modes[0])
  const [typed, setTyped] = useState('')

  const fullText = active.lines.join('\n')

  useEffect(() => {
    setTyped('')
    let i = 0
    const id = window.setInterval(() => {
      i += 2
      setTyped(fullText.slice(0, i))
      if (i >= fullText.length) window.clearInterval(id)
    }, 16)
    return () => window.clearInterval(id)
  }, [active, fullText])

  return (
    <section id="lab" className="border-t border-[#262626]">
      <div className="mx-auto max-w-6xl px-5 py-24">
        <div className="flex items-baseline gap-3">
          <span className="font-jp text-sm text-[#22d3ee]">研究室</span>
          <h2 className="text-2xl font-medium text-[#f5f5f5]">The lab</h2>
        </div>
        <p className="mt-4 max-w-xl text-[#9ca3af]">
          Four modes, one loop: take it apart, gather the pieces, test it,
          write down what holds.
        </p>

        <div className="mt-10 grid gap-8 lg:grid-cols-[240px_1fr]">
          <div className="flex flex-row flex-wrap gap-2 lg:flex-col">
            {modes.map((m) => (
              <button
                key={m.id}
                onClick={() => setActive(m)}
                aria-pressed={active.id === m.id}
                className={`flex items-baseline gap-2 border px-4 py-3 text-left text-sm transition-colors ${
                  active.id === m.id
                    ? 'border-[#22d3ee] text-[#f5f5f5]'
                    : 'border-[#262626] text-[#9ca3af] hover:border-[#6b7280] hover:text-[#f5f5f5]'
                }`}
              >
                <span className="font-jp text-xs text-[#22d3ee]">{m.jp}</span>
                {m.label}
              </button>
            ))}
          </div>

          <motion.div
            key={active.id}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.3 }}
            className="border border-[#262626] bg-[#111111] p-6"
          >
            <div className="flex items-center gap-2 font-mono text-xs text-[#6b7280]">
              <span className="h-2.5 w-2.5 rounded-full bg-[#22d3ee]" />
              deyman12@lab — {active.label.toLowerCase()}
            </div>
            <pre className="mt-5 min-h-40 font-mono text-sm leading-relaxed whitespace-pre-wrap text-[#f5f5f5]">
              {typed}
              <span className="text-[#22d3ee]">▌</span>
            </pre>
          </motion.div>
        </div>
      </div>
    </section>
  )
}
