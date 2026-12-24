'use client'

import Link from 'next/link'
import React from 'react'
import {formatNumber, videoPublicSlug} from '@/common/helpers'
import {video_data} from '@/data/video-data/video-data'
import {videoTitleKey} from '@/data/video-data/video-i18n'
import {useTranslation} from 'react-i18next'
import s from './home-latest-videos.module.scss'

const LATEST_COUNT = 8

export default function HomeLatestVideos() {
  const {t} = useTranslation(['home', 'video', 'common'])
  const latest = video_data.filter((video) => video.category !== 'TOPLESS' && video.id !== 0).slice(0, LATEST_COUNT)
  const featured = latest[0]

  if (!featured) return null

  const featuredTitle = t(`video:titles.${videoTitleKey(featured.id)}`, {defaultValue: featured.title})
  const featuredCode = featured.code?.trim() || `NC${formatNumber(featured.id)}`
  const featuredHref = `/video/${videoPublicSlug(featured)}`

  return (
    <section className={s.section}>
      <div className="container">
        <article className={s.hero}>
          <Link href={featuredHref} className={s.heroThumb}>
            <img src={featured.img} alt={featuredTitle} />
          </Link>
          <div className={s.heroBody}>
            <p className={s.kicker}>{t('home:latestRelease')}</p>
            <h2 className={s.heroTitle}>
              {featuredCode} · {featuredTitle}
            </h2>
            <p className={s.heroText}>{t('home:latestReleaseText')}</p>
            <div className={s.heroActions}>
              <Link href={featuredHref} className="tp-btn">
                {t('home:watchPreview')}
              </Link>
              <Link href="/join-us" className={s.secondaryBtn}>
                {t('home:clubButton')}
              </Link>
            </div>
          </div>
        </article>

        <div className={s.headingRow}>
          <h3 className={s.heading}>{t('home:latestVideos')}</h3>
          <Link href="/video" className={s.seeAll}>
            {t('home:seeAllVideos')}
          </Link>
        </div>

        <div className={s.grid}>
          {latest.map((video) => {
            const title = t(`video:titles.${videoTitleKey(video.id)}`, {defaultValue: video.title})
            const code = video.code?.trim() || `NC${formatNumber(video.id)}`
            const href = `/video/${videoPublicSlug(video)}`

            return (
              <Link key={video.id} href={href} className={s.card}>
                <img src={video.img} alt={title} />
                <span className={s.cardTitle}>
                  {code} · {title}
                </span>
              </Link>
            )
          })}
        </div>
      </div>
    </section>
  )
}
