import { motion } from 'motion/react'
import type { Project } from '../../data/portfolio'

/**
 * Illustrative, CSS-built visuals for each project. These are deliberately abstract —
 * they hint at the product's structure without pretending to be real screenshots.
 */

const ease = [0.22, 1, 0.36, 1] as const

function Chrome({ title }: { title: string }) {
  return (
    <div className="flex items-center gap-1.5 border-b border-white/[0.07] px-4 py-3">
      <span className="h-2 w-2 rounded-full bg-white/15" />
      <span className="h-2 w-2 rounded-full bg-white/15" />
      <span className="h-2 w-2 rounded-full bg-white/15" />
      <span className="ml-3 font-mono text-[0.62rem] tracking-wider text-white/35">{title}</span>
    </div>
  )
}

function Bar({ left, width, delay, tone = 'accent' }: { left: string; width: string; delay: number; tone?: 'accent' | 'cool' }) {
  return (
    <motion.span
      initial={{ scaleX: 0 }}
      whileInView={{ scaleX: 1 }}
      viewport={{ once: true }}
      transition={{ duration: 0.9, delay, ease }}
      style={{ left, width, transformOrigin: 'left' }}
      className={`absolute top-1/2 h-2.5 -translate-y-1/2 rounded-full ${
        tone === 'accent' ? 'bg-gradient-to-r from-accent-strong to-accent' : 'bg-gradient-to-r from-[#5b7bb5] to-[#8fa8d6]'
      }`}
    />
  )
}

function Ezelogs() {
  const modules = ['Accounting', 'Job Costing', 'Scheduling', 'Chat']
  const rows = [
    { left: '4%', width: '34%', tone: 'accent' as const },
    { left: '22%', width: '42%', tone: 'cool' as const },
    { left: '40%', width: '30%', tone: 'accent' as const },
    { left: '30%', width: '52%', tone: 'cool' as const },
    { left: '58%', width: '34%', tone: 'accent' as const },
  ]
  return (
    <div className="flex h-full flex-col">
      <Chrome title="ezelogs / scheduling" />
      <div className="grid flex-1 grid-cols-[7.5rem_1fr]">
        <div className="space-y-1 border-r border-white/[0.07] p-3">
          {modules.map((m, i) => (
            <div
              key={m}
              className={`rounded-lg px-2.5 py-2 text-[0.68rem] ${
                i === 2 ? 'bg-accent/15 text-accent' : 'text-white/45'
              }`}
            >
              {m}
            </div>
          ))}
          <div className="px-2.5 pt-3 font-mono text-[0.58rem] uppercase tracking-widest text-white/25">+ 46 more</div>
        </div>
        <div className="relative p-4">
          <div className="mb-3 flex justify-between font-mono text-[0.58rem] uppercase tracking-widest text-white/30">
            <span>Gantt</span>
            <span>Week</span>
          </div>
          <div className="relative space-y-3">
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 bg-[linear-gradient(to_right,rgb(255_255_255/0.05)_1px,transparent_1px)] bg-[length:14.28%_100%]"
            />
            {rows.map((r, i) => (
              <div key={i} className="relative h-5">
                <Bar left={r.left} width={r.width} delay={0.15 + i * 0.1} tone={r.tone} />
              </div>
            ))}
          </div>
          <motion.div
            initial={{ opacity: 0, y: 14 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, delay: 0.8, ease }}
            className="absolute bottom-4 right-4 w-[58%] rounded-2xl border border-white/10 bg-ink/80 p-3 shadow-xl backdrop-blur"
          >
            <p className="font-mono text-[0.56rem] uppercase tracking-widest text-accent">AI assistant</p>
            <span className="mt-2 block h-1.5 w-full rounded-full bg-white/15" />
            <span className="mt-1.5 block h-1.5 w-2/3 rounded-full bg-white/10" />
          </motion.div>
        </div>
      </div>
    </div>
  )
}

