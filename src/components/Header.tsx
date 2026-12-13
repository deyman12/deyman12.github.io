import GithubIcon from './GithubIcon'
import Logo from './Logo'

const links = [
  { label: 'About', jp: '概要', href: '#about' },
  { label: 'Work', jp: '作品', href: '#work' },
  { label: 'Lab', jp: '研究室', href: '#lab' },
]

export default function Header() {
  return (
    <header className="fixed inset-x-0 top-0 z-50 border-b border-[#262626] bg-[#0a0a0a]/90 backdrop-blur">
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between px-5">
        <a href="#top" aria-label="G12 home">
          <Logo />
        </a>
        <nav className="flex items-center gap-6">
          {links.map((l) => (
            <a
              key={l.href}
              href={l.href}
              className="group flex items-baseline gap-1.5 text-sm text-[#9ca3af] transition-colors hover:text-[#f5f5f5]"
            >
              <span className="font-jp text-xs text-[#22d3ee]">{l.jp}</span>
              {l.label}
            </a>
          ))}
          <a
            href="https://github.com/deyman12"
            target="_blank"
            rel="noreferrer"
            className="flex items-center gap-2 border border-[#262626] px-3 py-1.5 font-mono text-xs text-[#f5f5f5] transition-colors hover:border-[#22d3ee] hover:text-[#22d3ee]"
          >
            <GithubIcon size={14} />
            github.com/deyman12
          </a>
        </nav>
      </div>
    </header>
  )
}
