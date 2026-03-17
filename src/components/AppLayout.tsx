import type { ReactNode } from 'react'
import { MobileNav } from './MobileNav'
import { Sidebar } from './Sidebar'

export function AppLayout({
  activeId,
  children,
}: {
  activeId?: string
  children: ReactNode
}) {
  return (
    <div className="min-h-dvh">
      <MobileNav activeId={activeId} />
      <div className="mx-auto flex w-full max-w-[1240px] gap-6 px-4 pb-16 pt-24 lg:pt-6">
        <Sidebar activeId={activeId} />
        <main className="w-full min-w-0">{children}</main>
      </div>
    </div>
  )
}

