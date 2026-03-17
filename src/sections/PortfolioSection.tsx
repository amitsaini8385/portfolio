import { motion } from 'framer-motion'
import { ArrowUpRight } from 'lucide-react'
import { PORTFOLIO } from '../content/site'
import { Section } from '../components/Section'

export function PortfolioSection() {
  return (
    <Section id="portfolio" subtitle="Showcase" title="My Portfolio">
      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
        {PORTFOLIO.map((p, idx) => (
          <motion.a
            key={p.title}
            href="#contact"
            initial={{ opacity: 0, y: 14 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-120px' }}
            transition={{
              duration: 0.5,
              delay: idx * 0.06,
              ease: [0.16, 1, 0.3, 1],
            }}
            className="card group block overflow-hidden no-underline"
          >
            <div className="relative overflow-hidden">
              <img
                src={p.image}
                alt=""
                className="h-44 w-full object-cover transition duration-300 group-hover:scale-[1.05]"
              />
              <div className="pointer-events-none absolute inset-0 bg-[linear-gradient(180deg,transparent,rgba(2,6,23,0.75))]" />
              <div className="pointer-events-none absolute inset-0 opacity-0 transition duration-200 group-hover:opacity-100 bg-[radial-gradient(circle_at_20%_20%,rgba(255,1,79,0.24),transparent_55%)]" />

              <div className="absolute bottom-3 left-3 right-3 flex items-end justify-between gap-3">
                <div className="min-w-0">
                  <p className="heading-font truncate text-[16px] font-semibold text-[var(--text)]">
                    {p.title}
                  </p>
                  <p className="mt-1 truncate text-[13px] text-[var(--muted)]">
                    {p.subtitle}
                  </p>
                </div>
                <span className="grid h-10 w-10 place-items-center rounded-xl border border-[var(--border)] bg-black/25 text-[var(--accent)] backdrop-blur transition group-hover:border-[rgba(255,1,79,0.35)]">
                  <ArrowUpRight size={18} />
                </span>
              </div>
            </div>

            <div className="flex flex-wrap gap-2 p-4">
              {p.tags.map((t) => (
                <span
                  key={t}
                  className="rounded-full border border-[var(--border)] bg-white/[0.02] px-3 py-1 text-[12px] font-semibold text-[var(--muted)]"
                >
                  {t}
                </span>
              ))}
            </div>
          </motion.a>
        ))}
      </div>
    </Section>
  )
}

