'use client'

import Link from 'next/link'
import React from 'react'
import {useTranslation} from 'react-i18next'
import {formatNumber, videoPublicSlug} from '@/common/helpers'
import {relatedVideos} from '@/data/video-data/related-videos'
import {videoTitleKey} from '@/data/video-data/video-i18n'
import type {Video_data} from '@/data/video-data/video-data'
import s from './related-videos.module.scss'

export default function RelatedVideos({video}: {video: Video_data}) {
  const {t} = useTranslation('video')
  const clips = relatedVideos(video)
  if (clips.length === 0) return null

  return (
    <section className={s.block}>
      <h4 className={s.title}>{t('details.relatedTitle')}</h4>
      <ul className={s.list}>
        {clips.map((clip) => {
          const code = clip.code?.trim() || `NC${formatNumber(clip.id)}`
          const title = t(`titles.${videoTitleKey(clip.id)}`, {defaultValue: clip.title})
          return (
            <li key={clip.id}>
              <Link href={`/video/${videoPublicSlug(clip)}`}>
                <span className={s.code}>{code}</span>
                {title}
              </Link>
            </li>
          )
        })}
      </ul>
    </section>
  )
}
