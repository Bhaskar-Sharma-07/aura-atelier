'use client'

import { MotionConfig, motion, type HTMLMotionProps } from 'framer-motion'

export const LUXE_EASE = [0.22, 1, 0.36, 1] as const

export const SPRING_PANEL = { type: 'spring', stiffness: 260, damping: 34, mass: 0.9 } as const

export function MotionRoot({ children }: { children: React.ReactNode }) {
  return <MotionConfig reducedMotion="user">{children}</MotionConfig>
}

type RevealProps = HTMLMotionProps<'div'> & { delay?: number }

export function Reveal({ delay = 0, children, ...props }: RevealProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-80px' }}
      transition={{ duration: 0.9, delay, ease: LUXE_EASE }}
      {...props}
    >
      {children}
    </motion.div>
  )
}

export function MaskLine({ children, delay = 0, className = '' }: { children: React.ReactNode; delay?: number; className?: string }) {
  return (
    <span className={`block overflow-hidden pb-[0.08em] ${className}`}>
      <motion.span
        className="block will-change-transform"
        initial={{ y: '110%' }}
        animate={{ y: '0%' }}
        transition={{ duration: 1.1, delay, ease: LUXE_EASE }}
      >
        {children}
      </motion.span>
    </span>
  )
}
