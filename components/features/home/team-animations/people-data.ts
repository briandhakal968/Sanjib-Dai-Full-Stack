import type { PersonData } from './animated-team-sections'
import { teamImages } from '@/config/demo-images'

const API_BASE = process.env.NEXT_PUBLIC_API_BASE_URL ?? ''
const P = (path: string): string => `${API_BASE.replace(/\/$/, '')}${path}`

const ALL_GALLERY_IMAGES = [
  P('/storage/media/images/hero-home.jpg'),
  P('/storage/media/images/hero-heli-tours.jpg'),
  P('/storage/media/images/hero-blog.jpg'),
  P('/storage/media/images/hero-home-1.jpg'),
  P('/storage/media/images/hero-custom.jpg'),
  P('/storage/media/images/hero-seat-sharing.jpg'),
  P('/storage/media/images/hero-privacy.jpg'),
  P('/storage/media/images/hero-terms.jpg'),
  P('/storage/media/images/hero-contact.jpg'),
  P('/storage/media/images/hero-faq.jpg'),
  P('/storage/media/images/treking.jpg'),
  P('/storage/media/images/tour.jpg'),
  P('/storage/media/images/image.JPG'),
  P('/storage/media/images/7.jpg'),
  P('/storage/media/images/8.jpg'),
  P('/storage/media/images/1.jpg'),
  P('/storage/media/images/2.jpg'),
  P('/storage/media/images/3.jpg'),
  P('/storage/media/images/4.jpg'),
  P('/storage/media/images/5.jpg'),
  P('/storage/media/images/tour-tour-ebc-001-0.jpg'),
  P('/storage/media/images/tour-tour-ebc-001-1.jpg'),
  P('/storage/media/images/tour-tour-ebc-001-2.jpg'),
  P('/storage/media/images/tour-tour-ebc-001-3.jpg'),
  P('/storage/media/images/tour-tour-abc-002-0.jpg'),
  P('/storage/media/images/tour-tour-abc-002-1.jpg'),
  P('/storage/media/images/tour-tour-abc-002-2.jpg'),
  P('/storage/media/images/tour-tour-abc-002-3.jpg'),
  P('/storage/media/images/tour-tour-ltg-003-0.jpg'),
  P('/storage/media/images/tour-tour-ltg-003-1.jpg'),
  P('/storage/media/images/tour-tour-ltg-003-2.jpg'),
  P('/storage/media/images/tour-tour-ltg-003-3.jpg'),
  P('/storage/media/images/tour-tour-muk-004-0.jpg'),
  P('/storage/media/images/tour-tour-muk-004-1.jpg'),
  P('/storage/media/images/tour-tour-muk-004-2.jpg'),
  P('/storage/media/images/tour-tour-muk-004-3.jpg'),
  P('/storage/media/images/tour-tour-gos-005-0.jpg'),
  P('/storage/media/images/tour-tour-gos-005-1.jpg'),
  P('/storage/media/images/tour-tour-gos-005-2.jpg'),
  P('/storage/media/images/tour-tour-gos-005-3.jpg'),
  P('/storage/media/images/tour-tour-man-006-0.jpg'),
  P('/storage/media/images/tour-tour-man-006-1.jpg'),
  P('/storage/media/images/tour-tour-man-006-2.jpg'),
  P('/storage/media/images/tour-tour-man-006-3.jpg'),
  P('/storage/media/images/tour-tour-abc-007-0.jpg'),
  P('/storage/media/images/tour-tour-abc-007-1.jpg'),
  P('/storage/media/images/tour-tour-abc-007-2.jpg'),
  P('/storage/media/images/tour-tour-abc-007-3.jpg'),
  P('/storage/media/images/tour-tour-gokyo-003-0.jpg'),
  P('/storage/media/images/tour-tour-gokyo-003-1.jpg'),
]

const TEAM_IMAGE = '/team/sanjib-new.webp'
const SANJIB_GALLERY = [
  '/team/sanjib-1.jpg',
  '/team/sanjib-2.jpg',
  '/team/sanjib-5.jpeg',
  '/team/sanjib-4.jpg',
  '/team/sanjib-5.jpg',
  '/team/sanjib-6.webp',
]

/**
 * Additional team members shown as a simple 4-card grid below the
 * main profile sections. Image, name, and position only.
 */
export const otherTeamMembers: { name: string; position: string; image: string }[] = [
  { name: 'Hemanta Raj Sharma', position: 'Office Manager',        image: '/team/hemanta-raj-sharma.webp' },
  { name: 'Dipendra Basnet',    position: 'Trekking Guide',        image: '/team/dipendra-basnet.webp' },
  { name: 'Mandeep Silwal',     position: 'Trekking Guide',        image: '/team/mandeep-silwal.webp' },
  { name: 'Swopnil Basnet',     position: 'Social Media Marketer', image: '/team/swopnil-basnet.webp' },
]

const getGallerySlice = (offset: number, count: number = 14): string[] => {
  const result: string[] = []
  for (let i = 0; i < count; i++) {
    result.push(ALL_GALLERY_IMAGES[(offset + i * 2) % ALL_GALLERY_IMAGES.length])
  }
  return result
}