function Truffle() {
  const tabs = ['Orders', 'Inventory', 'Billing']
  return (
    <div className="flex h-full flex-col">
      <Chrome title="truffle / dashboard" />
      <div className="flex flex-1 flex-col p-4">
        <div className="flex gap-1.5">
          {tabs.map((t, i) => (
            <span
              key={t}
              className={`rounded-full px-3 py-1 text-[0.66rem] ${i === 0 ? 'bg-accent text-accent-ink' : 'border border-white/10 text-white/45'}`}
            >
              {t}
            </span>
          ))}
        </div>
        <div className="mt-4 grid flex-1 grid-cols-[1fr_8.5rem] gap-3">
          <div className="grid grid-cols-2 content-start gap-2.5">
            {[0, 1, 2, 3, 4, 5].map((i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 10 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: 0.1 + i * 0.07, ease }}
                className="rounded-xl border border-white/[0.08] bg-white/[0.03] p-2.5"
              >
                <span className={`block h-1.5 w-8 rounded-full ${i % 3 === 0 ? 'bg-accent/70' : 'bg-white/20'}`} />
                <span className="mt-2 block h-1.5 w-full rounded-full bg-white/10" />
                <span className="mt-1.5 block h-1.5 w-3/5 rounded-full bg-white/10" />
              </motion.div>
            ))}
          </div>
          <div className="flex flex-col rounded-xl border border-white/10 bg-white/[0.04] p-3">
            <p className="font-mono text-[0.56rem] uppercase tracking-widest text-white/35">Bill</p>
            <div className="mt-3 space-y-2">
              {[70, 55, 82, 40].map((w, i) => (
                <span key={i} className="block h-1.5 rounded-full bg-white/15" style={{ width: `${w}%` }} />
              ))}
            </div>
            <div className="mt-auto border-t border-dashed border-white/15 pt-3">
              <span className="block h-2 w-2/3 rounded-full bg-accent" />
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

function TalentTree() {
  // Coordinates share one 100 x 72 space so connectors meet the nodes exactly.
  const W = 24
  const nodes = [
    { label: 'Org structure', x: 5, y: 30, accent: true },
    { label: 'Attendance', x: 40, y: 8 },
    { label: 'Payroll', x: 40, y: 52 },
    { label: 'Assets', x: 72, y: 30 },
  ]
  const paths = [
    'M29 36 C35 36, 35 14, 40 14',
    'M29 36 C35 36, 35 58, 40 58',
    'M64 14 C68 14, 68 36, 72 36',
    'M64 58 C68 58, 68 36, 72 36',
  ]
  return (
    <div className="flex h-full flex-col">
      <Chrome title="talent-tree / workflow builder" />
      <div className="relative flex-1 bg-[radial-gradient(rgb(255_255_255/0.09)_1px,transparent_1px)] [background-size:18px_18px]">
        <svg viewBox="0 0 100 72" preserveAspectRatio="none" className="absolute inset-0 h-full w-full" aria-hidden="true">
          {paths.map((d, i) => (
            <motion.path
              key={d}
              d={d}
              fill="none"
              stroke="rgb(227 183 120 / 0.6)"
              strokeWidth="1.2"
              strokeDasharray="3 2.4"
              vectorEffect="non-scaling-stroke"
              initial={{ pathLength: 0, opacity: 0 }}
              whileInView={{ pathLength: 1, opacity: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 1, delay: 0.3 + i * 0.12, ease }}
            />
          ))}
        </svg>
        {nodes.map((n, i) => (
          <motion.div
            key={n.label}
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.1 + i * 0.1, ease }}
            style={{ left: `${n.x}%`, top: `${(n.y / 72) * 100}%`, width: `${W}%` }}
            className={`absolute flex h-[17%] min-h-[2.6rem] flex-col justify-center rounded-xl border px-2.5 text-[0.64rem] shadow-lg ${
              n.accent ? 'border-accent/50 bg-accent/15 text-accent' : 'border-white/12 bg-raised text-white/70'
            }`}
          >
            <span className="mb-1.5 flex items-center gap-1.5 whitespace-nowrap">
              <span className={`h-1.5 w-1.5 shrink-0 rounded-full ${n.accent ? 'bg-accent' : 'bg-white/35'}`} />
              {n.label}
            </span>
            <span className="block h-1 w-3/4 rounded-full bg-white/10" />
          </motion.div>
        ))}
      </div>
    </div>
  )
}

export function ProjectVisual({ id }: { id: Project['id'] }) {
  return (
    <div className="relative aspect-[5/4] w-full min-h-[21rem] overflow-hidden rounded-2xl border border-white/10 bg-[#0e0e11] shadow-[0_30px_70px_-35px_rgb(0_0_0/0.9)]">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-20 -top-24 h-64 w-64 rounded-full bg-[radial-gradient(closest-side,rgb(227_183_120/0.18),transparent)]"
      />
      {id === 'ezelogs' && <Ezelogs />}
      {id === 'truffle' && <Truffle />}
      {id === 'talent-tree' && <TalentTree />}
    </div>
  )
}
