'use client'

import { AnimateView } from 'motion/react-animate-view'
import * as m from 'motion/react-m'
import { usePathname } from 'next/navigation'
import { useRef, type ReactNode } from 'react'
import { useHydratedReducedMotion } from '@/hooks/use-hydrated-reduced-motion'
import SignatureJourney from '@/components/signature-journey'

const transition = { duration: 0.55, ease: [0.22, 1, 0.36, 1] as const }

export function PageTransition({ children }: { children: ReactNode }) {
  const pathname = usePathname()
  const scope = useRef<HTMLDivElement>(null)

  return (
    <div ref={scope}>
      {children}
      {!pathname.endsWith('/privacy') && <SignatureJourney key={pathname} target={scope} />}
    </div>
  )
}

export function ProjectImageTransition({
  name,
  children,
  enabled = true,
}: {
  name: string
  children: ReactNode
  enabled?: boolean
}) {
  const reducedMotion = useHydratedReducedMotion()

  if (reducedMotion || !enabled) return children

  return (
    <AnimateView name={name} transition={transition}>
      {children}
    </AnimateView>
  )
}

export function ScrollReveal({ children, className }: { children: ReactNode; className?: string }) {
  const reducedMotion = useHydratedReducedMotion()

  return (
    <m.div
      className={className}
      initial={reducedMotion ? false : { opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.1 }}
      transition={reducedMotion ? { duration: 0 } : transition}
    >
      {children}
    </m.div>
  )
}
