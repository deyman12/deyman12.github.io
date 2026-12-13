import { useState } from 'react'
import { AnimatePresence, motion } from 'motion/react'
import { ArrowUpRight } from 'lucide-react'
import { projects, type Category } from '../data/projects'

const filters: Array<'All' | Category> = ['All', 'Security', 'Motion', 'Tools']

export default function Showcase() {
  const [filter, setFilter] = useState<'All' | Category>('All')
  const visible =
    filter === 'All' ? projects : projects.filter((p) => p.category === filter)

  return (
    <section id="work" className="border-t border-[#262626]">
      <div className="mx-auto max-w-6xl px-5 py-24">
        <div className="flex flex-wrap items-end justify-between gap-6">
          <div>
            <div className="flex items-baseline gap-3">
              <span className="font-jp text-sm text-[#22d3ee]">作品</span>
              <h2 className="text-2xl font-medium text-[#f5f5f5]">
                Selected work
              </h2>
            </div>
            <p className="mt-4 max-w-xl text-[#9ca3af]">
              Original projects, built and published under deyman12. Each one
              is open source and runs on your own machine.
            </p>
          </div>
          <div className="flex flex-wrap gap-2" role="tablist" aria-label="Filter projects">
            {filters.map((f) => (
              <button
                key={f}
                role="tab"
                aria-selected={filter === f}
                onClick={() => setFilter(f)}
                className={`border px-3 py-1.5 font-mono text-xs transition-colors ${
                  filter === f
                    ? 'border-[#22d3ee] bg-[#22d3ee] text-[#0a0a0a]'
                    : 'border-[#262626] text-[#9ca3af] hover:border-[#6b7280] hover:text-[#f5f5f5]'
                }`}
              >
                {f}
              </button>
            ))}
          </div>
        </div>

        <motion.div layout className="mt-12 grid gap-px bg-[#262626] sm:grid-cols-2 lg:grid-cols-3">
          <AnimatePresence mode="popLayout">
            {visible.map((p) => (
              <motion.a
                layout
                key={p.name}
                href={p.repo}
                target="_blank"
                rel="noreferrer"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.97 }}
                transition={{ duration: 0.35 }}
                className="group flex flex-col bg-[#111111] p-6 transition-colors hover:bg-[#161616]"
              >
                <div className="flex items-start justify-between gap-4">
                  <span className="font-jp text-lg text-[#22d3ee]">
                    {p.kanji}
                  </span>
                  <span className="border border-[#262626] px-2 py-0.5 font-mono text-[11px] text-[#9ca3af]">
                    {p.category}
                  </span>
                </div>
                <h3 className="mt-6 font-mono text-base text-[#f5f5f5] break-all">
                  {p.name}
                </h3>
                <p className="mt-3 flex-1 text-sm leading-relaxed text-[#9ca3af]">
                  {p.description}
                </p>
                <div className="mt-6 flex flex-wrap gap-2">
                  {p.stack.map((s) => (
                    <span
                      key={s}
                      className="bg-[#0a0a0a] px-2 py-1 font-mono text-[11px] text-[#6b7280]"
                    >
                      {s}
                    </span>
                  ))}
                </div>
                <span className="mt-6 inline-flex items-center gap-1 font-mono text-xs text-[#22d3ee] opacity-0 transition-opacity group-hover:opacity-100">
                  Open repository
                  <ArrowUpRight size={14} />
                </span>
              </motion.a>
            ))}
          </AnimatePresence>
        </motion.div>
      </div>
    </section>
  )
}
