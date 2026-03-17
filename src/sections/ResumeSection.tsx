import { motion } from 'framer-motion'
import { EDUCATION, EXPERIENCE } from '../content/site'
import { Section } from '../components/Section'

function Timeline({
  items,
}: {
  items: { title: string; org: string; meta: string; description: string }[]
}) {
  return (
    <div className="space-y-4">
      {items.map((it, idx) => (
        <motion.article
          key={`${it.title}-${it.meta}`}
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
            <div className="min-w-0">
              <h3 className="heading-font text-[18px] font-semibold text-[var(--text)]">
                {it.title}
              </h3>
              <p className="mt-1 text-[13px] text-[var(--muted)]">
                {it.org} • {it.meta}
              </p>
            </div>
            <span className="h-2 w-2 shrink-0 rounded-full bg-[var(--accent)] shadow-[0_0_0_8px_rgba(255,1,79,0.10)]" />
          </div>
          <p className="mt-3 text-[14px] leading-relaxed text-[var(--muted)]">
            {it.description}
          </p>
        </motion.article>
      ))}
    </div>
  )
}

export function ResumeSection() {
  return (
    <Section id="resume" subtitle="Career" title="My Resume">
      <div className="grid gap-6 lg:grid-cols-2">
        <div>
          <p className="mb-3 heading-font text-[18px] font-semibold text-[var(--text)]">
            Education
          </p>
          <Timeline items={EDUCATION} />
        </div>
        <div>
          <p className="mb-3 heading-font text-[18px] font-semibold text-[var(--text)]">
            Experience
          </p>
          <Timeline items={EXPERIENCE} />
        </div>
      </div>
    </Section>
  )
}

