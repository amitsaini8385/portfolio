import { motion } from 'framer-motion'
import { CLIENTS } from '../content/site'
import { Section } from '../components/Section'

export function ClientsSection() {
  return (
    <Section id="clients" subtitle="Trusted by" title="Awesome Clients">
      <div className="grid gap-3 sm:grid-cols-3 lg:grid-cols-6">
        {CLIENTS.map((c, idx) => (
          <motion.div
            key={c.name}
            initial={{ opacity: 0, y: 12 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-120px' }}
            transition={{
              duration: 0.45,
              delay: idx * 0.04,
              ease: [0.16, 1, 0.3, 1],
            }}
            className="card grid h-14 place-items-center px-4"
          >
            <span className="heading-font text-[14px] font-semibold text-[var(--muted)] tracking-[0.14em] uppercase">
              {c.name}
            </span>
          </motion.div>
        ))}
      </div>
    </Section>
  )
}

