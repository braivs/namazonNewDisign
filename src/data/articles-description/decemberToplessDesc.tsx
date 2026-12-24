'use client'

import imgMain from 'public/assets/img/December_2026_topless_update.jpg'
import sC from '@/common/styles.module.scss'
import ArticleMembershipCta from '@/components/articles/article-membership-cta'
import ArticleTitleRow from '@/components/articles/article-title-row'
import s from '@/components/articles/december-topless.module.scss'
import {videoPublicSlug} from '@/common/helpers'
import {video_data} from '@/data/video-data/video-data'
import {patreonUrlForVideo} from '@/data/video-data/patreon-url'
import {videoTitleKey} from '@/data/video-data/video-i18n'
import cn from 'classnames'
import Image from 'next/image'
import Link from 'next/link'
import {Col} from 'react-bootstrap'
import React from 'react'
import {useTranslation} from 'react-i18next'

const TOPLESS_IDS = [1002, 1001]

export const DecemberToplessDesc: React.FC = () => {
  const {t} = useTranslation(['articles', 'video'])
  const notes = t('articles:december-topless.notes', {returnObjects: true}) as string[]
  const matches = TOPLESS_IDS.map((id) => video_data.find((video) => video.id === id)).filter(
    (video): video is NonNullable<typeof video> => Boolean(video),
  )

  return (
    <>
      <p className={s.kicker}>{t('articles:december-topless.kicker')}</p>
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
      <p className={s.lead}>{t('articles:december-topless.lead1')}</p>
      <p className={s.lead}>{t('articles:december-topless.lead2')}</p>
      <p className={s.lead}>{t('articles:december-topless.lead3')}</p>
      <div className={s.heroActions}>
        <a href="#topless-matches" className={cn(s.primary, 'articleVideoBtn')}>
          {t('articles:december-topless.watchPreviews')}
        </a>
      </div>
      <div id="topless-matches" className={s.matches}>
        {matches.map((video) => {
          const code = video.code?.trim() || ''
          const title = t(`video:titles.${videoTitleKey(video.id)}`, {defaultValue: video.title})
          const previewHref = `/video/${videoPublicSlug(video)}`
          const patreonHref = video.patreonId
            ? patreonUrlForVideo(video.patreonId, video.isPost)
            : ''

          return (
            <article key={video.id} className={s.match}>
              <h4 className={s.matchTitle}>{title}</h4>
              <p className={s.matchMeta}>
                {video.duration} · {code}
              </p>
              <div className={s.matchActions}>
                <Link href={previewHref} className={cn(s.primary, 'articleVideoBtn')}>
                  {t('articles:december-topless.watchPreview')}
                </Link>
                {patreonHref && (
                  <a
                    href={patreonHref}
                    className={s.secondary}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    {t('articles:december-topless.watchFull')}
                  </a>
                )}
              </div>
            </article>
          )
        })}
      </div>
      <ArticleMembershipCta />
      <div className={s.notes}>
        <h4 className={s.notesTitle}>{t('articles:december-topless.notesTitle')}</h4>
        {notes.map((item) => (
          <p key={item} className={s.note}>
            {item}
          </p>
        ))}
      </div>
    </>
  )
}
