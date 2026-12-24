import cn from 'classnames'
import Link from 'next/link'
import React, {useCallback, useEffect, useMemo, useRef, useState} from 'react'
import {Carousel} from 'react-bootstrap'
import {useLocale} from '@/hooks/use-locale'
import {FOOTER_SLIDES, SLIDES_EN, SLIDES_RU} from '@/data/slider-slides'
import s from './club-slider.module.scss'

type FrameStatus = 'pending' | 'loaded' | 'failed'

/**
 * Next frame that has already decoded. Broken files are skipped.
 * Returns null while the next file is still downloading, so a slow connection
 * holds the current frame instead of flashing an empty slide.
 */
function nextReadyIndex(from: number, states: FrameStatus[], count: number): number | null {
  for (let step = 1; step < count; step++) {
    const index = (from + step) % count
    const status = states[index] ?? 'pending'
    if (status === 'loaded') {
      return index
    }
    if (status === 'pending') {
      return null
    }
  }
  return null
}

type ClubSliderVariant = 'header' | 'footer' | 'thumb'

type ClubSliderProps = {
  variant: ClubSliderVariant
  /** Autoplay interval in ms; footer (index page) uses 2000, header and thumbs use 5000. Thumbs then scale it once per load. */
  interval?: number
  /** Poster frames for a clip card. Header and footer ignore this and use their own slides. */
  slides?: readonly string[]
  alt?: string
  /** When set, a click on the poster opens this page. Slide bars stay separate. */
  href?: string
}

const ClubSlider = ({variant, interval, slides: slidesProp, alt, href}: ClubSliderProps) => {
  const [locale] = useLocale()
  const [activeIndex, setActiveIndex] = useState(0)
  const [frameState, setFrameState] = useState<FrameStatus[]>([])
  const shownAt = useRef(0)

  const slides = useMemo(() => {
    if (variant === 'thumb') {
      return slidesProp ?? []
    }
    if (variant === 'footer') {
      return FOOTER_SLIDES
    }
    return locale === 'ru' ? SLIDES_RU : SLIDES_EN
  }, [locale, slidesProp, variant])

  const slidesKey = slides.join('|')
  const isThumb = variant === 'thumb'
  // Every catalog card used the same 5s beat, so a whole row flipped together.
  // One small rate per gallery, frozen on the first render of this page load.
  const thumbRate = useRef<number | null>(null)
  if (isThumb && thumbRate.current == null) {
    thumbRate.current = 0.8 + Math.random() * 0.4
  }
  const autoplayMs = Math.round(
    (interval ?? (variant === 'footer' ? 2000 : 5000)) * (thumbRate.current ?? 1),
  )
  // Cover is requested alone. Extra frames start only after it has loaded or failed,
  // so they do not share bandwidth with the image the visitor sees first.
  const firstSettled = frameState[0] === 'loaded' || frameState[0] === 'failed'
  const currentFailed = frameState[activeIndex] === 'failed'
  const target = isThumb ? nextReadyIndex(activeIndex, frameState, slides.length) : null

  const markFrame = useCallback((index: number, status: Exclude<FrameStatus, 'pending'>) => {
    setFrameState((prev) => {
      if (prev[index] === status) {
        return prev
      }
      const next = prev.slice()
      next[index] = status
      return next
    })
  }, [])

  const [trackedSlides, setTrackedSlides] = useState(slidesKey)
  const [trackedLocale, setTrackedLocale] = useState(locale)
  if (trackedSlides !== slidesKey || (!isThumb && trackedLocale !== locale)) {
    setTrackedSlides(slidesKey)
    setTrackedLocale(locale)
    setActiveIndex(0)
    setFrameState([])
  }

  useEffect(() => {
    shownAt.current = Date.now()
  }, [activeIndex, slidesKey])

  // Thumb autoplay waits out the interval, then moves only if the next frame is ready.
  // A failed frame is skipped at once. Header and footer keep Bootstrap's own timer.
  useEffect(() => {
    if (!isThumb || target == null) {
      return
    }
    const wait = currentFailed ? 0 : Math.max(0, autoplayMs - (Date.now() - shownAt.current))
    const timer = window.setTimeout(() => setActiveIndex(target), wait)
    return () => window.clearTimeout(timer)
  }, [autoplayMs, currentFailed, isThumb, target])

  if (slides.length === 0) {
    return null
  }

  const carousel = (
    <Carousel
      key={variant === 'footer' ? 'footer' : isThumb ? slidesKey : locale}
      fade
      // Null disables Bootstrap autoplay; the effect above owns thumb timing.
      interval={isThumb ? null : autoplayMs}
      keyboard={!isThumb}
      controls={false}
      indicators={false}
      touch={false}
      activeIndex={activeIndex}
      onSelect={setActiveIndex}
    >
      {slides.map((src, index) => {
        // No src until the cover has settled, otherwise the browser fetches every frame at once.
        const showFrame = !isThumb || index === 0 || firstSettled
        return (
          <Carousel.Item key={`${src}-${index}`}>
            {showFrame ? (
              <img
                ref={(img) => {
                  if (!isThumb || !img?.complete) {
                    return
                  }
                  markFrame(index, img.naturalWidth > 0 ? 'loaded' : 'failed')
                }}
                src={src}
                alt={alt ? `${alt} ${index + 1}` : `Namazon Club slide ${index + 1}`}
                className={s.slideImg}
                // Extras load while the cover is still on screen, but yield to other cards' first images.
                fetchPriority={isThumb && index > 0 ? 'low' : undefined}
                onLoad={isThumb ? () => markFrame(index, 'loaded') : undefined}
                onError={isThumb ? () => markFrame(index, 'failed') : undefined}
              />
            ) : null}
          </Carousel.Item>
        )
      })}
    </Carousel>
  )

  return (
    <div
      className={cn(
        s.wrapper,
        variant === 'header' && s.header,
        variant === 'footer' && s.footer,
        variant === 'footer' && s.onDark,
        variant === 'thumb' && s.thumb,
      )}
    >
      <div className={s.slider}>
        {href ? (
          <Link href={href} className={s.thumbLink} aria-label={alt}>
            {carousel}
          </Link>
        ) : (
          carousel
        )}
      </div>
      <div className={s.indicators}>
        {slides.map((src, index) =>
          frameState[index] === 'failed' ? null : (
            <button
              key={`${src}-${index}`}
              type="button"
              className={cn(s.indicator, index === activeIndex && s.indicatorActive)}
              onClick={() => {
                if (isThumb && frameState[index] !== 'loaded') {
                  return
                }
                setActiveIndex(index)
              }}
              aria-label={`Slide ${index + 1}`}
            />
          ),
        )}
      </div>
    </div>
  )
}

export default ClubSlider
