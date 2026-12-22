import type { CompanyFact, IsoCertificate, Milestone, ReferenceGroup, ReferenceProject } from "./types"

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
    title: { en: "CCTV for PTT NGV stations", th: "CCTV สถานีก๊าซธรรมชาติหลัก NGV ของ ปตท." },
    body: {
      en: "Supplied and installed CCTV at 15 PTT NGV mother stations, and CCTV with access control for PTT ICT Solutions.",
      th: "จัดซื้อพร้อมติดตั้ง CCTV ส่วนขยายเพิ่มเติม 15 สถานี และติดตั้ง CCTV กับ Access Control ให้ PTT ICT Solutions",
    },
  },
  {
    year: { en: "2019–2020", th: "2562–2563" },
    title: { en: "Fire alarm upgrades at OR depots", th: "ปรับปรุงระบบแจ้งเหตุเพลิงไหม้คลังของ OR" },
    body: {
      en: "Khon Kaen, Surat Thani, Lam Luk Ka and Saraburi depots, with fire suppression upgraded at Saraburi.",
      th: "คลังขอนแก่น สุราษฎร์ธานี ลำลูกกา และสระบุรี โดยที่สระบุรีปรับปรุงระบบดับเพลิงด้วย",
    },
  },
  {
    year: { en: "2021–2022", th: "2564–2565" },
    title: { en: "VISTEC and KVIS", th: "VISTEC และ KVIS" },
    body: {
      en: "Network and CCTV for VISTEC; CCTV, access control and barrier gate maintenance for KVIS.",
      th: "ระบบ Network และ CCTV ให้ VISTEC และบำรุงรักษา CCTV, Access Control และ Barrier Gate ให้ KVIS",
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

export const referenceProjects: ReferenceProject[] = [
  {
    year: { en: "5-year contract", th: "สัญญา 5 ปี" },
    client: { en: "PTT Digital Solutions", th: "PTT Digital Solutions" },
    work: {
      en: "CCTV installation and maintenance at 8 oil depots and aviation refuelling stations",
      th: "ติดตั้งและบำรุงรักษาระบบโทรทัศน์วงจรปิด คลังน้ำมันและสถานีเติมน้ำมันอากาศยาน 8 คลัง",
    },
  },
  {
    year: { en: "2022", th: "2565" },
    client: { en: "Kamnoetvidya Science Academy (KVIS)", th: "โรงเรียนกำเนิดวิทย์ (KVIS)" },
    work: {
      en: "CCTV, access control and barrier gate maintenance",
      th: "บำรุงรักษาอุปกรณ์ระบบ CCTV ระบบ Access Control และระบบ Barrier Gate ประจำปีการศึกษา 2565",
    },
  },
  {
    year: { en: "2021", th: "2564" },
    client: { en: "Vidyasirimedhi Institute (VISTEC)", th: "สถาบันวิทยสิริเมธี (VISTEC)" },
    work: {
      en: "Network and CCTV installation and maintenance, Faculty Center building (T4)",
      th: "ติดตั้งและบำรุงรักษาระบบ Network และ CCTV อาคาร Faculty Center (T4)",
    },
  },
  {
    year: { en: "2020", th: "2563" },
    client: { en: "PTT Oil and Retail Business (OR)", th: "ปตท. น้ำมันและการค้าปลีก (OR)" },
    work: {
      en: "Fire alarm and fire suppression upgrade, Saraburi oil depot",
      th: "ปรับปรุงระบบแจ้งเหตุเพลิงไหม้และระบบดับเพลิง คลังน้ำมันสระบุรี",
    },
  },
  {
    year: { en: "2020", th: "2563" },
    client: { en: "PTT", th: "ปตท." },
    work: {
      en: "CCTV maintenance at 15 NGV mother stations",
      th: "บำรุงรักษาระบบ CCTV ในสถานีก๊าซธรรมชาติหลัก NGV 15 สถานี",
    },
  },
  {
    year: { en: "2019", th: "2562" },
    client: { en: "PTT Oil and Retail Business (OR)", th: "ปตท. น้ำมันและการค้าปลีก (OR)" },
    work: {
      en: "Fire alarm upgrade, Lam Luk Ka oil depot",
      th: "ปรับปรุงระบบแจ้งเหตุเพลิงไหม้ คลังน้ำมันลำลูกกา",
    },
  },
  {
    year: { en: "2019", th: "2562" },
    client: { en: "PTT Oil and Retail Business (OR)", th: "ปตท. น้ำมันและการค้าปลีก (OR)" },
    work: {
      en: "Fire alarm upgrade and installation, Khon Kaen and Surat Thani petroleum depots",
      th: "ปรับปรุงและติดตั้งระบบแจ้งเหตุเพลิงไหม้ คลังปิโตรเลียมขอนแก่น และคลังปิโตรเลียมสุราษฎร์ธานี",
    },
  },
  {
    year: { en: "2019", th: "2562" },
    client: { en: "CAT Telecom", th: "กสท โทรคมนาคม (CAT)" },
    work: { en: "CCTV expansion, 1 system", th: "Expansion CCTV 1 ระบบ" },
  },
  {
    year: { en: "2015", th: "2558" },
    client: { en: "PTT", th: "ปตท." },
    work: {
      en: "CCTV supply and installation at 15 NGV mother stations (expansion)",
      th: "จัดซื้อพร้อมติดตั้งระบบ CCTV ในสถานีก๊าซธรรมชาติหลัก NGV ส่วนขยายเพิ่มเติม 15 สถานี",
    },
  },
  {
    year: { en: "2015", th: "2558" },
    client: { en: "PTT ICT Solutions", th: "PTT ICT Solutions" },
    work: { en: "CCTV and access control installation", th: "ติดตั้งระบบ CCTV และ Access Control" },
  },
]

export const referenceGroups: ReferenceGroup[] = [
  {
    system: { en: "Fire alarm", th: "ระบบแจ้งเหตุเพลิงไหม้" },
    clients: [
      { en: "BTS SkyTrain, 11 stations", th: "รถไฟฟ้าบีทีเอส 11 สถานี" },
      { en: "Bank of Thailand (Khon Kaen)", th: "ธนาคารแห่งประเทศไทย (ขอนแก่น)" },
      { en: "Electricity Generating Authority of Thailand", th: "การไฟฟ้าฝ่ายผลิตแห่งประเทศไทย" },
      { en: "Provincial Electricity Authority", th: "การไฟฟ้าส่วนภูมิภาค" },
      { en: "Metropolitan Electricity Authority", th: "การไฟฟ้านครหลวง" },
      { en: "Srinagarind Hospital", th: "โรงพยาบาลศรีนครินทร์" },
      { en: "Bumrungrad International Hospital", th: "โรงพยาบาลบำรุงราษฎร์ อินเตอร์เนชั่นแนล" },
      { en: "PTT Si Racha, Khao Bo Ya and Wang Noi", th: "ปตท. ศรีราชา เขาบ่อยา และวังน้อย" },
    ],
  },
  {
    system: { en: "Fire suppression", th: "ระบบดับเพลิงอัตโนมัติ" },
    clients: [
      { en: "Advanced Info Service", th: "Advanced Info Service" },
      { en: "Krungsri Ayutthaya Bank", th: "Krungsri Ayutthaya Bank" },
      { en: "Bridgestone NCR", th: "Bridgestone NCR" },
      { en: "Interlink Tower", th: "Interlink Tower" },
      { en: "Apollo Factory", th: "Apollo Factory" },
      { en: "Century The Movie Plaza 2", th: "Century The Movie Plaza 2" },
    ],
  },
  {
    system: { en: "CCTV", th: "โทรทัศน์วงจรปิด" },
    clients: [
      { en: "PTT NGV, 13 mother stations", th: "PTT NGV 13 สถานีก๊าซธรรมชาติหลัก" },
      { en: "The Shell Company of Thailand", th: "The Shell Company of Thailand" },
      { en: "Johnson Controls World Services (Thailand)", th: "Johnson Controls World Services (Thailand)" },
      { en: "Mitsubishi Motors (Thailand)", th: "Mitsubishi Motors (Thailand)" },
      { en: "Nissan Powertrain (Thailand)", th: "Nissan Powertrain (Thailand)" },
      { en: "Italthai Engineering", th: "อิตัลไทยเอ็นจิเนียริ่ง" },
    ],
  },
  {
    system: { en: "Public address and access control", th: "เสียงประกาศและควบคุมการผ่านเข้า-ออก" },
    clients: [
      { en: "United Overseas Bank (Thai)", th: "United Overseas Bank (Thai)" },
      { en: "Thai Swedish Assembly", th: "Thai Swedish Assembly" },
      { en: "C.P. Retailing and Marketing", th: "C.P. Retailing and Marketing" },
      { en: "Ban Suan Municipality, Chonburi", th: "เทศบาลบ้านสวน จ.ชลบุรี" },
      { en: "VISTEC and KVIS", th: "VISTEC และ KVIS" },
      { en: "Srinakharinwirot University (Ongkharak)", th: "มหาวิทยาลัยศรีนครินทรวิโรฒ (องครักษ์)" },
    ],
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
