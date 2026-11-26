import { useState, useEffect } from 'react'

export function useScrollspy(sectionIds, offset = 140) {
  const [activeId, setActiveId] = useState('')

  useEffect(() => {
    let rafId = null

    const updateActive = () => {
      rafId = null
      if (window.scrollY < 160) {
        setActiveId('')
        return
      }

      let current = ''
      for (const id of sectionIds) {
        const el = document.getElementById(id)
        if (!el) continue
        const rect = el.getBoundingClientRect()
        if (rect.top <= offset) {
          current = id
        }
      }

      // If near the bottom of the document, activate the last visible section
      if (window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 48) {
        const lastId = sectionIds[sectionIds.length - 1]
        if (lastId) current = lastId
      }

      setActiveId(current)
    }

    const onScroll = () => {
      if (rafId === null) {
        rafId = window.requestAnimationFrame(updateActive)
      }
    }

    updateActive()
    window.addEventListener('scroll', onScroll, { passive: true })
    window.addEventListener('resize', onScroll, { passive: true })

    return () => {
      window.removeEventListener('scroll', onScroll)
      window.removeEventListener('resize', onScroll)
      if (rafId !== null) window.cancelAnimationFrame(rafId)
    }
  }, [sectionIds, offset])

  return activeId
}
