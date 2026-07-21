import type { Partner } from "./types"

/**
 * Partner Brands shown on /products and /products/[slug].
 *
 * TODO(real-data): every partner below is a placeholder. Replace slug, name,
 * logo and all copy with the real partner list before launch. Adding a
 * partner = adding one object here; the pages generate themselves.
 */
export const partners: Partner[] = [
  {
    slug: "partner-a",
    name: "Partner Brand A", // TODO(real-data)
    category: { en: "Fire alarm & detection", th: "ระบบแจ้งเหตุเพลิงไหม้และตรวจจับ" },
    tagline: {
      en: "Addressable fire alarm panels and detection devices",
      th: "ตู้ควบคุมแจ้งเหตุแบบ Addressable และอุปกรณ์ตรวจจับ",
    },
    history: {
      en: "Pico has designed and installed this brand's alarm systems in high-rise and industrial projects for over a decade, with factory-trained technicians on staff.",
      th: "พิโคออกแบบและติดตั้งระบบแจ้งเหตุของแบรนด์นี้ในอาคารสูงและโรงงานมานานกว่าสิบปี พร้อมทีมช่างที่ผ่านการอบรมจากโรงงานโดยตรง",
    },
    productLines: [
      {
        name: { en: "Addressable control panels", th: "ตู้ควบคุมแบบ Addressable" },
        description: {
          en: "Networked panels with graphic monitoring for large facilities.",
          th: "ตู้ควบคุมเชื่อมต่อเครือข่ายพร้อมระบบแสดงผลกราฟิกสำหรับอาคารขนาดใหญ่",
        },
      },
      {
        name: { en: "Smoke & heat detectors", th: "อุปกรณ์ตรวจจับควันและความร้อน" },
        description: {
          en: "Full range of spot, beam and aspirating detection.",
          th: "อุปกรณ์ตรวจจับครบทั้งแบบจุด แบบลำแสง และแบบสุ่มอากาศ",
        },
      },
    ],
    logo: null, // TODO(real-data): /partners/partner-a.png
  },
  {
    slug: "partner-b",
    name: "Partner Brand B", // TODO(real-data)
    category: { en: "Fire suppression", th: "ระบบดับเพลิงอัตโนมัติ" },
    tagline: {
      en: "Sprinklers, valves and clean agent suppression systems",
      th: "สปริงเกลอร์ วาล์ว และระบบดับเพลิงสารสะอาด",
    },
    history: {
      en: "Authorized installer of this brand's suppression equipment, from ESFR warehouse sprinklers to FM-200 systems in data centers.",
      th: "ผู้ติดตั้งที่ได้รับการรับรองของแบรนด์นี้ ตั้งแต่สปริงเกลอร์ ESFR ในคลังสินค้า จนถึงระบบ FM-200 ในศูนย์ข้อมูล",
    },
    productLines: [
      {
        name: { en: "Automatic sprinkler systems", th: "ระบบสปริงเกลอร์อัตโนมัติ" },
        description: {
          en: "UL/FM approved heads, valves and alarm check assemblies.",
          th: "หัวกระจายน้ำ วาล์ว และชุดสัญญาณเตือนที่ผ่านการรับรอง UL/FM",
        },
      },
      {
        name: { en: "Clean agent systems", th: "ระบบสารสะอาด" },
        description: {
          en: "FM-200 and inert gas suppression for critical rooms.",
          th: "ระบบ FM-200 และก๊าซเฉื่อยสำหรับห้องสำคัญยิ่งยวด",
        },
      },
    ],
    logo: null, // TODO(real-data)
  },
  {
    slug: "partner-c",
    name: "Partner Brand C", // TODO(real-data)
    category: { en: "Fire pumps", th: "เครื่องสูบน้ำดับเพลิง" },
    tagline: {
      en: "Listed fire pumps and controllers",
      th: "เครื่องสูบน้ำดับเพลิงและตู้ควบคุมที่ผ่านการรับรอง",
    },
    history: {
      en: "Pico supplies, installs and commissions this brand's pump sets to NFPA 20, and services them under long-term maintenance contracts.",
      th: "พิโคจัดหา ติดตั้ง และทดสอบส่งมอบชุดเครื่องสูบน้ำของแบรนด์นี้ตาม NFPA 20 พร้อมดูแลภายใต้สัญญาบำรุงรักษาระยะยาว",
    },
    productLines: [
      {
        name: { en: "Electric & diesel fire pumps", th: "เครื่องสูบน้ำไฟฟ้าและดีเซล" },
        description: {
          en: "Split-case, end-suction and vertical turbine sets.",
          th: "แบบ Split-case, End-suction และ Vertical turbine",
        },
      },
    ],
    logo: null, // TODO(real-data)
  },
  {
    slug: "partner-d",
    name: "Partner Brand D", // TODO(real-data)
    category: { en: "Special hazard detection", th: "ระบบตรวจจับความเสี่ยงพิเศษ" },
    tagline: {
      en: "Aspirating smoke detection and gas detection",
      th: "ระบบตรวจจับควันแบบสุ่มอากาศและตรวจจับก๊าซ",
    },
    history: {
      en: "Certified design partner for very-early-warning detection in server halls, cleanrooms and heritage buildings.",
      th: "พันธมิตรออกแบบที่ได้รับการรับรองด้านระบบเตือนภัยล่วงหน้าพิเศษ สำหรับห้องเซิร์ฟเวอร์ ห้องสะอาด และอาคารอนุรักษ์",
    },
    productLines: [
      {
        name: { en: "Aspirating detection (VESDA-class)", th: "ระบบตรวจจับแบบสุ่มอากาศ" },
        description: {
          en: "Very early warning smoke detection for critical spaces.",
          th: "ตรวจจับควันระยะเริ่มต้นสำหรับพื้นที่สำคัญ",
        },
      },
    ],
    logo: null, // TODO(real-data)
  },
]
