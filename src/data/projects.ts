export type Category = 'Security' | 'Motion' | 'Tools'

export interface Project {
  name: string
  repo: string
  kanji: string
  category: Category
  description: string
  stack: string[]
}

const GH = 'https://github.com/deyman12'

export const projects: Project[] = [
  {
    name: 'crypto-forensics-lab',
    repo: `${GH}/crypto-forensics-lab`,
    kanji: '解析',
    category: 'Security',
    description:
      'An educational lab for crypto forensics and applied cryptography. 151 rounds of experiments, from seed recovery and lattice attacks to post-quantum signatures — all on synthetic wallets, all reproducible.',
    stack: ['Python', 'fpylll', 'GitHub Pages'],
  },
  {
    name: 'crypto-tools-gui',
    repo: `${GH}/crypto-tools-gui`,
    kanji: '道具',
    category: 'Tools',
    description:
      'One offline window for the whole crypto toolkit fleet. 53 standalone tools — seed recovery, signing, auditing, encryption — wrapped in a single PySide6 app with Linux, Windows, and macOS builds.',
    stack: ['Python', 'PySide6', 'Offline'],
  },
  {
    name: 'illust-alive',
    repo: `${GH}/illust-alive`,
    kanji: '絵画',
    category: 'Motion',
    description:
      'A browser-only image-to-2.5D-animation studio. Paint a hair mask, place two eye points, and a still illustration starts breathing, blinking, and swaying — rendered live in WebGL2, exported as MP4 or WebM.',
    stack: ['React', 'WebGL2', 'WebCodecs'],
  },
  {
    name: 'lyric-motion-lab',
    repo: `${GH}/lyric-motion-lab`,
    kanji: '歌詞',
    category: 'Motion',
    description:
      'Experiments in lyric motion: full-scene camera movement, parallax, animated light and shadow, and typography synced to the song. The engine behind several complete lyric videos.',
    stack: ['TypeScript', 'Canvas', 'WebGL'],
  },
  {
    name: 'seed-rescue',
    repo: `${GH}/seed-rescue`,
    kanji: '回復',
    category: 'Security',
    description:
      'Recover your own BIP39 wallet: missing words, a forgotten passphrase, or a mistyped word. Standard-library only, offline, with resumable two-word recovery and an honest cost estimate before it starts.',
    stack: ['Python', 'BIP39', 'Stdlib only'],
  },
  {
    name: 'sealbox',
    repo: `${GH}/sealbox`,
    kanji: '封印',
    category: 'Security',
    description:
      'Encrypt files to a public key or a passphrase. X25519 key exchange with ChaCha20-Poly1305, in a small offline CLI that does one thing and does it well.',
    stack: ['Python', 'X25519', 'ChaCha20-Poly1305'],
  },
]
