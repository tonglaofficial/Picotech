import type { ClientSector, CompanyFact, IsoCertificate, Milestone } from "./types"

/** Source for everything in this file: Company Profile 2026 (PDF, 22 Dec 2026). */

export const mission = {
  en: "Quality, reliability and sincerity in every product and service we deliver to our customers",
  th: "ส่งมอบคุณภาพ ความเชื่อถือได้ ความจริงใจของผลิตภัณฑ์และบริการให้ลูกค้า",
}

export const milestones: Milestone[] = [
  {
    year: { en: "2000", th: "2543" },
    title: { en: "Company registered", th: "จดทะเบียนบริษัท" },
    body: {
      en: "Registered in Bangkok on 7 January 2000.",
      th: "จดทะเบียนที่กรุงเทพฯ เมื่อวันที่ 7 มกราคม 2543",
    },
  },
  {
    year: { en: "2015", th: "2558" },
    title: { en: "CCTV at 15 natural gas stations", th: "CCTV สถานีก๊าซธรรมชาติ 15 แห่ง" },
    body: {
      en: "Supplied and installed CCTV at 15 natural gas stations, and CCTV with access control for an energy-sector client.",
      th: "จัดซื้อพร้อมติดตั้ง CCTV ส่วนขยาย 15 สถานี และติดตั้ง CCTV กับ Access Control ให้ลูกค้ากลุ่มพลังงาน",
    },
  },
  {
    year: { en: "2019–2020", th: "2562–2563" },
    title: { en: "Fire alarm upgrades at 4 fuel depots", th: "ปรับปรุงระบบแจ้งเหตุเพลิงไหม้คลังน้ำมัน 4 แห่ง" },
    body: {
      en: "Fire alarm upgraded at 4 oil and petroleum depots, with fire suppression upgraded at one of them.",
      th: "คลังน้ำมันและคลังปิโตรเลียมรวม 4 แห่ง โดย 1 แห่งปรับปรุงระบบดับเพลิงด้วย",
    },
  },
  {
    year: { en: "2021–2022", th: "2564–2565" },
    title: { en: "Systems for 2 education clients", th: "งานระบบสถานศึกษา 2 แห่ง" },
    body: {
      en: "Network and CCTV for one; CCTV, access control and barrier gate maintenance for the other.",
      th: "ติดตั้งระบบ Network และ CCTV 1 แห่ง และบำรุงรักษา CCTV, Access Control และ Barrier Gate 1 แห่ง",
    },
  },
  {
    year: { en: "2024", th: "2567" },
    title: { en: "ISO 9001 and ISO 14001 certified", th: "การรับรอง ISO 9001 และ ISO 14001" },
    body: {
      en: "Current certificates issued by GSCS International Ltd., valid until May 2027.",
      th: "ใบรับรองฉบับปัจจุบันจาก GSCS International Ltd. มีผลถึงพฤษภาคม 2570",
    },
  },
]

/**
 * Client work by type of business. Client names and site locations are left out on
 * purpose (company decision); publish types and counts only.
 */
