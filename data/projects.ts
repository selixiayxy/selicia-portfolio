import { Project } from '@/types'

export const projects: Project[] = [
  {
    id: '1',
    slug: 'netrahex',
    title: 'NetraHex',
    year: '2023 - ',
    tags: ['Unreal Engine', 'Blender', 'Virtual Reality'],
    description:
      'NetraHex invites the viewer to heed the call of the CyberWitch and enter an alternate post-human reality. The project endeavors to reimagine and reconstruct the enigmatic dynamics among the female body, technology, and power from the perspective of witchcraft.',
    thumbnail: '/images/Netrahex-1.png',
    // ── Video: swap between local file and YouTube ──────────────────────────
    // Local:   video: '/video/netrahex.mp4'
    // YouTube: video: 'https://youtu.be/YOUR_VIDEO_ID'
    video: 'https://vimeo.com/1001954885?fl=ip&fe=ec',
    // ────────────────────────────────────────────────────────────────────────
    images: [
      '/images/Netrahex-1.png',
      '/images/Netrahex-2.png',
      '/images/Netrahex-3.png',
    ],
    colSpan: 'col-span-1',
    rowSpan: 'row-span-1',
  },
  {
    id: '2',
    slug: 'Psychewonderland',
    title: 'Psychewonderland',
    year: '2026',
    tags: ['Unreal Engine', 'Installation', 'Motion Capture'],
    description:
      'Simbiosys is a generative audiovisual installation exploring the symbiotic relationship between organic and digital life forms. Exhibited at the MA/MFA Computational Arts Degree Show.',
    thumbnail: '/images/psychewonderland2026-1.jpg',
    images: [
      '/images/psychewonderland2026-1.jpg',
      '/images/psychewonderland2026-2.jpg',
    ],
    colSpan: 'col-span-1',
    rowSpan: 'row-span-1',
  },
  {
    id: '3',
    slug: 'psychewonderland',
    title: 'PsycheWonderland',
    year: '2025',
    tags: ['Audio-Visual Performance', 'Blender', 'Sora AI'],
    description:
      'PsycheWonderland invites the viewer to heed the call of the CyberWitch and enter an alternate post-human reality. The project endeavors to reimagine and reconstruct the enigmatic dynamics among the female body, technology, and power from the perspective of witchcraft.',
    thumbnail: '/images/psychewonderland-1.png',
    images: [
      '/images/psychewonderland-1.png',
    ],
    colSpan: 'col-span-2',
    rowSpan: 'row-span-1',
  },
  {
    id: '4',
    slug: 'kitchen-fm',
    title: 'Kitchen FM',
    year: '2024',
    tags: ['Unity', 'Virtual Reality', 'Sound Interaction'],
    description:
      '”Kitchen FM” is a brand-new attempt, which is located at the junction of the fantasy cyberspace and the real world. Historically, women have often been confined to the home and excluded from production, performing domestic chores that were seen as secondary, and this division of gender roles is deeply rooted in society and culture, especially in China\'s deeply rooted Confucian culture. Despite the fact that the status of women in modern society has improved significantly, gender stereotypes inherited from the patriarchal background still exist. In this context, we choose kitchen as a symbol of collection of invisible repression, and we co-constructed, through digital means, a cyber kitchen-style interactive virtual scene.',
    thumbnail: '/images/kitchenfm1.png',
    images: [
      '/images/kitchenfm1.png',
      '/images/kitchenfm2.png',
      '/images/kitchenfm3.png',
    ],
    colSpan: 'col-span-1',
    rowSpan: 'row-span-1',
  },
  {
    id: '5',
    slug: 'HauntedImage (2023)',
    title: 'HauntedImage (2023)',
    year: '2023',
    tags: ['Moving Image', 'Machine Learning'],
    description:
      'A handmade jewellery brand and visual identity project exploring soft femininity through crystal, resin, and organic form.',
    thumbnail: 'https://picsum.photos/seed/luni/800/800',
    images: [
      'https://picsum.photos/seed/luni1/1400/900',
      'https://picsum.photos/seed/luni2/1400/900',
    ],
    colSpan: 'col-span-1',
    rowSpan: 'row-span-1',
  },
  {
    id: '6',
    slug: 'digital-ritual',
    title: 'Digital Ritual',
    year: '2024',
    tags: ['Sculpture', 'Mixed Media', '3D Printing'],
    description:
      'Digital Ritual is a series of sculptural works that interrogate the boundaries between physical and digital materiality, exploring how ritual gestures are translated through technological mediation.',
    thumbnail: 'https://picsum.photos/seed/ritual/800/800',
    images: [
      'https://picsum.photos/seed/ritual1/1400/900',
      'https://picsum.photos/seed/ritual2/1400/900',
      'https://picsum.photos/seed/ritual3/1400/900',
    ],
    colSpan: 'col-span-1',
    rowSpan: 'row-span-1',
  },
  {
    id: '7',
    slug: 'celestial-bodies',
    title: 'Celestial Bodies',
    year: '2025',
    tags: ['3D Animation', 'Blender', 'Generative'],
    description:
      'Celestial Bodies is an animated series of 3D renders depicting divine feminine archetypes rendered in iridescent glass and gold, merging spiritual iconography with digital aesthetics.',
    thumbnail: 'https://picsum.photos/seed/celestial/1600/800',
    video: 'https://youtu.be/1F5qp4wOzQI',
    images: [
      'https://picsum.photos/seed/celestial1/1400/900',
      'https://picsum.photos/seed/celestial2/1400/900',
    ],
    colSpan: 'col-span-2',
    rowSpan: 'row-span-1',
  },
]
