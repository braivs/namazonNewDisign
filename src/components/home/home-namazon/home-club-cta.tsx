'use client'

import Link from 'next/link'
import React from 'react'
import {useTranslation} from 'react-i18next'
import s from './home-club-cta.module.scss'

export default function HomeClubCta() {
  const {t} = useTranslation('home')

  return (
    <section className={s.section}>
      <div className="container">
        <div className={s.box}>
          <h3 className={s.title}>{t('clubTitle')}</h3>
          <p className={s.text}>{t('clubText')}</p>
          <Link href="/join-us" className="tp-btn">
            {t('clubButton')}
          </Link>
        </div>
      </div>
    </section>
  )
}
