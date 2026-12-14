import {formatNumber} from '@/common/helpers'

/** Main cover plus extra frames such as NC86_2.jpg. Cards never show more than this. */
const MAX_POSTER_FRAMES = 3

const posterContext = require.context('/public/assets/img/video', false, /\.jpg$/)
const posterFiles = new Set<string>(posterContext.keys())

const escapeRegExp = (value: string) => value.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')

/** Public paths for a clip cover: {base}.jpg, then {base}_2.jpg, {base}_3.jpg, and so on. */
export function videoPosterSlides(id: number, posterCode?: string): string[] {
  const base = posterCode?.trim() || `NC${formatNumber(id)}`
  const extraRe = new RegExp(`^\\./${escapeRegExp(base)}_(\\d+)\\.jpg$`)
  const extras: {order: number; name: string}[] = []

  posterFiles.forEach((file) => {
    const match = file.match(extraRe)
    if (!match) {
      return
    }
    extras.push({order: Number(match[1]), name: file.slice(2)})
  })

  extras.sort((a, b) => a.order - b.order || a.name.localeCompare(b.name))

  const slides: string[] = []
  if (posterFiles.has(`./${base}.jpg`)) {
    slides.push(`/assets/img/video/${base}.jpg`)
  }
  for (const extra of extras) {
    if (slides.length >= MAX_POSTER_FRAMES) {
      break
    }
    slides.push(`/assets/img/video/${extra.name}`)
  }
  return slides
}