export const clientSectors: ClientSector[] = [
  {
    photo: { src: "/work-industrial.jpg", work: { en: "Fire suppression work", th: "งานระบบดับเพลิง" } },
    name: { en: "Industrial", th: "อุตสาหกรรมและโรงงาน" },
    clients: 7,
    systems: [
      { name: { en: "CCTV", th: "CCTV" }, clients: 4 },
      { name: { en: "Fire suppression", th: "ดับเพลิงอัตโนมัติ" }, clients: 2 },
      { name: { en: "Public address and access control", th: "เสียงประกาศและควบคุมการเข้า-ออก" }, clients: 1 },
    ],
    projects: [],
  },
  {
    photo: { src: "/work-energy.jpg", work: { en: "Fire alarm work", th: "งานระบบแจ้งเหตุเพลิงไหม้" } },
    name: { en: "Energy and utilities", th: "พลังงานและสาธารณูปโภค" },
    clients: 7,
    systems: [
      { name: { en: "Fire alarm", th: "แจ้งเหตุเพลิงไหม้" }, clients: 5 },
      { name: { en: "CCTV", th: "CCTV" }, clients: 3 },
      { name: { en: "Fire suppression", th: "ดับเพลิงอัตโนมัติ" }, clients: 1 },
      { name: { en: "Access control", th: "ควบคุมการเข้า-ออก" }, clients: 1 },
    ],
    projects: [
      {
        year: { en: "5-year contract", th: "สัญญา 5 ปี" },
        work: {
          en: "CCTV installation and maintenance at oil depots and aviation refuelling stations",
          th: "ติดตั้งและบำรุงรักษาระบบ CCTV คลังน้ำมันและสถานีเติมน้ำมันอากาศยาน",
        },
        count: { en: "8 sites", th: "8 แห่ง" },
      },
      {
        year: { en: "2020", th: "2563" },
        work: {
          en: "Fire alarm and fire suppression upgrade at an oil depot",
          th: "ปรับปรุงระบบแจ้งเหตุเพลิงไหม้และระบบดับเพลิง คลังน้ำมัน",
        },
        count: { en: "1 site", th: "1 แห่ง" },
      },
      {
        year: { en: "2020", th: "2563" },
        work: {
          en: "CCTV maintenance at natural gas stations",
          th: "บำรุงรักษาระบบ CCTV สถานีก๊าซธรรมชาติ",
        },
        count: { en: "15 sites", th: "15 แห่ง" },
      },
      {
        year: { en: "2019", th: "2562" },
        work: {
          en: "Fire alarm upgrade at an oil depot",
          th: "ปรับปรุงระบบแจ้งเหตุเพลิงไหม้ คลังน้ำมัน",
        },
        count: { en: "1 site", th: "1 แห่ง" },
      },
      {
        year: { en: "2019", th: "2562" },
        work: {
          en: "Fire alarm upgrade and installation at petroleum depots",
          th: "ปรับปรุงและติดตั้งระบบแจ้งเหตุเพลิงไหม้ คลังปิโตรเลียม",
        },
        count: { en: "2 sites", th: "2 แห่ง" },
      },
      {
        year: { en: "2015", th: "2558" },
        work: {
          en: "CCTV supply and installation at natural gas stations (expansion)",
          th: "จัดซื้อพร้อมติดตั้งระบบ CCTV สถานีก๊าซธรรมชาติ (ส่วนขยาย)",
        },
        count: { en: "15 sites", th: "15 แห่ง" },
      },
      {
        year: { en: "2015", th: "2558" },
        work: {
          en: "CCTV and access control installation",
          th: "ติดตั้งระบบ CCTV และ Access Control",
        },
      },
    ],
  },
  {
    photo: { src: "/work-hospital.jpg", work: { en: "Fire alarm work", th: "งานระบบแจ้งเหตุเพลิงไหม้" } },
    name: { en: "Hospitals", th: "โรงพยาบาล" },
    clients: 2,
    systems: [
      { name: { en: "Fire alarm", th: "แจ้งเหตุเพลิงไหม้" }, clients: 2 },
    ],
    projects: [],
  },
  {
    photo: { src: "/work-education.jpg", work: { en: "CCTV work", th: "งานระบบ CCTV" } },
    name: { en: "Education", th: "สถานศึกษา" },
    clients: 3,
    systems: [
      { name: { en: "Public address and access control", th: "เสียงประกาศและควบคุมการเข้า-ออก" }, clients: 3 },
      { name: { en: "CCTV", th: "CCTV" }, clients: 2 },
      { name: { en: "Network", th: "Network" }, clients: 1 },
    ],
    projects: [
      {
        year: { en: "2022", th: "2565" },
        work: {
          en: "CCTV, access control and barrier gate maintenance",
          th: "บำรุงรักษาระบบ CCTV, Access Control และ Barrier Gate",
        },
        count: { en: "1 site", th: "1 แห่ง" },
      },
      {
        year: { en: "2021", th: "2564" },
        work: {
          en: "Network and CCTV installation and maintenance in an academic building",
          th: "ติดตั้งและบำรุงรักษาระบบ Network และ CCTV อาคารสถานศึกษา",
        },
        count: { en: "1 building", th: "1 อาคาร" },
      },
    ],
  },
  {
    photo: { src: "/work-transport.jpg", work: { en: "Fire alarm work", th: "งานระบบแจ้งเหตุเพลิงไหม้" } },
    name: { en: "Transport and telecom", th: "ขนส่งและโทรคมนาคม" },
    clients: 3,
    systems: [
      { name: { en: "Fire alarm", th: "แจ้งเหตุเพลิงไหม้" }, clients: 1 },
      { name: { en: "Fire suppression", th: "ดับเพลิงอัตโนมัติ" }, clients: 1 },
      { name: { en: "CCTV", th: "CCTV" }, clients: 1 },
    ],
    projects: [
      {
        year: { en: "2019", th: "2562" },
        work: {
          en: "CCTV expansion for a telecom operator",
          th: "ขยายระบบ CCTV ให้ผู้ให้บริการโทรคมนาคม",
        },
        count: { en: "1 system", th: "1 ระบบ" },
      },
    ],
  },
  {
    photo: { src: "/work-bank.jpg", work: { en: "Fire alarm work", th: "งานระบบแจ้งเหตุเพลิงไหม้" } },
    name: { en: "Banks", th: "ธนาคาร" },
    clients: 3,
    systems: [
      { name: { en: "Fire alarm", th: "แจ้งเหตุเพลิงไหม้" }, clients: 1 },
      { name: { en: "Fire suppression", th: "ดับเพลิงอัตโนมัติ" }, clients: 1 },
      { name: { en: "Public address and access control", th: "เสียงประกาศและควบคุมการเข้า-ออก" }, clients: 1 },
    ],
    projects: [],
  },
  {
    photo: { src: "/work-commercial.jpg", work: { en: "Fire suppression work", th: "งานระบบดับเพลิง" } },
    name: { en: "Commercial and retail", th: "อาคารพาณิชย์และค้าปลีก" },
    clients: 3,
    systems: [
      { name: { en: "Fire suppression", th: "ดับเพลิงอัตโนมัติ" }, clients: 2 },
      { name: { en: "Public address and access control", th: "เสียงประกาศและควบคุมการเข้า-ออก" }, clients: 1 },
    ],
    projects: [],
  },
  {
    photo: { src: "/work-government.jpg", work: { en: "Public address work", th: "งานระบบเสียงประกาศ" } },
    name: { en: "Local government", th: "หน่วยงานท้องถิ่น" },
    clients: 1,
    systems: [
      { name: { en: "Public address and access control", th: "เสียงประกาศและควบคุมการเข้า-ออก" }, clients: 1 },
    ],
    projects: [],
  },
]

