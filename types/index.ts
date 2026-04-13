export interface Project {
  id: string
  slug: string
  title: string
  year: string
  tags: string[]
  description: string
  thumbnail: string
  images: string[]
  // Local path e.g. '/video/netrahex.mp4'  OR  YouTube URL e.g. 'https://youtu.be/xxxxx'
  videos?: string[]
  link?: string
  colSpan: 'col-span-1' | 'col-span-2'
  rowSpan: 'row-span-1' | 'row-span-2'
}

export interface Zine {
  id: string
  title: string
  images: string[]
}

export interface ArchiveItem {
  id: string
  src: string
  alt: string
  colSpan: 'col-span-1' | 'col-span-2'
  rowSpan: 'row-span-1' | 'row-span-2'
}
