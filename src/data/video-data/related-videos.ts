import {video_data, type Video_data} from '@/data/video-data/video-data'

export function fighterNames(title: string): string[] {
  return title
    .replace(/\s+-\s+fight\s+\d+$/i, '')
    .split(/\s+vs\s+/i)
    .map((part) => part.replace(/\s+\d{4}$/, '').trim())
    .filter(Boolean)
}

export function relatedVideos(current: Video_data, limit = 4): Video_data[] {
  const names = fighterNames(current.title).map((name) => name.toLowerCase())
  if (names.length === 0) return []

  return video_data
    .filter((video) => video.id !== current.id && video.id !== 0)
    .map((video) => {
      const title = video.title.toLowerCase()
      const hits = names.filter((name) => title.includes(name)).length
      return {video, hits, sameCategory: video.category === current.category}
    })
    .filter((item) => item.hits > 0)
    .sort((a, b) => Number(b.sameCategory) - Number(a.sameCategory) || b.hits - a.hits)
    .slice(0, limit)
    .map((item) => item.video)
}
