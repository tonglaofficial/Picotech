import type { Job } from "./types"

/**
 * Open positions shown on /careers.
 *
 * TODO(real-data): all positions are placeholders — replace with the real
 * openings from HR. Adding a position = adding one object here.
 */
export const jobs: Job[] = [
  {
    slug: "project-engineer",
    title: { en: "Project Engineer (Fire Protection)", th: "วิศวกรโครงการ (ระบบป้องกันอัคคีภัย)" },
    type: { en: "Full-time", th: "งานประจำ" },
    location: { en: "Bangkok", th: "กรุงเทพฯ" },
    freshGradFriendly: false,
    summary: {
      en: "Run fire protection projects from design coordination to commissioning.",
      th: "ดูแลโครงการระบบป้องกันอัคคีภัยตั้งแต่ประสานงานออกแบบจนถึงส่งมอบระบบ",
    },
    requirements: [
      { en: "B.Eng. Mechanical or Electrical Engineering", th: "ปริญญาตรีวิศวกรรมเครื่องกลหรือไฟฟ้า" },
      { en: "2+ years in building systems or fire protection", th: "ประสบการณ์ 2 ปีขึ้นไปในงานระบบอาคารหรือป้องกันอัคคีภัย" },
      { en: "Associate engineer license or higher", th: "มีใบประกอบวิชาชีพระดับภาคีขึ้นไป" },
    ],
  },
  {
    slug: "service-technician",
    title: { en: "Service Technician", th: "ช่างเทคนิคบริการ" },
    type: { en: "Full-time", th: "งานประจำ" },
    location: { en: "Bangkok & nationwide sites", th: "กรุงเทพฯ และหน้างานทั่วประเทศ" },
    freshGradFriendly: true,
    summary: {
      en: "Install, test and maintain fire alarm and suppression systems on site.",
      th: "ติดตั้ง ทดสอบ และบำรุงรักษาระบบแจ้งเหตุเพลิงไหม้และระบบดับเพลิงหน้างาน",
    },
    requirements: [
      { en: "Vocational certificate or diploma in electrical/mechanical", th: "ปวช./ปวส. สาขาไฟฟ้าหรือเครื่องกล" },
      { en: "Willing to travel to project sites", th: "สามารถเดินทางไปหน้างานต่างจังหวัดได้" },
    ],
  },
  {
    slug: "sales-engineer",
    title: { en: "Sales Engineer", th: "วิศวกรฝ่ายขาย" },
    type: { en: "Full-time", th: "งานประจำ" },
    location: { en: "Bangkok", th: "กรุงเทพฯ" },
    freshGradFriendly: true,
    summary: {
      en: "Turn site surveys into honest, engineering-backed proposals.",
      th: "เปลี่ยนการสำรวจหน้างานเป็นข้อเสนอที่ตรงไปตรงมาบนพื้นฐานวิศวกรรม",
    },
    requirements: [
      { en: "B.Eng. any field; fire protection interest a plus", th: "ปริญญาตรีวิศวกรรมทุกสาขา สนใจงานป้องกันอัคคีภัยเป็นพิเศษ" },
      { en: "Good communication in Thai and English", th: "สื่อสารภาษาไทยและอังกฤษได้ดี" },
    ],
  },
]
