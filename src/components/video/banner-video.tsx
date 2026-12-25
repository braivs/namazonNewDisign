'use client'

import React, {useEffect, useLayoutEffect, useRef, useState} from 'react'
import {createPortal} from 'react-dom'
import {useAppDispatch} from '@/shared/hooks/useAppDispatch'
import {searchQuerySelector, selected_categorySelector, showToplessSelector, videoActions} from '@/data/video-data/video-data.slice'
import cn from 'classnames'
import sC from '@/common/styles.module.scss'
import s from './banner-video.module.scss'
import {useAppSelector} from '@/app/store/store'
import {useTranslation} from 'react-i18next'

const AGE_KEY = 'namazon-topless-18'
const SHOW_KEY = 'namazon-topless-show'

const isAdultConfirmed = () => {
  try {
    return localStorage.getItem(AGE_KEY) === 'yes'
  } catch {
    return false
  }
}

const rememberShowTopless = (show: boolean) => {
  try {
    if (show && isAdultConfirmed()) localStorage.setItem(SHOW_KEY, 'yes')
    else localStorage.removeItem(SHOW_KEY)
  } catch {
    // Private mode can block storage. The checkbox still works until reload.
  }
}

const BannerVideo = () => {
  const {t} = useTranslation('banner')
  const dispatch = useAppDispatch()
  const [askAge, setAskAge] = useState<null | 'category' | 'checkbox'>(null)
  const [dockSearch, setDockSearch] = useState(false)
  const yesRef = useRef<HTMLButtonElement>(null)

  const selected_category = useAppSelector(selected_categorySelector)
  const showTopless = useAppSelector(showToplessSelector)
  const searchQuery = useAppSelector(searchQuerySelector)

  const onAll = () => dispatch(videoActions.allVideos())
  const onWrestling = () => dispatch(videoActions.filterVideos('SUBMISSION WRESTLING'))
  const onMMA = () => dispatch(videoActions.filterVideos('MMA'))
  const onMixedWrestling = () => dispatch(videoActions.filterVideos('MIXED WRESTLING'))
  const onFree = () => dispatch(videoActions.filterVideos('FREE'))

  const openTopless = () => {
    if (isAdultConfirmed()) {
      rememberShowTopless(true)
      dispatch(videoActions.filterVideos('TOPLESS'))
      return
    }
    setAskAge('category')
  }

  const onToggleTopless = () => {
    if (showTopless) {
      rememberShowTopless(false)
      dispatch(videoActions.setShowTopless(false))
      return
    }
    if (isAdultConfirmed()) {
      rememberShowTopless(true)
      dispatch(videoActions.setShowTopless(true))
      return
    }
    setAskAge('checkbox')
  }

  const confirmAge = () => {
    try {
      localStorage.setItem(AGE_KEY, 'yes')
    } catch {
      // Private mode can block storage. The list still opens for this click.
    }
    const reason = askAge
    setAskAge(null)
    rememberShowTopless(true)
    if (reason === 'category') {
      dispatch(videoActions.filterVideos('TOPLESS'))
      return
    }
    dispatch(videoActions.setShowTopless(true))
  }

  useLayoutEffect(() => {
    if (!isAdultConfirmed()) return
    try {
      if (localStorage.getItem(SHOW_KEY) !== 'yes') return
    } catch {
      return
    }
    dispatch(videoActions.setShowTopless(true))
  }, [dispatch])

  useEffect(() => {
    const mq = window.matchMedia('(max-width: 767px)')
    const update = () => setDockSearch(mq.matches)
    update()
    mq.addEventListener('change', update)
    return () => mq.removeEventListener('change', update)
  }, [])

  useEffect(() => {
    if (!askAge) return
    yesRef.current?.focus()
    const onKey = (event: KeyboardEvent) => {
      if (event.key === 'Escape') setAskAge(null)
    }
    const previousOverflow = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    window.addEventListener('keydown', onKey)
    return () => {
      document.body.style.overflow = previousOverflow
      window.removeEventListener('keydown', onKey)
    }
  }, [askAge])

  return (
    <section
      className="breadcrumb__area pt-100 pb-120 breadcrumb__overlay"
      style={{
        backgroundImage: `url(/assets/img/banner/breadcrumb-01.jpg)`,
      }}
    >
      <div className="container">
        <div className="row align-items-center">
          <div className="col-12">
            <div className={cn(sC.tpBreadcrumb, sC.videoBreadcrumb)}>
              <h2 className={sC.title}>{t('video.title')}</h2>
              <div className={sC.group}>
                <div
                  className={cn(sC.element, selected_category === 'ALL' && sC.selectedCategory)}
                  onClick={onAll}
                >
                  {t('video.all')}
                </div>
                <div
                  className={cn(sC.element, selected_category === 'SUBMISSION WRESTLING' && sC.selectedCategory)}
                  onClick={onWrestling}
                >
                  {t('video.wrestling')}
                </div>
                <div
                  className={cn(sC.element, selected_category === 'MMA' && sC.selectedCategory)}
                  onClick={onMMA}
                >
                  {t('video.mma')}
                </div>
                <div
                  className={cn(sC.element, selected_category === 'MIXED WRESTLING' && sC.selectedCategory)}
                  onClick={onMixedWrestling}
                >
                  {t('video.mixedWrestling')}
                </div>
                <div
                  className={cn(sC.element, selected_category === 'TOPLESS' && sC.selectedCategory)}
                  role="button"
                  tabIndex={0}
                  onClick={openTopless}
                  onKeyDown={(event) => {
                    if (event.key === 'Enter' || event.key === ' ') {
                      event.preventDefault()
                      openTopless()
                    }
                  }}
                >
                  {t('video.topless')}
                </div>
                <div className={sC.freeGroup}>
                  <span className={sC.separator} aria-hidden>
                    ·
                  </span>
                  <div
                    className={cn(sC.element, selected_category === 'FREE' && sC.selectedCategory)}
                    onClick={onFree}
                  >
                    {t('video.free')}
                  </div>
                </div>
              </div>
            </div>
            <label className={s.showTopless}>
              <input type="checkbox" checked={showTopless} onChange={onToggleTopless} />
              {t('video.showTopless')}
            </label>
            {!dockSearch && (
              <label className={s.search}>
                <span className={s.searchLabel}>{t('video.searchPlaceholder')}</span>
                <input
                  type="search"
                  value={searchQuery}
                  placeholder={t('video.searchPlaceholder')}
                  onChange={(event) => dispatch(videoActions.setSearchQuery(event.target.value))}
                />
              </label>
            )}
          </div>
        </div>
      </div>
      {dockSearch &&
        createPortal(
          <label className={cn(s.search, s.searchDock)}>
            <span className={s.searchLabel}>{t('video.searchPlaceholder')}</span>
            <input
              type="search"
              value={searchQuery}
              placeholder={t('video.searchPlaceholder')}
              onChange={(event) => dispatch(videoActions.setSearchQuery(event.target.value))}
            />
          </label>,
          document.body,
        )}
      {askAge &&
        createPortal(
          <div className={s.backdrop} onClick={() => setAskAge(null)}>
            <div
              className={s.dialog}
              role="dialog"
              aria-modal="true"
              aria-labelledby="topless-age-title"
              onClick={(event) => event.stopPropagation()}
            >
              <p id="topless-age-title" className={s.title}>
                {t('video.ageTitle')}
              </p>
              <p className={s.text}>{t('video.ageText')}</p>
              <div className={s.actions}>
                <button ref={yesRef} type="button" className={s.yes} onClick={confirmAge}>
                  {t('video.ageYes')}
                </button>
                <button type="button" className={s.no} onClick={() => setAskAge(null)}>
                  {t('video.ageNo')}
                </button>
              </div>
            </div>
          </div>,
          document.body,
        )}
    </section>
  )
}

export default BannerVideo
