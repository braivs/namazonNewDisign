'use client'

import s from '@/components/articles/article-video-link.module.scss'
import cn from 'classnames'
import Link from 'next/link'
import React from 'react'
import {useTranslation} from 'react-i18next'

type Props = {
  children: React.ReactNode
}

export default function ArticleVideoLink({children}: Props) {
  const {t} = useTranslation('articles')

  return (
    <div className={s.row}>
      <div className={s.copy}>{children}</div>
      <Link href="/video" className={cn('tp-btn', 'articleVideoBtn', s.button)}>
        {t('goToVideo')}
      </Link>
    </div>
  )
}
