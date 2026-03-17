import type { SocialLink } from '../content/site'

export function SocialLinks({
  items,
  size = 'md',
}: {
  items: SocialLink[]
  size?: 'sm' | 'md'
}) {
  const dims = size === 'sm' ? 'h-9 w-9' : 'h-10 w-10'
  const icon = size === 'sm' ? 18 : 20

  return (
    <div className="flex flex-wrap gap-2">
      {items.map((it) => (
        <a
          key={it.label}
          href={it.href}
          target="_blank"
          rel="noopener noreferrer"
          aria-label={it.label}
          className={[
            'inline-flex items-center justify-center rounded-lg border border-[var(--border)] bg-white/[0.02] text-[var(--muted)]',
            'hover:text-[var(--accent)] hover:border-[rgba(255,1,79,0.35)] hover:bg-white/[0.04] transition',
            dims,
          ].join(' ')}
        >
          <it.icon size={icon} />
        </a>
      ))}
    </div>
  )
}

