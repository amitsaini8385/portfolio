import { motion } from 'framer-motion'
import { ArrowUpRight } from 'lucide-react'
import { SITE, SOCIAL } from '../content/site'
import { SocialLinks } from '../components/SocialLinks'
import { Button } from '../components/ui/Button'

export function Hero() {
  return (
    <section
      id="home"
      className="scroll-mt-24 overflow-x-clip py-10 sm:py-14"
    >
      <div className="grid items-center gap-8 lg:grid-cols-2">
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-120px' }}
          transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
        >
          <p className="mb-3 text-[12px] tracking-[0.22em] uppercase text-[var(--muted)]">
            {SITE.location}
          </p>
          <h1 className="heading-font text-[44px] leading-[1.04] font-bold tracking-tight text-[var(--text)] sm:text-[56px]">
            {SITE.headlinePrefix}{' '}
            <span className="text-[var(--accent)] tracking-[0.5px]">
              {SITE.accentName}
            </span>
            , <br className="hidden sm:block" />
            {SITE.headlineSuffix}
          </h1>
          <p className="mt-5 max-w-xl text-[15px] leading-relaxed text-[var(--muted)] sm:text-[16px]">
            {SITE.bio}
          </p>

          <div className="mt-7 flex flex-wrap items-center gap-3">
            <a href="#contact">
              <Button variant="primary">
                Let’s Work Together <ArrowUpRight size={18} />
              </Button>
            </a>
            <a href="#portfolio">
              <Button variant="ghost">View Portfolio</Button>
            </a>
          </div>

          <div className="mt-7">
            <SocialLinks items={SOCIAL} />
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, scale: 0.98 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true, margin: '-120px' }}
          transition={{ duration: 0.65, ease: [0.16, 1, 0.3, 1] }}
          className="relative"
        >
          <div className="pointer-events-none absolute -left-10 -top-10 h-52 w-52 rounded-full bg-[radial-gradient(circle,rgba(255,1,79,0.30),transparent_66%)] blur-[2px]" />
          <div className="pointer-events-none absolute -bottom-12 -right-10 h-64 w-64 rounded-full bg-[radial-gradient(circle,rgba(6,182,212,0.16),transparent_62%)] blur-[2px]" />

          <div className="glass-panel neon-ring overflow-hidden rounded-2xl p-5 sm:p-6">
            <div className="relative overflow-hidden rounded-xl border border-[var(--border)] bg-[rgba(17,24,39,0.75)]">
              <img
                src="/profile-placeholder.svg"
                alt=""
                className="h-[320px] w-full object-cover sm:h-[380px]"
              />
              <div className="pointer-events-none absolute inset-0 bg-[linear-gradient(180deg,transparent,rgba(2,6,23,0.55))]" />
              <div className="absolute bottom-4 left-4 right-4 rounded-xl border border-[var(--border)] bg-black/25 p-4 backdrop-blur">
                <p className="heading-font text-[14px] font-semibold text-[var(--text)]">
                  {SITE.role}
                </p>
                <p className="mt-1 text-[13px] text-[var(--muted)]">
                  React • TypeScript • TanStack • Tailwind • Motion
                </p>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  )
}

