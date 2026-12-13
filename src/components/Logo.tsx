interface LogoProps {
  size?: 'sm' | 'md'
}

/**
 * G12 wordmark + 十二 mark.
 * The kanji sit side by side in a flex row (nowrap, line-height 1)
 * so neither character can stack or clip out of the box.
 */
export default function Logo({ size = 'md' }: LogoProps) {
  const box = size === 'sm' ? 'h-9 w-9 text-base' : 'h-11 w-11 text-xl'
  return (
    <span className="flex items-center gap-2.5">
      <span
        className={`logo-mark ${box} border border-[#262626] bg-[#111111] text-[#22d3ee]`}
        aria-label="Twelve"
      >
        十二
      </span>
      <span className="flex flex-col leading-none">
        <span className="font-mono text-sm font-medium tracking-[0.2em] text-[#f5f5f5]">
          G12
        </span>
        <span className="mt-1 font-jp text-[11px] text-[#9ca3af]">デイマン</span>
      </span>
    </span>
  )
}
