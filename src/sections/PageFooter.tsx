import { SITE } from '../content/site'

export function PageFooter() {
  return (
    <footer className="mt-10 border-t border-[var(--border)] py-8">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <p className="text-[13px] text-[var(--muted)]">
          © {new Date().getFullYear()} {SITE.name}. All rights reserved.
        </p>
        <p className="text-[13px] text-[var(--muted)]">
          Built with TanStack Start • Tailwind • Motion
        </p>
      </div>
    </footer>
  )
}

