'use client'

import Link from 'next/link'
import React, {useMemo} from 'react'
import {videoPublicSlug} from '@/common/helpers'
import s from './video-area.module.scss'
import cn from 'classnames'
import {Category} from '@/common/types'
import {useAppSelector} from '@/app/store/store'
import {searchQuerySelector, videosSelector} from '@/data/video-data/video-data.slice'
import {videoTitleKey} from '@/data/video-data/video-i18n'
import {videoPosterSlides} from '@/data/video-data/video-posters'
import ClubSlider from '@/components/club-slider/club-slider'
import {useTranslation} from 'react-i18next'

const stylePicker = (category: Category) => {
  switch (category) {
    case 'SUBMISSION WRESTLING':
      return s.blue
    case 'MIXED WRESTLING':
      return s.green
    case 'MMA':
      return s.red
    case 'BOXING':
      return s.violet
    case 'FREE':
      return s.free
    case 'TOPLESS':
      return s.topless
    default:
      return ''
  }
}

const VideoThumb = ({
  id,
  posterCode,
  fallback,
  alt,
  scrollable,
  href,
}: {
  id: number
  posterCode?: string
  fallback: string
  alt: string
  scrollable?: boolean
  href: string
}) => {
  const slides = useMemo(
    () => (scrollable ? videoPosterSlides(id, posterCode) : []),
    [id, posterCode, scrollable],
  )

  if (!scrollable || slides.length < 2) {
    return (
      <Link href={href} className={s.thumbLink}>
        <img src={fallback} alt={alt} />
      </Link>
    )
  }

  return <ClubSlider variant="thumb" slides={slides} alt={alt} href={href} />
}

const VideoArea = () => {
  const {t} = useTranslation('video')
  const {t: tCommon} = useTranslation('common')
  const videos = useAppSelector(videosSelector)
  const searchQuery = useAppSelector(searchQuerySelector)
  const query = searchQuery.trim().toLowerCase()
  const visibleVideos = query
    ? videos.filter((item) => {
        const title = t(`titles.${videoTitleKey(item.id)}`, {defaultValue: item.title}).toLowerCase()
        const code = (item.code?.trim() || `NC${item.id}`).toLowerCase()
        return title.includes(query) || item.title.toLowerCase().includes(query) || code.includes(query)
      })
    : videos

  return (
    <section className="research-area pt-130 pb-130">
      <div className="container">
        {visibleVideos.length === 0 ? (
          <p>{t('searchEmpty')}</p>
        ) : (
        <div className="row">
          {visibleVideos.map((item) => {
            const categoryLabel = t(`categories.${item.category}`, {defaultValue: item.category})
            const title = t(`titles.${videoTitleKey(item.id)}`, {defaultValue: item.title})
            const href = `/video/${videoPublicSlug(item)}`

            return (
              <div key={item.id} className={cn('col-lg-3 col-md-6', s.videoCol)}>
                <div className={`research-item ${item.color} mb-50p`}>
                  <div className="research-item__thum fix mb-20">
                    <VideoThumb
                      id={item.id}
                      posterCode={item.code}
                      fallback={item.img}
                      alt={title}
                      scrollable={item.isPreviewScrollable}
                      href={href}
                    />
                  </div>
                  <div className={cn('research-item__content', s.researchItemContent)}>
                    <div className={cn(s.previousStyle, stylePicker(item.category))}>
                      {categoryLabel} - {item.code ?? `NC${item.id}`}
                    </div>
                    <h4 className="research-item__title mb-20" style={{fontSize: '19px'}}>
                      <Link href={href}>{title}</Link>
                    </h4>
                    {item.des ? <p>{item.des}</p> : null}
                    <Link href={href} className="research-item__btn">
                      {tCommon('readMore')}
                    </Link>
                  </div>
                </div>
              </div>
            )
          })}
        </div>
        )}
      </div>
    </section>
  )
}

export default VideoArea
