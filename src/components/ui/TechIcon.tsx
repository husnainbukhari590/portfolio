import type { SimpleIcon } from 'simple-icons'
import {
  siBootstrap,
  siCss,
  siExpress,
  siFirebase,
  siGit,
  siGithub,
  siGooglechrome,
  siHtml5,
  siJavascript,
  siJsonwebtokens,
  siMongodb,
  siMui,
  siNetlify,
  siNextdotjs,
  siNodedotjs,
  siNpm,
  siPostman,
  siReact,
  siReactquery,
  siRedux,
  siShadcnui,
  siSocketdotio,
  siTailwindcss,
  siTypescript,
  siVercel,
  siYarn,
} from 'simple-icons'
import { Cloud, Code2, Database, HardDrive, Plug, Radio, Rocket, Server } from 'lucide-react'
import type { LucideIcon } from 'lucide-react'


interface IconDef {
  si?: SimpleIcon
  lucide?: LucideIcon
  color?: string
}

/** Brand glyphs come from simple-icons; brands it doesn't carry fall back to a neutral Lucide icon. */
const registry: Record<string, IconDef> = {
  react: { si: siReact },
  nextjs: { si: siNextdotjs },
  typescript: { si: siTypescript },
  javascript: { si: siJavascript, color: '#c9a400' },
  html5: { si: siHtml5 },
  css: { si: siCss },
  tailwind: { si: siTailwindcss },
  mui: { si: siMui },
  shadcn: { si: siShadcnui },
  bootstrap: { si: siBootstrap },
  nodejs: { si: siNodedotjs },
  express: { si: siExpress },
  rest: { lucide: Plug, color: '#3b5bdb' },
  websockets: { lucide: Radio, color: '#0f766e' },
  socketio: { si: siSocketdotio },
  jwt: { si: siJsonwebtokens },
  mongodb: { si: siMongodb },
  firebase: { si: siFirebase },
  firestore: { si: siFirebase },
  redux: { si: siRedux },
  zustand: { lucide: Database, color: '#8a5a2b' },
  reactquery: { si: siReactquery },
  aws: { lucide: Cloud, color: '#d97706' },
  amplify: { lucide: Rocket, color: '#c2410c' },
  s3: { lucide: HardDrive, color: '#15803d' },
  vercel: { si: siVercel },
  netlify: { si: siNetlify, color: '#0a8f8a' },
  git: { si: siGit },
  github: { si: siGithub },
  postman: { si: siPostman },
  vscode: { lucide: Code2, color: '#0b6bcb' },
  npm: { si: siNpm },
  yarn: { si: siYarn },
  chrome: { si: siGooglechrome, color: '#1a73e8' },
  server: { lucide: Server },
}

/** Ensure very light brand colours stay legible on the light skills cards. */
function readable(hex: string): string {
  const n = parseInt(hex.replace('#', ''), 16)
  const r = (n >> 16) & 255
  const g = (n >> 8) & 255
  const b = n & 255
  const lum = (0.2126 * r + 0.7152 * g + 0.0722 * b) / 255
  return lum > 0.72 ? '#3a3631' : `#${hex.replace('#', '')}`
}

export function techColor(key: string): string {
  const def = registry[key]
  if (!def) return '#3a3631'
  if (def.color) return def.color
  return def.si ? readable(def.si.hex) : '#3a3631'
}

interface TechIconProps {
  name: string
  size?: number
  className?: string
  /** Force a single colour (used on dark surfaces). Defaults to the brand colour. */
  color?: string
}

export function TechIcon({ name, size = 24, className, color }: TechIconProps) {
  const def = registry[name] ?? { lucide: Code2 }
  const fill = color ?? techColor(name)
  if (def.si) {
    return (
      <svg
        viewBox="0 0 24 24"
        width={size}
        height={size}
        className={className}
        role="img"
        aria-hidden="true"
        focusable="false"
        fill={fill}
      >
        <path d={def.si.path} />
      </svg>
    )
  }
  const Fallback = def.lucide ?? Code2
  return <Fallback size={size} className={className} color={fill} aria-hidden="true" strokeWidth={1.75} />
}
