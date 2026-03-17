import { useState } from 'react'
import { motion } from 'framer-motion'
import { Send } from 'lucide-react'
import { CONTACT_DETAILS, SITE } from '../content/site'
import { Section } from '../components/Section'
import { Button } from '../components/ui/Button'

export function ContactSection() {
  const [name, setName] = useState('')
  const [email, setEmail] = useState('')
  const [message, setMessage] = useState('')

  return (
    <Section id="contact" subtitle="Contact" title="Let’s build something">
      <div className="grid gap-6 lg:grid-cols-[1fr_360px]">
        <motion.form
          initial={{ opacity: 0, y: 12 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-120px' }}
          transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
          className="card p-5"
          onSubmit={(e) => {
            e.preventDefault()
            const subject = encodeURIComponent(`Portfolio inquiry from ${name || 'Someone'}`)
            const body = encodeURIComponent(
              `Name: ${name}\nEmail: ${email}\n\n${message}\n`,
            )
            window.location.href = `mailto:${SITE.contact.email}?subject=${subject}&body=${body}`
          }}
        >
          <div className="grid gap-4 sm:grid-cols-2">
            <label className="grid gap-2">
              <span className="text-[12px] font-semibold text-[var(--muted)]">
                Your name
              </span>
              <input
                value={name}
                onChange={(e) => setName(e.target.value)}
                className="h-11 rounded-xl border border-[var(--border)] bg-white/[0.02] px-3 text-[14px] text-[var(--text)] outline-none focus:border-[rgba(6,182,212,0.45)]"
                placeholder="Amit Kumar"
              />
            </label>
            <label className="grid gap-2">
              <span className="text-[12px] font-semibold text-[var(--muted)]">
                Email
              </span>
              <input
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                type="email"
                className="h-11 rounded-xl border border-[var(--border)] bg-white/[0.02] px-3 text-[14px] text-[var(--text)] outline-none focus:border-[rgba(6,182,212,0.45)]"
                placeholder="you@company.com"
              />
            </label>
          </div>

          <label className="mt-4 grid gap-2">
            <span className="text-[12px] font-semibold text-[var(--muted)]">
              Message
            </span>
            <textarea
              value={message}
              onChange={(e) => setMessage(e.target.value)}
              rows={6}
              className="resize-none rounded-xl border border-[var(--border)] bg-white/[0.02] px-3 py-3 text-[14px] text-[var(--text)] outline-none focus:border-[rgba(6,182,212,0.45)]"
              placeholder="Tell me about your project, timeline, and goals."
            />
          </label>

          <div className="mt-4 flex flex-wrap items-center justify-between gap-3">
            <p className="text-[12px] text-[var(--muted)]">
              Prefer email?{' '}
              <a
                href={`mailto:${SITE.contact.email}`}
                className="text-[var(--accent)]"
              >
                {SITE.contact.email}
              </a>
            </p>
            <Button variant="primary" type="submit">
              Send Message <Send size={18} />
            </Button>
          </div>
        </motion.form>

        <motion.aside
          initial={{ opacity: 0, y: 12 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-120px' }}
          transition={{ duration: 0.5, delay: 0.08, ease: [0.16, 1, 0.3, 1] }}
          className="card p-5"
        >
          <p className="heading-font text-[18px] font-semibold text-[var(--text)]">
            Details
          </p>
          <div className="mt-4 space-y-3">
            {CONTACT_DETAILS.map((d) => (
              <div key={d.label} className="flex items-center gap-3">
                <div className="grid h-10 w-10 place-items-center rounded-xl border border-[var(--border)] bg-white/[0.02] text-[var(--accent)]">
                  <d.icon size={18} />
                </div>
                <div className="min-w-0">
                  <p className="text-[12px] font-semibold text-[var(--muted)]">
                    {d.label}
                  </p>
                  <p className="truncate text-[14px] text-[var(--text)]">
                    {d.value}
                  </p>
                </div>
              </div>
            ))}
          </div>

          <div className="mt-6 rounded-xl border border-[var(--border)] bg-[radial-gradient(circle_at_20%_20%,rgba(255,1,79,0.14),transparent_55%)] p-4">
            <p className="heading-font text-[14px] font-semibold text-[var(--text)]">
              Availability
            </p>
            <p className="mt-2 text-[13px] text-[var(--muted)]">
              Open for new projects. Typical response time: within 24 hours.
            </p>
          </div>
        </motion.aside>
      </div>
    </Section>
  )
}

