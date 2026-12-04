'use client'

import { useEffect, useRef, type ReactNode } from 'react'
import { useSmoothScroll } from '@/components/smooth-scroll-provider'

export function ActivityScrollArea({ label, children }: { label: string; children: ReactNode }) {
  const ref = useRef<HTMLDivElement>(null)
  const { enabled } = useSmoothScroll()

  useEffect(() => {
    const area = ref.current
    if (!area) return

    const onWheel = (event: WheelEvent) => {
      if (event.defaultPrevented || event.ctrlKey) return

      if (event.shiftKey) {
        // Let the browser translate Shift-wheel into horizontal chart scrolling.
        event.stopPropagation()
        return
      }

      if (!event.cancelable) return

      if (
        enabled ||
        event.deltaX === 0 ||
        Math.abs(event.deltaY) <= Math.abs(event.deltaX) ||
        area.scrollWidth <= area.clientWidth
      )
        return

      // A native horizontal scroller can consume both axes, even for tiny X drift.
      const unit =
        event.deltaMode === 1
          ? parseFloat(getComputedStyle(area).lineHeight) || 16
          : event.deltaMode === 2
            ? window.innerHeight
            : 1
      event.preventDefault()
      window.scrollBy({ top: event.deltaY * unit, behavior: 'instant' })
    }

    area.addEventListener('wheel', onWheel, { passive: false })
    return () => area.removeEventListener('wheel', onWheel)
  }, [enabled])

  return (
    <div
      ref={ref}
      role='region'
      aria-label={label}
      tabIndex={0}
      dir='rtl'
      className='focus-visible:outline-ring relative overflow-x-auto rounded-lg focus-visible:outline-2 focus-visible:outline-offset-4'
      data-lenis-prevent-horizontal
    >
      {children}
    </div>
  )
}
