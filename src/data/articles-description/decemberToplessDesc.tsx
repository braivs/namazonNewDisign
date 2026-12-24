'use client'

import imgMain from 'public/assets/img/December_2026_topless_update.jpg'
import sC from '@/common/styles.module.scss'
import ArticleTitleRow from '@/components/articles/article-title-row'
import ArticleVideoLink from '@/components/articles/article-video-link'
import cn from 'classnames'
import Image from 'next/image'
import {Col} from 'react-bootstrap'
import React from 'react'
import {useTranslation} from 'react-i18next'

export const DecemberToplessDesc: React.FC = () => {
  const {t} = useTranslation('articles')
  const items = t('december-topless.items', {returnObjects: true}) as string[]

  return (
    <>
      <ArticleTitleRow id="december-topless" />
      <Col className={cn('d-flex', 'justify-content-center')}>
        <Image
          className={sC.MainImg}
          src={imgMain}
          alt=""
          width={imgMain.width}
          height={imgMain.height}
          style={{width: '80%', height: 'auto', maxWidth: '100%'}}
        />
      </Col>
      <ArticleVideoLink>
        {items.map((item) => (
          <p key={item}>- {item}</p>
        ))}
      </ArticleVideoLink>
    </>
  )
}
