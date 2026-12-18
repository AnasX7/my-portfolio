'use client'

import { TextReveal } from '@/components/ui/text-reveal'
import { useTranslations } from 'next-intl'
import * as m from 'motion/react-m'
import { Portrait } from '@/components/home/portrait'
import { Download01Icon } from '@hugeicons/core-free-icons'
import { MagneticLinkPreview } from '@/components/ui/magnetic-link-preview'
import { DATA } from '@/data/resume'
import ShinyText from '@/components/ui/shiny-text'
import Logos from '@/components/home/sections/logos'
import { Link } from '@/i18n/navigation'
import { AnimatedButtonContent, buttonVariants } from '@/components/ui/button'
import { useSignatureWelcome } from '@/components/signature-entrance'

export default function HeroV2() {
  const t = useTranslations()
  const welcoming = useSignatureWelcome()
  const staggerContainer = {
    hidden: {},
    visible: {
      transition: {
        staggerChildren: 0.15,
        delayChildren: 0.3,
      },
    },
  }

  const staggerItem = {
    hidden: {
      opacity: 0,
      y: 30,
    },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: 0.8,
        ease: [0.25, 0.46, 0.45, 0.94],
      },
    },
  } as const

  return (
    <m.section
      id='home'
      className='relative isolate flex w-full flex-col items-center overflow-hidden pt-32 pb-12 sm:pt-36 sm:pb-16 lg:pt-44 lg:pb-20'
    >
      <m.div
        variants={staggerContainer}
        initial='hidden'
        animate={welcoming ? 'hidden' : 'visible'}
        className='section-inner grid items-center gap-10 lg:grid-cols-[1.35fr_1fr] lg:gap-16'
      >
        <div className='min-w-0 space-y-7 text-start'>
          <div className='max-w-3xl'>
            <TextReveal as='h1' className='page-title'>
              <span className='text-foreground'>{t(DATA.hero.titleKey)}</span>{' '}
              <span className='text-muted-foreground'>{t(DATA.hero.highlightKey)}</span>
            </TextReveal>
          </div>

          <div className='max-w-xl'>
            <TextReveal
              as='p'
              delay={0.08}
              className='text-muted-foreground text-base leading-relaxed font-normal text-pretty sm:text-lg'
            >
              {t(DATA.hero.subtitle)}
            </TextReveal>
          </div>

          <m.div variants={staggerItem} className='flex flex-wrap items-center gap-3 pt-1'>
            <m.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}>
              <MagneticLinkPreview
                url={DATA.profile.resumeURL}
                icon={Download01Icon}
                variant='primary'
              >
                <ShinyText text={t(DATA.hero.cta)} disabled={false} speed={3} />
              </MagneticLinkPreview>
            </m.div>

            <Link href='/#projects' className={buttonVariants({ variant: 'secondary' })}>
              <AnimatedButtonContent>{t('hero.viewWork')}</AnimatedButtonContent>
            </Link>
          </m.div>
        </div>
        <m.div
          variants={staggerItem}
          className='mx-auto w-full max-w-72 sm:max-w-sm lg:max-w-[420px]'
        >
          <div data-portrait-source className='relative aspect-square w-full'>
            <Portrait />
          </div>
        </m.div>
      </m.div>
      <div className='section-inner mt-12 sm:mt-16 lg:mt-20'>
        <Logos />
      </div>
    </m.section>
  )
}
