import type { HeroPhoto, HeroSlide, SiteInfo, Stat } from "./types"

// Address and phone: Company Profile 2026. TODO(real-data): confirm the inbox,
// HR email, opening hours and social links.
export const siteInfo: SiteInfo = {
  companyName: {
    en: "Pico Technology World Co., Ltd.",
    th: "บริษัท พิโคเทคโนโลยีเวิลด์ จำกัด",
  },
  address: {
    en: "7/106, 7/108 Soi Ramkhamhaeng 152, Ratphatthana, Saphan Sung, Bangkok 10240",
    th: "7/106, 7/108 ซอยรามคำแหง 152 แขวงราษฎร์พัฒนา เขตสะพานสูง กรุงเทพมหานคร 10240",
  },
  phone: {
    en: "02-728-1021-2, 02-372-0198",
    th: "02-728-1021-2, 02-372-0198",
  },
  email: "Praphin@picotech.co.th",
  hrEmail: "Praphin@picotech.co.th", // TODO(real-data): confirm HR inbox
  hours: {
    en: "Monday–Friday, 8:30–17:30 · Emergency response 24/7",
    th: "จันทร์–ศุกร์ 8:30–17:30 · บริการฉุกเฉินตลอด 24 ชั่วโมง",
  },
  social: [
    // TODO(real-data): add the real Facebook and LINE URLs; the footer shows them once listed.
  ],
  web3formsAccessKey: "", // TODO(real-data): create a free key at web3forms.com
  // TODO(real-data): replace with looping work-process footage of Pico crews when available
  introVideo: { src: "/hero-globe.mp4", poster: null },
  heroVideo: { src: "/hero-globe.mp4", poster: null },
}

// Figures from the Company Profile 2026.
export const stats: Stat[] = [
  { to: 26, suffix: "", label: { en: "Years since registration in 2000", th: "ปี นับจากจดทะเบียนปี 2543" } },
  { to: 7, suffix: "", label: { en: "Core systems", th: "ระบบหลักที่ให้บริการ" } },
  { to: 11, suffix: "", label: { en: "Rail stations with our fire alarm work", th: "สถานีรถไฟฟ้า งานระบบแจ้งเหตุเพลิงไหม้" } },
  { to: 15, suffix: "", label: { en: "Natural gas stations with our CCTV work", th: "สถานีก๊าซธรรมชาติ งานระบบ CCTV" } },
]

export const heroSlides: HeroSlide[] = [
  {
    title: {
      en: "Engineering that protects lives, assets and business continuity",
      th: "วิศวกรรมที่ปกป้องชีวิต ทรัพย์สิน และความต่อเนื่องของธุรกิจ",
    },
    body: {
      en: "Design, installation and maintenance of complete fire alarm and suppression systems — engineered to NFPA standards and Thai fire safety law since 2000.",
      th: "ออกแบบ ติดตั้ง และบำรุงรักษาระบบแจ้งเหตุเพลิงไหม้และระบบดับเพลิงครบวงจร ตามมาตรฐาน NFPA และกฎหมายไทย ตั้งแต่ปี 2543",
    },
    ctaLabel: { en: "Contact us", th: "ติดต่อ" },
    ctaHref: "/contact",
    video: { src: "/hero-steady-install.mp4", poster: "/hero-steady-install.jpg" },
  },
  {
    title: {
      en: "A disciplined process, from first survey to final certificate",
      th: "กระบวนการที่เป็นระบบ ตั้งแต่สำรวจครั้งแรกจนถึงใบรับรองฉบับสุดท้าย",
    },
    body: {
      en: "Every workflow — design, installation, preventive maintenance — follows a documented step-by-step process you can see before you hire us.",
      th: "ทุกงาน ไม่ว่าออกแบบ ติดตั้ง หรือบำรุงรักษาเชิงป้องกัน มีขั้นตอนการทำงานชัดเจนที่คุณเห็นได้ก่อนตัดสินใจจ้าง",
    },
    ctaLabel: { en: "See our services", th: "ดูบริการของเรา" },
    ctaHref: "/services",
    video: { src: "/hero-steady-process.mp4", poster: "/hero-steady-process.jpg" },
  },
  {
    title: {
      en: "Fire alarm work at 11 rail stations and 4 fuel depots",
      th: "งานระบบแจ้งเหตุเพลิงไหม้สถานีรถไฟฟ้า 11 สถานี และคลังน้ำมัน 4 แห่ง",
    },
    body: {
      en: "Founded in Bangkok in 2000 on one principle: fire protection deserves real engineering rigour. That principle hasn't changed.",
      th: "ก่อตั้งที่กรุงเทพฯ ปี 2543 ด้วยหลักการเดียว: งานป้องกันอัคคีภัยต้องได้วิศวกรรมที่เข้มงวดจริง หลักการนั้นไม่เคยเปลี่ยน",
    },
    ctaLabel: { en: "See our references", th: "ดูผลงานอ้างอิง" },
    ctaHref: "/company#projects",
    video: { src: "/hero-steady-systems.mp4", poster: "/hero-steady-systems.jpg" },
  },
  {
    title: {
      en: "Build systems that protect lives — every day, on every site",
      th: "มาสร้างระบบที่ปกป้องชีวิตผู้คน ทุกวัน ในทุกหน้างาน",
    },
    body: {
      en: "Engineers, technicians and fresh graduates: grow your career with a team that takes safety seriously.",
      th: "วิศวกร ช่างเทคนิค และนักศึกษาจบใหม่ เติบโตไปกับทีมที่จริงจังเรื่องความปลอดภัย",
    },
    ctaLabel: { en: "See open positions", th: "ดูตำแหน่งงานที่เปิดรับ" },
    ctaHref: "/careers",
    video: { src: "/hero-steady-team.mp4", poster: "/hero-steady-team.jpg" },
  },
]

/** Photos that take turns in the Home hero frame. Crop to 1.618:1 (980×606 or larger). */
export const heroPhotos: HeroPhoto[] = [
  {
    src: "/hero-photo-panel-board.jpg",
    alt: { en: "Pico technicians holding a control panel board", th: "ช่างพิโคสองคนกำลังถือแผงวงจรของตู้ควบคุม" },
  },
  {
    src: "/hero-photo-cabinet-clean.jpg",
    alt: { en: "Pico technician blowing dust out of a red equipment cabinet", th: "ช่างพิโคเป่าฝุ่นทำความสะอาดตู้อุปกรณ์สีแดง" },
  },
]
