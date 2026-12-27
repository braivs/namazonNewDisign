'use client'

import imgMain from 'public/assets/img/December_2026_siya_packs.jpg'
import sC from '@/common/styles.module.scss'
import ArticleMembershipCta from '@/components/articles/article-membership-cta'
import ArticleTitleRow from '@/components/articles/article-title-row'
import cn from 'classnames'
import Image from 'next/image'
import {Col} from 'react-bootstrap'
import React from 'react'
import {useTranslation} from 'react-i18next'

export const SiyaPacksDesc: React.FC = () => {
  const {t} = useTranslation('articles')
  const items = t('siya-packs.items', {returnObjects: true}) as string[]

  return (
    <>
      <ArticleTitleRow id="siya-packs" />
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
      {items.map((item) => (
        <p key={item}>{item}</p>
      ))}
      <ArticleMembershipCta />
    </>
  )
}
