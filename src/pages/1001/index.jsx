import Head from 'next/head'

import { Card } from '@/components/Card'
import { SimpleLayout } from '@/components/SimpleLayout'
import { milunoApps } from '@/lib/apps'
import { useTranslation } from '@/lib/useTranslation'

// Link-in-bio page for the Miluno studio (@mil_uno_studio). Each card goes
// through /1001/<slug>?c=bio so the bio counts as its own campaign.
export default function Miluno() {
  const { t } = useTranslation()
  return (
    <>
      <Head>
        <title>{t('miluno.title')}</title>
        <meta name="description" content={t('miluno.metaDescription')} />
      </Head>
      <SimpleLayout title={t('miluno.heading')} intro={t('miluno.intro')}>
        <ul role="list" className="grid grid-cols-1 gap-x-12 gap-y-12 sm:grid-cols-2 lg:grid-cols-3">
          {milunoApps.map((app) => (
            <Card as="li" key={app.slug}>
              <div className="relative z-10 flex items-center gap-4">
                {app.icon ? (
                  <img src={app.icon} alt="" className="h-14 w-14 rounded-2xl shadow-md shadow-zinc-800/5 ring-1 ring-zinc-900/5" />
                ) : (
                  <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-purple-500 text-xl font-bold text-white">
                    P
                  </div>
                )}
                <h2 className="text-base font-semibold text-zinc-800 dark:text-zinc-100">
                  <Card.Link href={`/1001/${app.slug}?c=bio`}>{app.name}</Card.Link>
                </h2>
              </div>
              <Card.Description>
                {t(app.web ? `miluno.items.${app.key}` : `apps.items.${app.key}.tagline`)}
              </Card.Description>
              <p className="relative z-10 mt-4 text-sm font-medium text-purple-500 dark:text-purple-400">
                {app.web ? t('miluno.web') : t('miluno.appStore')}
              </p>
            </Card>
          ))}
        </ul>
      </SimpleLayout>
    </>
  )
}
