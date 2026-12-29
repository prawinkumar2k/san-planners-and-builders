// Pictures used on the pages. Gallery photos are managed separately.
import aboutIntro from '../assets/optimized/about.jpg'
import founder from '../assets/optimized/group/founder.jpg'

const exterior = (n) => `/media/web/exterior/Img${n}.jpg`

export const PHOTOS = {
  aboutIntro,
  founder,
  homeTop: exterior(4),
  aboutTop: exterior(2),
  services: exterior(4),
  projects: exterior(5),
  contact: '/media/web/interior/Img3.jpg',
  serviceZones: exterior(6),
  privacy: exterior(4),
  footer: [1, 2, 3, 5, 7, 8].map((n) => `/media/thumbs/exterior/Img${n}.jpg`),
}
