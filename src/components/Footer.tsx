import GithubIcon from './GithubIcon'
import Logo from './Logo'

export default function Footer() {
  return (
    <footer className="border-t border-[#262626]">
      <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-6 px-5 py-12">
        <Logo size="sm" />
        <p className="font-mono text-xs text-[#6b7280]">
          they man, can be one, can be two.
        </p>
        <a
          href="https://github.com/deyman12"
          target="_blank"
          rel="noreferrer"
          className="flex items-center gap-2 font-mono text-xs text-[#9ca3af] transition-colors hover:text-[#22d3ee]"
        >
          <GithubIcon size={14} />
          github.com/deyman12
        </a>
      </div>
      <div className="border-t border-[#262626] py-4 text-center font-mono text-[11px] text-[#6b7280]">
        deyman12.github.io — built with Vite + React, static only.
      </div>
    </footer>
  )
}