export const isoCertificates: IsoCertificate[] = [
  {
    standard: "ISO 9001:2015",
    title: { en: "Quality management system", th: "ระบบบริหารคุณภาพ" },
    number: "20011567",
    image: "/iso-9001.jpg",
    validity: { en: "15 May 2024 – 14 May 2027", th: "15 พฤษภาคม 2567 – 14 พฤษภาคม 2570" },
  },
  {
    standard: "ISO 14001:2015",
    title: { en: "Environmental management system", th: "ระบบบริหารสิ่งแวดล้อม" },
    number: "20011567",
    image: "/iso-14001.jpg",
    validity: { en: "16 May 2024 – 15 May 2027", th: "16 พฤษภาคม 2567 – 15 พฤษภาคม 2570" },
  },
]

export const companyFacts: CompanyFact[] = [
  {
    label: { en: "Registered name", th: "ชื่อจดทะเบียน" },
    value: { en: "PICO TECHNOLOGY WORLD CO.,LTD.", th: "บริษัท พิโคเทคโนโลยีเวิลด์ จำกัด" },
  },
  { label: { en: "Registered", th: "จดทะเบียน" }, value: { en: "7 January 2000", th: "7 มกราคม 2543" } },
  { label: { en: "Registration no.", th: "ทะเบียนนิติบุคคลเลขที่" }, value: { en: "0105543002431", th: "0105543002431" } },
  { label: { en: "Registered capital", th: "ทุนจดทะเบียน" }, value: { en: "THB 10,000,000", th: "10,000,000 บาท" } },
]

export const isoScope = {
  en: "Installation for electrical systems, security equipment engineering systems and services, including fire alarm, CCTV, public communication and solar cell power systems",
  th: "งานติดตั้งระบบไฟฟ้า งานระบบวิศวกรรมอุปกรณ์รักษาความปลอดภัยและงานบริการ รวมถึงระบบแจ้งเหตุเพลิงไหม้ ระบบ CCTV ระบบสื่อสารสาธารณะ และระบบไฟฟ้าโซลาร์เซลล์",
}
