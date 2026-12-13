import { motion } from 'motion/react'
import { ArrowDown } from 'lucide-react'

export default function Hero() {
  return (
    <section id="top" className="relative mx-auto max-w-6xl px-5 pt-36 pb-24">
      <div className="flex gap-10">
        <div className="flex-1">
          <motion.p
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="font-mono text-xs tracking-[0.25em] text-[#22d3ee]"
          >
            @deyman12
          </motion.p>
          <motion.h1
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.1 }}
            className="mt-6 max-w-2xl text-5xl leading-[1.15] font-medium text-[#f5f5f5] sm:text-6xl"
          >
            they man,
            <br />
            can be one,
            <br />
            can be two.
          </motion.h1>
          <motion.p
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.2 }}
            className="mt-6 max-w-xl text-lg leading-relaxed text-[#9ca3af]"
          >
            One handle, many directions. I take things apart to understand
            them, scrape what is scattered, and explore AI — then I build
            tools and motion from what I learn.
          </motion.p>
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.7, delay: 0.35 }}
            className="mt-10 flex flex-wrap items-center gap-4"
          >
            <a
              href="#work"
              className="bg-[#22d3ee] px-5 py-2.5 text-sm font-medium text-[#0a0a0a] transition-opacity hover:opacity-85"
            >
              See the work
            </a>
            <a
              href="https://github.com/deyman12"
              target="_blank"
              rel="noreferrer"
              className="border border-[#262626] px-5 py-2.5 text-sm text-[#f5f5f5] transition-colors hover:border-[#22d3ee] hover:text-[#22d3ee]"
            >
              github.com/deyman12
            </a>
          </motion.div>
        </div>
        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.9, delay: 0.4 }}
          className="vertical-jp hidden text-lg tracking-[0.3em] text-[#6b7280] md:block"
          aria-label="One person, and also two"
        >
          一人であり、二人でもある
        </motion.p>
      </div>
      <div className="mt-24 flex items-center gap-3 font-mono text-xs text-[#6b7280]">
        <ArrowDown size={14} className="text-[#22d3ee]" />
        Scroll — about, work, lab
      </div>
    </section>
  )
}
