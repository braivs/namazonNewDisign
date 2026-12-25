'use client'

import React, {useEffect, useLayoutEffect, useRef, useState} from 'react'
import {createPortal} from 'react-dom'
import {useRouter} from 'next/router'
import {useTranslation} from 'react-i18next'
import s from '@/components/video/banner-video.module.scss'

const AGE_KEY = 'namazon-topless-18'

const isAdultConfirmed = () => {
  try {
    return localStorage.getItem(AGE_KEY) === 'yes'
  } catch {
    return false
  }
}

export default function ToplessAgeGate({children}: {children: React.ReactNode}) {
  const {t} = useTranslation('banner')
  const router = useRouter()
  const [ready, setReady] = useState(false)
  const [allowed, setAllowed] = useState(false)
  const yesRef = useRef<HTMLButtonElement>(null)

  useLayoutEffect(() => {
    setAllowed(isAdultConfirmed())
    setReady(true)
  }, [])

  useEffect(() => {
    if (!ready || allowed) return
    yesRef.current?.focus()
    const onKey = (event: KeyboardEvent) => {
      if (event.key === 'Escape') void router.push('/video')
    }
    const previousOverflow = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    window.addEventListener('keydown', onKey)
    return () => {
      document.body.style.overflow = previousOverflow
      window.removeEventListener('keydown', onKey)
    }
  }, [allowed, ready, router])

  const confirmAge = () => {
    try {
      localStorage.setItem(AGE_KEY, 'yes')
    } catch {
      // Private mode can block storage. The preview still opens for this visit.
    }
    setAllowed(true)
  }

  if (!ready) return null
  if (allowed) return <>{children}</>

  return createPortal(
    <div className={s.backdrop}>
      <div
        className={s.dialog}
        role="dialog"
        aria-modal="true"
        aria-labelledby="topless-page-age-title"
      >
        <p id="topless-page-age-title" className={s.title}>
          {t('video.ageTitle')}
        </p>
        <p className={s.text}>{t('video.ageText')}</p>
        <div className={s.actions}>
          <button ref={yesRef} type="button" className={s.yes} onClick={confirmAge}>
            {t('video.ageYes')}
          </button>
          <button type="button" className={s.no} onClick={() => void router.push('/video')}>
            {t('video.ageNo')}
          </button>
        </div>
      </div>
    </div>,
    document.body,
  )
}
