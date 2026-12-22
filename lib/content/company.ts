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

/** Clients and documented projects grouped by type of business (grouping is ours, not in the profile). */
export const clientSectors: ClientSector[] = [
  {
    name: { en: "Industrial", th: "อุตสาหกรรมและโรงงาน" },
    clients: [
      { name: { en: "Mitsubishi Motors (Thailand)", th: "Mitsubishi Motors (Thailand)" }, work: { en: "CCTV", th: "CCTV" } },
      { name: { en: "Nissan Powertrain (Thailand)", th: "Nissan Powertrain (Thailand)" }, work: { en: "CCTV", th: "CCTV" } },
      { name: { en: "Bridgestone NCR", th: "Bridgestone NCR" }, work: { en: "Fire suppression", th: "ดับเพลิงอัตโนมัติ" } },
      { name: { en: "Apollo Factory", th: "Apollo Factory" }, work: { en: "Fire suppression", th: "ดับเพลิงอัตโนมัติ" } },
      { name: { en: "Thai Swedish Assembly", th: "Thai Swedish Assembly" }, work: { en: "Public address and access control", th: "เสียงประกาศและควบคุมการเข้า-ออก" } },
      { name: { en: "Johnson Controls World Services (Thailand)", th: "Johnson Controls World Services (Thailand)" }, work: { en: "CCTV", th: "CCTV" } },
      { name: { en: "Italthai Engineering", th: "อิตัลไทยเอ็นจิเนียริ่ง" }, work: { en: "CCTV", th: "CCTV" } },
    ],
    projects: [],
  },
  {
    name: { en: "Energy and utilities", th: "พลังงานและสาธารณูปโภค" },
    clients: [
      { name: { en: "PTT Si Racha, Khao Bo Ya and Wang Noi", th: "ปตท. ศรีราชา เขาบ่อยา และวังน้อย" }, work: { en: "Fire alarm", th: "แจ้งเหตุเพลิงไหม้" } },
      { name: { en: "PTT NGV mother stations", th: "ปตท. สถานีก๊าซธรรมชาติหลัก NGV" }, work: { en: "CCTV", th: "CCTV" } },
      { name: { en: "PTT Oil and Retail Business (OR)", th: "ปตท. น้ำมันและการค้าปลีก (OR)" }, work: { en: "Fire alarm and fire suppression", th: "แจ้งเหตุเพลิงไหม้และดับเพลิง" } },
      { name: { en: "PTT Digital Solutions and PTT ICT Solutions", th: "PTT Digital Solutions และ PTT ICT Solutions" }, work: { en: "CCTV and access control", th: "CCTV และ Access Control" } },
      { name: { en: "The Shell Company of Thailand", th: "The Shell Company of Thailand" }, work: { en: "CCTV", th: "CCTV" } },
      { name: { en: "Electricity Generating Authority of Thailand", th: "การไฟฟ้าฝ่ายผลิตแห่งประเทศไทย" }, work: { en: "Fire alarm", th: "แจ้งเหตุเพลิงไหม้" } },
      { name: { en: "Metropolitan Electricity Authority", th: "การไฟฟ้านครหลวง" }, work: { en: "Fire alarm", th: "แจ้งเหตุเพลิงไหม้" } },
      { name: { en: "Provincial Electricity Authority", th: "การไฟฟ้าส่วนภูมิภาค" }, work: { en: "Fire alarm", th: "แจ้งเหตุเพลิงไหม้" } },
    ],
    projects: [
      {
        year: { en: "5-year contract", th: "สัญญา 5 ปี" },
        client: { en: "PTT Digital Solutions", th: "PTT Digital Solutions" },
        work: {
          en: "CCTV installation and maintenance at 8 oil depots and aviation refuelling stations",
          th: "ติดตั้งและบำรุงรักษาระบบโทรทัศน์วงจรปิด คลังน้ำมันและสถานีเติมน้ำมันอากาศยาน 8 คลัง",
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
    ],
  },
  {
    name: { en: "Hospitals", th: "โรงพยาบาล" },
    clients: [
      { name: { en: "Bumrungrad International Hospital", th: "โรงพยาบาลบำรุงราษฎร์ อินเตอร์เนชั่นแนล" }, work: { en: "Fire alarm", th: "แจ้งเหตุเพลิงไหม้" } },
      { name: { en: "Srinagarind Hospital", th: "โรงพยาบาลศรีนครินทร์" }, work: { en: "Fire alarm", th: "แจ้งเหตุเพลิงไหม้" } },
    ],
    projects: [],
  },
  {
    name: { en: "Education", th: "สถานศึกษา" },
    clients: [
      { name: { en: "VISTEC and KVIS", th: "VISTEC และ KVIS" }, work: { en: "CCTV, network, public address and access control", th: "CCTV, Network, เสียงประกาศ และควบคุมการเข้า-ออก" } },
      { name: { en: "Srinakharinwirot University (Ongkharak)", th: "มหาวิทยาลัยศรีนครินทรวิโรฒ (องครักษ์)" }, work: { en: "Public address and access control", th: "เสียงประกาศและควบคุมการเข้า-ออก" } },
    ],
    projects: [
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
    ],
  },
  {
    name: { en: "Transport and telecom", th: "ขนส่งและโทรคมนาคม" },
    clients: [
      { name: { en: "BTS SkyTrain, 11 stations", th: "รถไฟฟ้าบีทีเอส 11 สถานี" }, work: { en: "Fire alarm", th: "แจ้งเหตุเพลิงไหม้" } },
      { name: { en: "Advanced Info Service", th: "Advanced Info Service" }, work: { en: "Fire suppression", th: "ดับเพลิงอัตโนมัติ" } },
      { name: { en: "CAT Telecom", th: "กสท โทรคมนาคม (CAT)" }, work: { en: "CCTV", th: "CCTV" } },
    ],
    projects: [
      {
        year: { en: "2019", th: "2562" },
        client: { en: "CAT Telecom", th: "กสท โทรคมนาคม (CAT)" },
        work: { en: "CCTV expansion, 1 system", th: "Expansion CCTV 1 ระบบ" },
      },
    ],
  },
  {
    name: { en: "Banks", th: "ธนาคาร" },
    clients: [
      { name: { en: "Bank of Thailand (Khon Kaen)", th: "ธนาคารแห่งประเทศไทย (ขอนแก่น)" }, work: { en: "Fire alarm", th: "แจ้งเหตุเพลิงไหม้" } },
      { name: { en: "Krungsri Ayutthaya Bank", th: "Krungsri Ayutthaya Bank" }, work: { en: "Fire suppression", th: "ดับเพลิงอัตโนมัติ" } },
      { name: { en: "United Overseas Bank (Thai)", th: "United Overseas Bank (Thai)" }, work: { en: "Public address and access control", th: "เสียงประกาศและควบคุมการเข้า-ออก" } },
    ],
    projects: [],
  },
  {
    name: { en: "Commercial and retail", th: "อาคารพาณิชย์และค้าปลีก" },
    clients: [
      { name: { en: "Interlink Tower", th: "Interlink Tower" }, work: { en: "Fire suppression", th: "ดับเพลิงอัตโนมัติ" } },
      { name: { en: "Century The Movie Plaza 2", th: "Century The Movie Plaza 2" }, work: { en: "Fire suppression", th: "ดับเพลิงอัตโนมัติ" } },
      { name: { en: "C.P. Retailing and Marketing", th: "C.P. Retailing and Marketing" }, work: { en: "Public address and access control", th: "เสียงประกาศและควบคุมการเข้า-ออก" } },
    ],
    projects: [],
  },
  {
    name: { en: "Local government", th: "หน่วยงานท้องถิ่น" },
    clients: [
      { name: { en: "Ban Suan Municipality, Chonburi", th: "เทศบาลบ้านสวน จ.ชลบุรี" }, work: { en: "Public address and access control", th: "เสียงประกาศและควบคุมการเข้า-ออก" } },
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
