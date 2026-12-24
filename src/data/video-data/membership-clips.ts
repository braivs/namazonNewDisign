import {video_data, type Video_data} from '@/data/video-data/video-data'

export const membershipTierIds = ['freshPack', 'videoAccess', 'mixedPack', 'femalesPack'] as const

export type MembershipTierId = (typeof membershipTierIds)[number]

/** Fresh pack copy: NC75, NC76, and NC80–NC82. Not part of Video access. */
const FRESH_CLIP_IDS = new Set([75, 76, 80, 81, 82])

/**
 * Mixed: the mixed-wrestling part of Siya & friends.
 * NC60–NC64, NC77–NC79, NC83, NC84.
 * NC60–NC64 stay excluded from Video access.
 */
const MIXED_CLIP_IDS = new Set([60, 61, 62, 63, 64, 77, 78, 79, 83, 84])

/** Females: girl vs girl clips NC85–NC88, plus topless NCT01 and NCT02. */
const FEMALES_CLIP_IDS = new Set([85, 86, 87, 88, 1001, 1002])

/** Newest first, same order as the video catalog. */
export function membershipClips(tier: MembershipTierId): Video_data[] {
  return video_data.filter((video) => clipInTier(video.id, tier))
}

function clipInTier(id: number, tier: MembershipTierId): boolean {
  if (tier === 'freshPack') return FRESH_CLIP_IDS.has(id)
  if (tier === 'mixedPack') return MIXED_CLIP_IDS.has(id)
  if (tier === 'femalesPack') return FEMALES_CLIP_IDS.has(id)
  return id > 0 && id <= 74 && !MIXED_CLIP_IDS.has(id)
}
