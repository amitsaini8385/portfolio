import { motion } from 'framer-motion'
import { Quote } from 'lucide-react'
import { TESTIMONIALS } from '../content/site'
import { Section } from '../components/Section'

export function TestimonialsSection() {
  return (
    <Section id="testimonials" subtitle="Feedback" title="Testimonials">
      <div className="grid gap-4 sm:grid-cols-2">
        {TESTIMONIALS.map((t, idx) => (
          <motion.article
            key={t.name}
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
                <p className="heading-font text-[16px] font-semibold text-[var(--text)]">
                  {t.name}
                </p>
                <p className="mt-1 text-[13px] text-[var(--muted)]">{t.role}</p>
              </div>
              <div className="grid h-10 w-10 place-items-center rounded-xl border border-[var(--border)] bg-white/[0.02] text-[var(--accent)]">
                <Quote size={18} />
              </div>
            </div>
            <p className="mt-4 text-[14px] leading-relaxed text-[var(--muted)]">
              “{t.quote}”
            </p>
          </motion.article>
        ))}
      </div>
    </Section>
  )
}

