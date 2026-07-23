import type { HeroSlide, SiteInfo, Stat } from "./types"

// TODO(real-data): replace placeholder phone, address details, HR email and
// social links with confirmed company information before launch.
export const siteInfo: SiteInfo = {
  companyName: {
    en: "Pico Technology World Co., Ltd.",
    th: "บริษัท พิโคเทคโนโลยีเวิลด์ จำกัด",
  },
  address: {
    en: "7/106, 7/108 Soi Ramkhamhaeng 152, Saphan Sung, Bangkok 10240",
    th: "7/106, 7/108 ซอยรามคำแหง 152 แขวงสะพานสูง เขตสะพานสูง กรุงเทพมหานคร 10240",
  },
  phone: {
    en: "02-728-1021-2 · 24/7 emergency line for contract customers",
    th: "02-728-1021-2 · สายด่วนฉุกเฉิน 24 ชม. สำหรับลูกค้าสัญญา",
  },
  email: "info@picotechnologyworld.co.th",
  hrEmail: "hr@picotechnologyworld.co.th", // TODO(real-data): confirm HR inbox
  hours: {
    en: "Monday–Friday, 8:30–17:30 · Emergency response 24/7",
    th: "จันทร์–ศุกร์ 8:30–17:30 · บริการฉุกเฉินตลอด 24 ชั่วโมง",
  },
  social: [
    // TODO(real-data): real profile URLs
    { label: "Facebook", href: "https://facebook.com" },
    { label: "LINE", href: "https://line.me" },
  ],
  web3formsAccessKey: "", // TODO(real-data): create a free key at web3forms.com
  // TODO(real-data): replace with looping work-process footage of Pico crews when available
  introVideo: { src: "/hero-globe.mp4", poster: null },
  heroVideo: { src: "/hero-globe.mp4", poster: null },
}

// TODO(real-data): confirm figures with the company before launch.
export const stats: Stat[] = [
  { to: 25, suffix: "+", label: { en: "Years of experience", th: "ปีแห่งประสบการณ์" } },
  { to: 500, suffix: "+", label: { en: "Projects completed", th: "โครงการที่ส่งมอบสำเร็จ" } },
  {
    to: 120,
    suffix: "+",
    label: { en: "Buildings under maintenance", th: "อาคารภายใต้สัญญาบำรุงรักษา" },
  },
  { to: 24, suffix: "/7", label: { en: "Emergency support", th: "บริการฉุกเฉินตลอดเวลา" } },
]

export const heroSlides: HeroSlide[] = [
  {
    eyebrow: { en: "Fire protection engineering", th: "วิศวกรรมระบบป้องกันอัคคีภัย" },
    title: {
      en: "Engineering that protects lives, assets and business continuity",
      th: "วิศวกรรมที่ปกป้องชีวิต ทรัพย์สิน และความต่อเนื่องของธุรกิจ",
    },
    body: {
      en: "Design, installation and maintenance of complete fire alarm and suppression systems — engineered to NFPA standards and Thai fire safety law since 2000.",
      th: "ออกแบบ ติดตั้ง และบำรุงรักษาระบบแจ้งเหตุเพลิงไหม้และระบบดับเพลิงครบวงจร ตามมาตรฐาน NFPA และกฎหมายไทย ตั้งแต่ปี 2543",
    },
    ctaLabel: { en: "Request a Free Site Survey", th: "ขอสำรวจหน้างานฟรี" },
    ctaHref: "/contact",
    video: { src: "/hero-detector-install.mp4", poster: null },
  },
  {
    eyebrow: { en: "How we work", th: "ขั้นตอนการทำงานของเรา" },
    title: {
      en: "A disciplined process, from first survey to final certificate",
      th: "กระบวนการที่เป็นระบบ ตั้งแต่สำรวจครั้งแรกจนถึงใบรับรองฉบับสุดท้าย",
    },
    body: {
      en: "Every workflow — design, installation, preventive maintenance — follows a documented step-by-step process you can see before you hire us.",
      th: "ทุกงาน ไม่ว่าออกแบบ ติดตั้ง หรือบำรุงรักษาเชิงป้องกัน มีขั้นตอนการทำงานชัดเจนที่คุณเห็นได้ก่อนตัดสินใจจ้าง",
    },
    ctaLabel: { en: "See our process", th: "ดูขั้นตอนการทำงาน" },
    ctaHref: "/services",
    video: { src: "/hero-panel-work.mp4", poster: null },
  },
  {
    eyebrow: { en: "Trusted partner brands", th: "แบรนด์พันธมิตรที่ไว้วางใจ" },
    title: {
      en: "World-class equipment, supported by the team that installs it",
      th: "อุปกรณ์ระดับโลก พร้อมทีมติดตั้งที่ดูแลต่อเนื่อง",
    },
    body: {
      en: "We partner with leading fire safety brands — every product we supply is installed and serviced by our own technicians.",
      th: "เราร่วมงานกับแบรนด์ความปลอดภัยอัคคีภัยชั้นนำ ทุกอุปกรณ์ที่จัดหาให้ ติดตั้งและดูแลโดยช่างเทคนิคของเราเอง",
    },
    ctaLabel: { en: "Explore partner brands", th: "ดูแบรนด์พันธมิตร" },
    ctaHref: "/products",
    video: { src: "/hero-equipment.mp4", poster: null },
  },
  {
    eyebrow: { en: "25 years of trust", th: "25 ปีแห่งความไว้วางใจ" },
    title: {
      en: "From a small engineering team to 500+ projects nationwide",
      th: "จากทีมวิศวกรกลุ่มเล็ก สู่กว่า 500 โครงการทั่วประเทศ",
    },
    body: {
      en: "Founded in Bangkok in 2000 on one principle: fire protection deserves real engineering rigour. That principle hasn't changed.",
      th: "ก่อตั้งที่กรุงเทพฯ ปี 2543 ด้วยหลักการเดียว: งานป้องกันอัคคีภัยต้องได้วิศวกรรมที่เข้มงวดจริง หลักการนั้นไม่เคยเปลี่ยน",
    },
    ctaLabel: { en: "Read our story", th: "อ่านเรื่องราวของเรา" },
    ctaHref: "/company",
    video: { src: "/hero-testing.mp4", poster: null },
  },
  {
    eyebrow: { en: "Join our team", th: "ร่วมงานกับเรา" },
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
    video: { src: "/hero-scaffolding-team.mp4", poster: null },
  },
]
