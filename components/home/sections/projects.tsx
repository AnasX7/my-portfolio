'use client'

import { TextReveal } from '@/components/ui/text-reveal'
import { useRef } from 'react'
import { useInView } from 'motion/react'
import * as m from 'motion/react-m'
import { useHydratedReducedMotion } from '@/hooks/use-hydrated-reduced-motion'
import { useSignatureWelcome } from '@/components/signature-entrance'
import { ProjectImageTransition } from '@/components/ui/page-transition'

import { useTranslations } from 'next-intl'
import Image from 'next/image'
import { HugeiconsIcon } from '@hugeicons/react'
import { Add01Icon } from '@hugeicons/core-free-icons'
import { DATA } from '@/data/resume'
import { Link } from '@/i18n/navigation'
import { AnimatedButtonContent, buttonVariants } from '@/components/ui/button'

export default function Projects({
  excludeId,
  limit,
  titleKey = 'projects.showcaseTitle',
  headerAction,
  headingLevel = 2,
  showMoreLink = false,
  imageTransition = true,
}: {
  excludeId?: string
  limit?: number
  titleKey?: string | null
  headerAction?: React.ReactNode
  headingLevel?: 1 | 2
  showMoreLink?: boolean
  imageTransition?: boolean
}) {
  const t = useTranslations()
  const CardHeading = titleKey ? 'h3' : 'h2'
  const trigger = useRef<HTMLDivElement>(null)
  const inView = useInView(trigger, { once: true, margin: '0px 0px -96px 0px' })
  const reducedMotion = useHydratedReducedMotion()
  const welcoming = useSignatureWelcome()
  const revealed = reducedMotion || (inView && !welcoming)

  return (
    <section id='projects' className='content-section relative scroll-mt-20'>
      <div className='section-inner'>
        {(titleKey || headerAction) && (
          <div
            className={
              headerAction
                ? 'mb-8 flex flex-wrap items-center justify-between gap-4'
                : 'mb-10 sm:mb-12'
            }
          >
            {titleKey && (
              <TextReveal
                as={headingLevel === 1 ? 'h1' : 'h2'}
                className={headingLevel === 1 ? 'page-title' : 'section-title'}
              >
                {t(titleKey)}
              </TextReveal>
            )}
            {headerAction}
          </div>
        )}
        <div className='relative'>
          {/* Observe the grid's resting top, independent of its animated height and position. */}
          <div
            ref={trigger}
            aria-hidden='true'
            className='pointer-events-none absolute top-0 h-px w-full'
          />
          <m.div
            data-project-grid=''
            initial={{ opacity: 0, y: 96 }}
            animate={revealed ? { opacity: 1, y: 0 } : { opacity: 0, y: 96 }}
            transition={
              reducedMotion
                ? { duration: 0 }
                : {
                    y: { duration: 0.85, ease: [0.22, 1, 0.36, 1] },
                    opacity: { duration: 0.45, ease: 'easeOut' },
                  }
            }
            className='grid gap-x-8 gap-y-10 focus-within:transform-none! focus-within:opacity-100! motion-reduce:transform-none! motion-reduce:opacity-100! sm:gap-y-14 md:grid-cols-2'
          >
            {DATA.projects.cards
              .filter((project) => project.id !== excludeId)
              .slice(0, limit)
              .map((project, index) => {
                const href = `/projects/${project.id}`
                const action = t('projects.viewDetails')

                return (
                  <article
                    key={project.id}
                    className={`project-tile group min-w-0 ${index === 0 && !excludeId ? 'md:col-span-2' : ''}`}
                  >
                    <Link
                      href={href}
                      prefetch={true}
                      aria-label={`${action}: ${t(project.titleKey)}`}
                      className='project-tile-link focus-visible:outline-foreground block rounded-2xl focus-visible:outline-2 focus-visible:outline-offset-8'
                    >
                      <ProjectImageTransition
                        name={`project-${project.id}-image-0`}
                        enabled={imageTransition}
                      >
                        <div className='bg-muted relative aspect-[2/1] overflow-hidden rounded-2xl'>
                          <Image
                            src={project.images[0]}
                            alt={t(project.imageAltKeys[0])}
                            fill
                            quality={90}
                            sizes={
                              index === 0 && !excludeId
                                ? '(min-width: 1200px) 1104px, calc(100vw - 48px)'
                                : '(min-width: 1200px) 536px, (min-width: 768px) 50vw, calc(100vw - 48px)'
                            }
                            className='object-cover object-top'
                          />
                        </div>
                      </ProjectImageTransition>
                      <div className='flex flex-col items-start gap-4 pt-5 sm:flex-row sm:justify-between sm:gap-6 sm:pt-6'>
                        <div className='min-w-0'>
                          <TextReveal
                            as={CardHeading}
                            className='text-foreground text-2xl leading-tight font-semibold tracking-tight sm:text-3xl'
                          >
                            {t(`projects.slugs.${project.id}`)}
                          </TextReveal>
                          <TextReveal
                            as='p'
                            delay={0.08}
                            className='text-muted-foreground mt-2 max-w-2xl text-base leading-relaxed'
                          >
                            {t(`projects.summaries.${project.id}`)}
                          </TextReveal>
                        </div>
                        <span className='text-foreground inline-flex min-h-11 shrink-0 items-center gap-2 text-sm font-medium underline-offset-4 group-focus-within:underline group-hover:underline'>
                          {action}
                          <HugeiconsIcon icon={Add01Icon} aria-hidden='true' className='size-4' />
                        </span>
                      </div>
                    </Link>
                  </article>
                )
              })}
          </m.div>
        </div>
        {showMoreLink && (
          <div className='mt-8 flex justify-center sm:mt-10'>
            <Link
              href='/projects'
              className={buttonVariants({
                variant: 'secondary',
                size: 'lg',
              })}
            >
              <AnimatedButtonContent>{t('projects.fewMore')}</AnimatedButtonContent>
            </Link>
          </div>
        )}
      </div>
    </section>
  )
}
