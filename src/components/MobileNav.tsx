import { useEffect, useState } from 'react'
import { Menu, X } from 'lucide-react'
import { NAV, SITE, SOCIAL } from '../content/site'
import { SocialLinks } from './SocialLinks'

export function MobileNav({ activeId }: { activeId?: string }) {
  const [open, setOpen] = useState(false)

  useEffect(() => {
    if (!open) return
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setOpen(false)
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [open])

  return (
    <div className="lg:hidden">
      <div className="glass-panel neon-ring fixed left-4 right-4 top-4 z-40 flex items-center justify-between rounded-2xl px-4 py-3">
        <div className="flex items-center gap-2">
          <img
            src="/profile-placeholder.svg"
            alt=""
            className="h-9 w-9 rounded-xl border border-[var(--border)] bg-[var(--panel)] object-cover"
          />
          <div className="leading-tight">
            <p className="heading-font text-[13px] font-semibold text-[var(--text)] tracking-[0.5px]">
              <span className="text-[var(--accent)]">{SITE.accentName}</span>
            </p>
            <p className="text-[12px] text-[var(--muted)]">{SITE.role}</p>
          </div>
        </div>
        <button
          type="button"
          onClick={() => setOpen(true)}
          className="inline-flex h-10 w-10 items-center justify-center rounded-xl border border-[var(--border)] bg-white/[0.02] text-[var(--text)]"
          aria-label="Open menu"
        >
          <Menu size={20} />
        </button>
      </div>

      {open ? (
        <div className="fixed inset-0 z-50">
          <button
            type="button"
            className="absolute inset-0 bg-black/60"
            onClick={() => setOpen(false)}
            aria-label="Close menu"
          />
          <div className="glass-panel neon-ring absolute left-4 right-4 top-4 rounded-2xl p-4">
            <div className="flex items-center justify-between">
              <p className="heading-font text-[14px] font-semibold text-[var(--text)]">
                Menu
              </p>
              <button
                type="button"
                onClick={() => setOpen(false)}
                className="inline-flex h-10 w-10 items-center justify-center rounded-xl border border-[var(--border)] bg-white/[0.02] text-[var(--text)]"
                aria-label="Close menu"
              >
                <X size={20} />
              </button>
            </div>

           

            <nav className="mt-4">
              <ul className="m-0 list-none space-y-1 p-0">
                {NAV.map((it) => {
                  const active = it.id === activeId
                  return (
                    <li key={it.id}>
                      <a
                        href={`#${it.id}`}
                        onClick={() => setOpen(false)}
                        className={[
                          'flex items-center justify-between rounded-xl px-3 py-2 text-sm font-semibold transition border',
                          active
                            ? 'bg-[rgba(255,1,79,0.14)] text-[var(--text)] border-[rgba(255,1,79,0.20)]'
                            : 'text-[var(--muted)] hover:text-[var(--text)] hover:bg-white/[0.04] border-transparent',
                        ].join(' ')}
                      >
                        <span>{it.label}</span>
                        <span
                          className={[
                            'h-1.5 w-1.5 rounded-full transition',
                            active ? 'bg-[var(--accent)]' : 'bg-white/15',
                          ].join(' ')}
                          aria-hidden
                        />
                      </a>
                    </li>
                  )
                })}
              </ul>
            </nav>

            <div className="mt-4">
              <SocialLinks items={SOCIAL} size="sm" />
            </div>
          </div>
        </div>
      ) : null}
    </div>
  )
}

