import {video_data, type Video_data} from '@/data/video-data/video-data'

export const membershipTierIds = ['freshPack', 'videoAccess', 'siyaPack'] as const

export type MembershipTierId = (typeof membershipTierIds)[number]

/** Fresh pack copy: NC75, NC76, and NC80–NC82. Not part of Video access. */
const FRESH_CLIP_IDS = new Set([75, 76, 80, 81, 82])

/**
 * Siya & friends: NC60–NC64, NC77–NC79, NC83–NC88.
 * NC60–NC64 are the part of that series excluded from Video access.
 * NC85–NC88 are the girl vs girl clips.
 */
const SIYA_CLIP_IDS = new Set([60, 61, 62, 63, 64, 77, 78, 79, 83, 84, 85, 86, 87, 88])

/** Newest first, same order as the video catalog. */
export function membershipClips(tier: MembershipTierId): Video_data[] {
  return video_data.filter((video) => clipInTier(video.id, tier))
}

function clipInTier(id: number, tier: MembershipTierId): boolean {
  if (tier === 'freshPack') return FRESH_CLIP_IDS.has(id)
  if (tier === 'siyaPack') return SIYA_CLIP_IDS.has(id)
  return id > 0 && id <= 74 && !SIYA_CLIP_IDS.has(id)
}
