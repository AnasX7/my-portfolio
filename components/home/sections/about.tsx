'use client'

import { TextReveal } from '@/components/ui/text-reveal'

import * as m from 'motion/react-m'
import WorkExperience from '@/components/home/work-experience'
import { SkillItem } from '@/components/home/skill-item'
import Education from '@/components/home/education'
import { useTranslations } from 'next-intl'
import { DATA } from '@/data/resume'
import { aboutViewport, getAboutMotion } from '@/components/home/about-motion'
import { useHydratedReducedMotion } from '@/hooks/use-hydrated-reduced-motion'

export default function About() {
  const t = useTranslations()
  const reduceMotion = useHydratedReducedMotion()
  const motion = getAboutMotion(Boolean(reduceMotion))

  return (
    <>
      <section id='experience' className='content-section scroll-mt-24'>
        <div className='section-inner'>
          <m.div
            initial='hidden'
            whileInView='show'
            viewport={aboutViewport}
            variants={motion.section}
            className='grid gap-8 lg:grid-cols-[15rem_minmax(0,1fr)] lg:gap-12'
          >
            <TextReveal as='h2' className='section-title'>
              {t('about.card3.title')}
            </TextReveal>
            <WorkExperience />
          </m.div>
        </div>
      </section>

      <section id='education' className='content-section scroll-mt-24'>
        <div className='section-inner'>
          <m.div
            initial='hidden'
            whileInView='show'
            viewport={aboutViewport}
            variants={motion.section}
            className='grid gap-8 lg:grid-cols-[15rem_minmax(0,1fr)] lg:gap-12'
          >
            <TextReveal as='h2' className='section-title'>
              {t('about.card5.title')}
            </TextReveal>
            <Education />
          </m.div>
        </div>
      </section>

      <section id='skills' className='content-section scroll-mt-24'>
        <div className='section-inner'>
          <m.div
            initial='hidden'
            whileInView='show'
            viewport={aboutViewport}
            variants={motion.section}
            className='flex flex-col gap-7'
          >
            <m.div
              variants={motion.section}
              className='grid gap-8 lg:grid-cols-[15rem_minmax(0,1fr)] lg:gap-12'
            >
              <TextReveal as='h2' className='section-title'>
                {t(DATA.about.card4.titleKey)}
              </TextReveal>
              <m.div variants={motion.list} className='grid min-w-0 gap-y-8 sm:gap-y-10'>
                {DATA.about.card4.skillGroups.map((group) => (
                  <m.div
                    key={group.id}
                    variants={motion.section}
                    className='grid grid-cols-1 gap-y-3 sm:grid-cols-[8rem_minmax(0,1fr)] sm:gap-x-8 sm:gap-y-0'
                  >
                    <TextReveal
                      as='h3'
                      className='text-muted-foreground text-base font-normal sm:text-lg'
                    >
                      {t(group.titleKey)}
                    </TextReveal>
                    <m.div
                      variants={motion.list}
                      className='flex min-w-0 flex-wrap items-center gap-x-4 gap-y-3'
                    >
                      {group.skills.map((skill) => (
                        <m.div key={skill.name} variants={motion.skill}>
                          <SkillItem name={skill.name} logo={skill.logo} />
                        </m.div>
                      ))}
                    </m.div>
                  </m.div>
                ))}
              </m.div>
            </m.div>
          </m.div>
        </div>
      </section>
    </>
  )
}
