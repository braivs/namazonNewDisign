export type HomeCard = {
  id: string
  href: string
  imgRef: string
  imgRef2?: string
  date?: string
}

export const HOME_CARDS_INITIAL_VISIBLE = 5

export const home_cards: HomeCard[] = [
  {
    id: 'siya-packs',
    href: '/articles/siya-packs',
    imgRef: '/assets/img/December_2026_siya_packs.jpg',
    date: '12.2026',
  },
  {
    id: 'december-topless',
    href: '/articles/december-topless',
    imgRef: '/assets/img/December_2026_topless_update.jpg',
    date: '12.2026',
  },
  {
    id: 'december-update',
    href: '/articles/december-update',
    imgRef: '/assets/img/December_2026_4parts.jpg',
    date: '12.2026',
  },
  {
    id: 'august-update',
    href: '/articles/august-update',
    imgRef: '/assets/img/August_2026_2parts.jpg',
    date: '08.2026',
  },
  {
    id: 'july-update',
    href: '/articles/july-update',
    imgRef: '/assets/img/Jule_2026_4parts.jpg',
    imgRef2: '/assets/img/Jule_2026_3parts.jpg',
    date: '07.2026',
  },
  {
    id: 'june-update',
    href: '/articles/june-update',
    imgRef: '/assets/img/Triple_Namazon_June_update.jpg',
    date: '06.2026',
  },
  {
    id: 'submission',
    href: '/articles/submission',
    imgRef: '/assets/img/videoGallery/16/09.jpg',
  },
  {
    id: 'mix',
    href: '/articles/mix',
    imgRef: '/assets/img/videoGallery/22/03.jpg',
  },
  {
    id: 'mma',
    href: '/articles/mma',
    imgRef: '/assets/img/videoGallery/09/mma-rozhdestvenskij-kubok-2012-1/05.jpg',
  },
  {
    id: 'maslenitsa-2016',
    href: '/competition/2015_2017/maslenitsa-2016',
    imgRef: '/assets/img/competitions/2016/Shrove_Tuesday/wrestling/25.jpg',
  },
  {
    id: 'maslenitsa-2017',
    href: '/competition/2015_2017/maslenitsa-2017',
    imgRef: '/assets/img/competitions/2017/Shrove_Tuesday/wrestling/26.jpg',
  },
]
