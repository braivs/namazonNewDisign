'use client'

import Head from 'next/head'
import {useTranslation} from 'react-i18next'

type SeoPageKey =
  | 'home'
  | 'video'
  | 'girls'
  | 'competitions'
  | 'contact'
  | 'joinUs'
  | 'article'
  | 'vladimirUstimovMemory'

interface SEOProps {
  pageTitleKey?: SeoPageKey
  pageTitle?: string
  articleSlug?: string
}

const SEO = ({pageTitleKey, pageTitle, articleSlug}: SEOProps) => {
  const {t} = useTranslation(['seo', 'articles'])
  const title = articleSlug
    ? t(`articles:${articleSlug}.title`)
    : pageTitleKey
      ? t(`seo:pages.${pageTitleKey}`)
      : pageTitle

  return (
    <Head>
      <title>{title && `${title} - ${t('seo:suffix')}`}</title>
      <meta httpEquiv="x-ua-compatible" content="ie=edge" />
      <meta name="description" content={t('seo:description')} />
      <meta name="robots" content="index, follow" />
      <meta name="viewport" content="width=device-width, initial-scale=1, shrink-to-fit=no" />
      <link rel="icon" href="/favicon.ico" />
    </Head>
  )
}

export default SEO
