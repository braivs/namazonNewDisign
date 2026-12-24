'use client'

import s from '@/components/articles/article-membership-cta.module.scss'
import cn from 'classnames'
import Link from 'next/link'
import React from 'react'
import {useTranslation} from 'react-i18next'

export default function ArticleMembershipCta() {
  const {t} = useTranslation('articles')

  return (
    <aside className={s.box}>
      <h4 className={s.title}>{t('membershipCta.title')}</h4>
      <p className={s.text}>{t('membershipCta.text')}</p>
      <Link href="/join-us" className={cn('tp-btn', 'articleVideoBtn', s.button)}>
        {t('membershipCta.button')}
      </Link>
    </aside>
  )
}
