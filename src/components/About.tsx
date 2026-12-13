import { motion } from 'motion/react'
import { Binary, BookOpen, Globe, Microscope, Sparkles } from 'lucide-react'

const interests = [
  {
    icon: Binary,
    jp: '解析',
    title: 'Reverse engineering',
    text: 'Taking systems apart — binaries, protocols, black boxes — to learn how they really work.',
  },
  {
    icon: Globe,
    jp: '収集',
    title: 'Scraping',
    text: 'Gathering what is scattered across the web and turning it into something structured and usable.',
  },
  {
    icon: Sparkles,
    jp: '人工知能',
    title: 'Exploring AI',
    text: 'Testing models, pipelines, and tools hands-on — not just reading about them.',
  },
  {
    icon: Microscope,
    jp: '研究',
    title: 'Research',
    text: 'Going deep on a topic until the mental model is solid, then writing it down so it stays solid.',
  },
  {
    icon: BookOpen,
    jp: '学習',
    title: 'Learning new things',
    text: 'New languages, new domains, new tools. Curiosity is the whole operating system.',
  },
]

export default function About() {
  return (
    <section id="about" className="border-t border-[#262626]">
      <div className="mx-auto max-w-6xl px-5 py-24">
        <div className="flex items-baseline gap-3">
          <span className="font-jp text-sm text-[#22d3ee]">概要</span>
          <h2 className="text-2xl font-medium text-[#f5f5f5]">About</h2>
        </div>
        <p className="mt-6 max-w-2xl text-lg leading-relaxed text-[#9ca3af]">
          I go by deyman12 — that is the whole identity here. No real name,
          no resume, no biography. What I do is public: I learn by taking
          things apart, and I share what survives the process as open tools
          and experiments.
        </p>
        <div className="mt-12 grid gap-px bg-[#262626] sm:grid-cols-2 lg:grid-cols-3">
          {interests.map((item, i) => (
            <motion.article
              key={item.title}
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-40px' }}
              transition={{ duration: 0.5, delay: i * 0.06 }}
              className="bg-[#111111] p-6"
            >
              <div className="flex items-center justify-between">
                <item.icon size={20} className="text-[#22d3ee]" />
                <span className="font-jp text-sm text-[#6b7280]">
                  {item.jp}
                </span>
              </div>
              <h3 className="mt-5 text-base font-medium text-[#f5f5f5]">
                {item.title}
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-[#9ca3af]">
                {item.text}
              </p>
            </motion.article>
          ))}
          <motion.article
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-40px' }}
            transition={{ duration: 0.5, delay: 0.3 }}
            className="flex flex-col justify-between bg-[#0a0a0a] p-6"
          >
            <p className="font-jp text-sm text-[#6b7280]">匿名</p>
            <p className="mt-5 text-sm leading-relaxed text-[#9ca3af]">
              Anonymous by design. The work speaks; the person behind it
              stays out of frame.
            </p>
          </motion.article>
        </div>
      </div>
    </section>
  )
}
