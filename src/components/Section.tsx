import type { ReactNode } from 'react'
import { motion } from 'framer-motion'

export function Section({
  id,
  title,
  subtitle,
  children,
}: {
  id: string
  title: string
  subtitle?: string
  children: ReactNode
}) {
  return (
    <section id={id} className="scroll-mt-24 py-10 sm:py-12">
      <motion.div
        initial={{ opacity: 0, y: 14 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: '-120px' }}
        transition={{ duration: 0.55, ease: [0.16, 1, 0.3, 1] }}
      >
        <div className="mb-6 sm:mb-7">
          <p className="mb-2 text-[12px] tracking-[0.22em] uppercase text-[var(--muted)]">
            {subtitle ?? '—'}
          </p>
          <h2 className="heading-font text-[28px] leading-tight font-semibold text-[var(--text)] sm:text-[34px]">
            {title}
          </h2>
          <div className="mt-3 h-px w-24 bg-[linear-gradient(90deg,var(--accent),transparent)]" />
        </div>
      </motion.div>

      {children}
    </section>
  )
}

