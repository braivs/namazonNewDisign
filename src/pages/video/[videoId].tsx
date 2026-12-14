import {useRouter} from 'next/router'
import {video_data, Video_data, video_data_blank} from "@/data/video-data/video-data"
import ElementDetails from "@/common/element-details/element-details"
import VideoData from "@/components/video-details/video-data/video-data"
import React from "react"
import {unformatNumberStr, videoPublicSlug} from "@/common/helpers"

function findVideo(slug: string): Video_data | undefined {
  const raw = slug.toLowerCase()
  const byCode = video_data.find((item) => item.code?.trim().toLowerCase() === raw)
  if (byCode) return byCode

  const numeric = Number(unformatNumberStr(raw).substring(2))
  if (!Number.isFinite(numeric)) return undefined
  return video_data.find((item) => item.id === numeric)
}

function VideoComponent() {
  const router = useRouter()
  const {videoId} = router.query

  const videoData: Video_data | undefined = videoId ? findVideo(videoId as string) : video_data_blank
  const youtubeID = videoData?.youtubeID
  const youtubeID2 = videoData?.youtubeID2


  return (
    <ElementDetails variant={'video'}>
      <VideoData videoData={videoData} youtubeID={youtubeID} youtubeID2={youtubeID2}/>
    </ElementDetails>
  )
}

export const getStaticPaths = async () => {
  const paths = video_data.map(video => ({
    params: {videoId: videoPublicSlug(video)}
  }))

  return {
    paths,
    fallback: false
    // If the page with the videoId is not found, returns 404 page
  }
}

export async function getStaticProps({params}: Params) {
  const {videoId} = params
  
  const Video = {
    id: videoId,
  }

  return {
    props: {
      Video,
    },
  }
}

type Params = {
  params: {
    videoId: string;
  };
};

export default VideoComponent