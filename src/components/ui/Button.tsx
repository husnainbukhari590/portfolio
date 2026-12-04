import { motion } from 'motion/react'
import type { ReactNode } from 'react'

type Variant = 'primary' | 'secondary' | 'ghost'

interface ButtonProps {
  href: string
  children: ReactNode
  variant?: Variant
  icon?: ReactNode
  download?: string | boolean
  external?: boolean
  className?: string
  size?: 'md' | 'sm'
  onClick?: () => void
}

const base =
  'group relative inline-flex items-center justify-center gap-2.5 rounded-full font-medium whitespace-nowrap select-none transition-colors duration-300 will-change-transform'

const variants: Record<Variant, string> = {
  primary: 'bg-accent text-accent-ink hover:bg-[#f0c88f] shadow-[0_10px_30px_-12px_rgb(227_183_120/0.55)]',
  secondary: 'border border-line-strong bg-white/[0.03] text-fg hover:bg-white/[0.08] hover:border-white/30',
  ghost: 'text-fg/80 hover:text-fg',
}

const sizes = { md: 'h-12 px-6 text-[0.95rem]', sm: 'h-10 px-5 text-sm' }

/** Anchor styled as a button, with a subtle press/lift micro-interaction. */
export function Button({
  href,
  children,
  variant = 'primary',
  icon,
  download,
  external,
  className = '',
  size = 'md',
  onClick,
}: ButtonProps) {
  return (
    <motion.a
      href={href}
      download={download}
      onClick={onClick}
      target={external ? '_blank' : undefined}
      rel={external ? 'noopener noreferrer' : undefined}
      className={`${base} ${variants[variant]} ${sizes[size]} ${className}`}
      whileHover={{ y: -2 }}
      whileTap={{ scale: 0.97 }}
      transition={{ type: 'spring', stiffness: 400, damping: 28 }}
    >
      <span>{children}</span>
      {icon && (
        <span className="transition-transform duration-300 ease-out group-hover:translate-x-0.5 group-hover:-translate-y-px">
          {icon}
        </span>
      )}
    </motion.a>
  )
}