export const peopleData: PersonData[] = [
  {
    name: 'Sanjib',
    intro: 'The outdoors is where I feel most alive. I\u2019m passionate about hiking in the mountains, riding mountain bike trails, climbing high-altitude Himalayan peaks, and trail running. Adventure isn\u2019t just what I do\u2014it\u2019s who I am.',
    shortIntro: 'The outdoors is where I feel most alive.',
    role: 'Founder & Lead Guide',
    basedIn: 'Kathmandu, Nepal',
    experience: '19+ Years',
    specialties: 'Trekking, Climbing, Biking',
    email: 'sanjib.machang@gmail.com',
    image: TEAM_IMAGE,
    rightImage: '/team/sanjib-main.jpeg',
    facebook: 'https://www.facebook.com/sanjib.basnet',
    instagram: 'https://www.instagram.com/sanjib.basnet/',
    strengthsLeft: [
      'Led 500+ treks and expeditions across Nepal',
      'Summited Island Peak, Mera Peak, and Lobuche East multiple times',
      'Completed the Annapurna Circuit 40+ times',
      'Guided high-altitude film crews for international documentaries',
    ],
    strengthsRight: [
      'Heli-skiing in the Annapurna region',
      'Crossed the Zatrawa La Pass on the Mera Peak route',
      'Cultural immersion in Tsum Valley and Manaslu',
      'First ascents of three minor peaks in Rolwaling',
    ],
    lifeTitle: 'A Life Lived in the Mountains',
    lifeSubtitle: 'Sanjib does not just design transformative experiences \u2014 he lives them.',
    lifeDescription: 'His journey has taken him across the greater Himalaya, seeking out moments that challenge comfort, expand perspective, and create lasting meaning.',
    fullBio: `Over *19 years of experience* leading trekking, mountain biking, and adventure expeditions across the Himalayas (2007\u2013Present).
\u2022 Guided *hundreds of private and international groups* on high-altitude treks and mountain bike expeditions across Nepal, Tibet, and the Himalayas.
\u2022 Completed the *Lhasa\u2013Kathmandu Mountain Bike Expedition* *10 times* across the Tibetan Plateau.
\u2022 Led numerous expeditions to *6,000-meter Himalayan peaks*, successfully guiding climbers on multiple summit attempts.
\u2022 Finished the *Everest Marathon (2025)*, the world's highest-altitude marathon.
\u2022 Completed the iconic *Manali\u2013Leh cycling expedition* in *2023*, riding across some of the world's highest mountain passes.
\u2022 Undertook a *14-day solo cycling journey across Sri Lanka* in *2026*, exploring the island from north to south.`,
    galleryImages: SANJIB_GALLERY,
  },
  {
    name: 'Anisha',
    intro: 'Hello, I am Anisha Gurung, a professional mountain biking, trail running, and trekking guide, as well as a wellness instructor, currently aspiring to become a peak climber. For me, exploring the full extent of one\u2019s potential is a vital aspect of my life.',
    shortIntro: 'Exploring the full extent of one\u2019s potential.',
    role: 'Mountain Biking, Trail Running & Trekking Guide',
    basedIn: 'Kathmandu, Nepal',
    experience: '8+ Years',
    specialties: 'Biking, Trail Running, Trekking, Wellness',
    image: '/team/anisha-left.webp',
    rightImage: '/team/anisha-right.webp',
    facebook: 'https://www.facebook.com/aani.gurung.5',
    instagram: 'https://www.instagram.com/anisha.gurung5/',
    strengthsLeft: [
      'Certified mountain biking and trail running guide',
      'Wellness instructor with 8+ years of practice',
      'Led multi-day biking and trail running expeditions across Nepal',
    ],
    strengthsRight: [
      'Blends adventure with mindfulness and recovery',
      'Trained in wilderness first aid and emergency response',
    ],
    fullBio: `*Certified mountain biking, trail running, and trekking guide* with over 8 years of experience leading adventures across Nepal.
\u2022 Passionate about helping travelers discover their potential through *adventure blended with mindfulness and recovery*.
\u2022 Trained in *wilderness first aid and emergency response*, ensuring safety on every journey.
\u2022 Currently training in alpine terrain to become a *certified peak climbing guide*.
\u2022 Led multi-day *mountain biking and trail running expeditions* across Nepal's diverse landscapes.
\u2022 Combines *wellness practices* with adventure, offering yoga and meditation sessions on multi-day trips.
\u2022 Passionate about *sustainable and responsible travel* in the Himalayas.`,
    lifeTitle: 'Pushing the Edges of Potential',
    lifeSubtitle: 'Anisha believes the outdoors is the best place to discover what you are capable of.',
    lifeDescription: 'From high-energy mountain biking to quiet moments of wellness on the trail, she helps travelers explore not just the landscape, but the full extent of their own potential.',
    galleryImages: [
      '/team/anisha-1.webp',
      '/team/anisha-2.webp',
      '/team/anisha-3.webp',
      '/team/anisha-4.webp',
      '/team/anisha-5.webp',
      '/team/anisha-6.webp',
    ],
  },
]
