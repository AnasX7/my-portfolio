import { TextReveal, TextRevealGroup } from '@/components/ui/text-reveal'
import { getLocale, getTranslations } from 'next-intl/server'
import { pageMetadata } from '@/lib/seo'

export async function generateMetadata() {
  const t = await getTranslations()
  return pageMetadata({
    locale: await getLocale(),
    path: '/privacy',
    title: `${t('contact.privacy.title')} | ${t('common.name')}`,
    description: t('seo.privacyDescription'),
  })
}

export default async function PrivacyPage() {
  const t = await getTranslations('contact.privacy')
  return (
    <main className='main-frame pt-32 pb-24 sm:pt-40 sm:pb-32'>
      <div className='section-inner'>
        <div className='max-w-3xl'>
          <TextReveal as='h1' className='page-title mb-10 sm:mb-14'>
            {t('title')}
          </TextReveal>
          <div className='text-muted-foreground space-y-8 text-base leading-loose sm:text-lg'>
            <TextRevealGroup className='space-y-8'>
              <TextReveal as='p'>{t('message')}</TextReveal>
              <TextReveal as='p'>{t('verification')}</TextReveal>
            </TextRevealGroup>
            <a
              className='text-foreground underline underline-offset-4'
              href='https://www.cloudflare.com/turnstile-privacy-policy/'
            >
              {t('cloudflare')}
            </a>
          </div>
        </div>
      </div>
    </main>
  )
}
