import { motion } from 'framer-motion'
import { SERVICES } from '../content/site'
import { Section } from '../components/Section'

export function ServicesSection() {
  return (
    <Section id="services" subtitle="Services" title="What I Do">
      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
        {SERVICES.map((s, idx) => (
          <motion.article
            key={s.title}
            initial={{ opacity: 0, y: 14 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-120px' }}
            transition={{
              duration: 0.5,
              delay: idx * 0.06,
              ease: [0.16, 1, 0.3, 1],
            }}
            className="card p-5"
          >
            <div className="flex items-start justify-between gap-4">
              <div>
                <h3 className="heading-font text-[18px] font-semibold text-[var(--text)]">
                  {s.title}
                </h3>
                <p className="mt-2 text-[14px] leading-relaxed text-[var(--muted)]">
                  {s.description}
                </p>
              </div>
              <div className="grid h-11 w-11 place-items-center rounded-xl border border-[var(--border)] bg-white/[0.02] text-[var(--accent)]">
                <s.icon size={20} />
              </div>
            </div>
          </motion.article>
        ))}
      </div>
    </Section>
  )
}

