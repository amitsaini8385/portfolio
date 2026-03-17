import { useEffect, useState } from 'react'

export function useActiveSection(sectionIds: string[]) {
  const [activeId, setActiveId] = useState(sectionIds[0] ?? '')

  useEffect(() => {
    if (typeof window === 'undefined') return
    const elements = sectionIds
      .map((id) => document.getElementById(id))
      .filter(Boolean) as HTMLElement[]
    if (!elements.length) return

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((e) => e.isIntersecting)
          .sort((a, b) => (b.intersectionRatio ?? 0) - (a.intersectionRatio ?? 0))
        const top = visible[0]
        if (top?.target?.id) setActiveId(top.target.id)
      },
      {
        root: null,
        rootMargin: '-20% 0px -70% 0px',
        threshold: [0.12, 0.2, 0.35, 0.5],
      },
    )

    for (const el of elements) observer.observe(el)
    return () => observer.disconnect()
  }, [sectionIds])

  return activeId
}

