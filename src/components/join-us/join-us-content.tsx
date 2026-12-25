'use client'

import React from 'react'
import Link from 'next/link'
import {Trans, useTranslation} from 'react-i18next'
import {formatNumber, videoPublicSlug} from '@/common/helpers'
import {videoTitleKey} from '@/data/video-data/video-i18n'
import {membershipClips, membershipTierIds, type MembershipTierId} from '@/data/video-data/membership-clips'
import {PATREON_MEMBERSHIP_URL} from '@/data/video-data/patreon-url'
import s from './join-us.module.scss'

const JoinUsContent = () => {
  const {t} = useTranslation('joinUs')

  return (
    <section className="contact-area pt-130 pb-115">
      <div className="container">
        <div className={s.intro}>
          <h3 className={s.introTitle}>{t('introTitle')}</h3>
          <p className={s.introText}>{t('introText')}</p>
          <p className={s.introText}>{t('introHow')}</p>
        </div>
        <div className="row justify-content-center g-4">
          {membershipTierIds.map((tierId) => (
            <div key={tierId} className="col-lg-6 col-md-6 col-12">
              <article className={s.membershipCard}>
                <h3 className={s.membershipTitle}>{t(`tiers.${tierId}.title`)}</h3>
                {t(`tiers.${tierId}.subtitle`, {defaultValue: ''}) ? (
                  <p className={s.membershipSubtitle}>{t(`tiers.${tierId}.subtitle`)}</p>
                ) : null}
                {t(`tiers.${tierId}.price`) ? (
                  <p className={s.membershipPrice}>{t(`tiers.${tierId}.price`)}</p>
                ) : null}
                <p className={s.membershipText}>
                  <Trans
                    i18nKey={`joinUs:tiers.${tierId}.description`}
                    components={{em: <em />}}
                  />
                </p>
                <PackMeta tierId={tierId} />
                <MembershipClips tierId={tierId} />
                <a
                  className={s.membershipLink}
                  href={PATREON_MEMBERSHIP_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  {t('joinFor', {price: t(`tiers.${tierId}.price`)})}
                </a>
              </article>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

const PackMeta = ({tierId}: {tierId: MembershipTierId}) => {
  const {t} = useTranslation('joinUs')
  const clips = membershipClips(tierId)

  return <p className={s.membershipMeta}>{t('packMeta', {count: clips.length})}</p>
}

const MembershipClips = ({tierId}: {tierId: MembershipTierId}) => {
  const {t} = useTranslation(['joinUs', 'video'])
  const clips = membershipClips(tierId)

  return (
    <details className={s.clips}>
      <summary>{t('includedClips', {count: clips.length})}</summary>
      <ul className={s.clipList}>
        {clips.map((clip) => {
          const code = clip.code?.trim() || `NC${formatNumber(clip.id)}`
          const title = t(`titles.${videoTitleKey(clip.id)}`, {
            ns: 'video',
            defaultValue: clip.title,
          })

          return (
            <li key={clip.id}>
              <Link href={`/video/${videoPublicSlug(clip)}`}>
                <span className={s.clipCode}>{code}</span>
                {title}
              </Link>
            </li>
          )
        })}
      </ul>
    </details>
  )
}

export default JoinUsContent
