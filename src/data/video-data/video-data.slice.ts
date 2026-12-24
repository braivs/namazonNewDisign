import {video_data, Video_data} from "@/data/video-data/video-data"
import {createSlice, PayloadAction} from "@reduxjs/toolkit"
import {Category} from "@/common/types"

const visibleVideos = (videos: Video_data[], category: Category, showTopless: boolean) => {
  if (category === 'ALL') {
    return showTopless ? videos : videos.filter((video) => video.category !== 'TOPLESS')
  }
  return videos.filter((video) => video.category === category)
}

const initialState: VideoState = {
  videos: video_data,
  filtered_videos: visibleVideos(video_data, 'ALL', false),
  selected_category: 'ALL',
  showTopless: false,
  searchQuery: '',
}

const videosSlice = createSlice ({
  initialState,
  name: 'videos',
  reducers: {
    filterVideos(state, action: PayloadAction<Category>) {
      if (action.payload === 'TOPLESS') state.showTopless = true
      state.selected_category = action.payload
      state.filtered_videos = visibleVideos(state.videos, action.payload, state.showTopless)
    },
    allVideos(state) {
      state.selected_category = 'ALL'
      state.filtered_videos = visibleVideos(state.videos, 'ALL', state.showTopless)
    },
    setShowTopless(state, action: PayloadAction<boolean>) {
      state.showTopless = action.payload
      if (!action.payload && state.selected_category === 'TOPLESS') {
        state.selected_category = 'ALL'
      }
      state.filtered_videos = visibleVideos(state.videos, state.selected_category, state.showTopless)
    },
    setSearchQuery(state, action: PayloadAction<string>) {
      state.searchQuery = action.payload
    },
  },
  selectors: {
    videosSelector: state => state.filtered_videos,
    selected_categorySelector: state => state.selected_category,
    showToplessSelector: state => state.showTopless,
    searchQuerySelector: state => state.searchQuery,
  }
})

export const videoActions = videosSlice.actions
export const videoReducer = videosSlice.reducer
export const { videosSelector, selected_categorySelector, showToplessSelector, searchQuerySelector } = videosSlice.selectors

type VideoState = {
  videos: Array<Video_data>
  filtered_videos: Array<Video_data>
  selected_category: Category
  showTopless: boolean
  searchQuery: string
}
