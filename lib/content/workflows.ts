import type { Workflow } from "./types"

/**
 * The four service Workflows shown on /services, each with its Process
 * Diagram steps — the selling point of the site.
 *
 * TODO(real-data): review every step with the engineering team so the
 * published process matches how Pico actually works.
 */
export const workflows: Workflow[] = [
  {
    slug: "design",
    title: { en: "Project Design Work", th: "งานออกแบบระบบ" },
    summary: {
      en: "Fire system design engineered to NFPA standards and Thai law, signed by licensed engineers.",
      th: "ออกแบบระบบป้องกันอัคคีภัยตามมาตรฐาน NFPA และกฎหมายไทย ลงนามรับรองโดยวิศวกรใบอนุญาต",
    },
    steps: [
      {
        title: { en: "Site survey & risk assessment", th: "สำรวจหน้างานและประเมินความเสี่ยง" },
        description: {
          en: "Inspect the facility, classify hazards and identify compliance gaps.",
          th: "ตรวจสอบสถานที่ จำแนกความเสี่ยง และหาจุดที่ยังไม่สอดคล้องตามกฎหมาย",
        },
      },
      {
        title: { en: "Concept & code review", th: "วางแนวคิดและตรวจข้อกฎหมาย" },
        description: {
          en: "Select the right system types against NFPA and Thai Ministerial Regulations.",
          th: "เลือกประเภทระบบที่เหมาะสมตาม NFPA และกฎกระทรวง",
        },
      },
      {
        title: { en: "Hydraulic calculation", th: "คำนวณไฮดรอลิก" },
        description: {
          en: "Size pipes, pumps and water supplies with documented calculations.",
          th: "คำนวณขนาดท่อ เครื่องสูบน้ำ และแหล่งน้ำ พร้อมเอกสารการคำนวณครบถ้วน",
        },
      },
      {
        title: { en: "Engineering drawings", th: "จัดทำแบบวิศวกรรม" },
        description: {
          en: "Full drawings for permits and construction, signed by licensed engineers.",
          th: "แบบฉบับสมบูรณ์สำหรับขออนุญาตและก่อสร้าง ลงนามโดยวิศวกรใบอนุญาต",
        },
      },
      {
        title: { en: "Design handover", th: "ส่งมอบแบบ" },
        description: {
          en: "Present the design package and support the approval process to the end.",
          th: "นำเสนอชุดแบบพร้อมช่วยประสานจนได้รับอนุมัติ",
        },
      },
    ],
  },
  {
    slug: "install",
    title: { en: "Project Install Work", th: "งานติดตั้งระบบ" },
    summary: {
      en: "Certified equipment installed by our own technicians, tested and commissioned before handover.",
      th: "ติดตั้งอุปกรณ์ที่ได้รับการรับรองโดยทีมช่างของเราเอง ทดสอบและส่งมอบอย่างเป็นระบบ",
    },
    steps: [
      {
        title: { en: "Installation planning", th: "วางแผนงานติดตั้ง" },
        description: {
          en: "Schedule work around your operations to minimise disruption.",
          th: "จัดตารางงานให้กระทบการทำงานของคุณน้อยที่สุด",
        },
      },
      {
        title: { en: "Equipment procurement", th: "จัดหาอุปกรณ์" },
        description: {
          en: "Source certified equipment from partner brands with full documentation.",
          th: "จัดหาอุปกรณ์รับรองมาตรฐานจากแบรนด์พันธมิตร พร้อมเอกสารครบ",
        },
      },
      {
        title: { en: "Installation", th: "ติดตั้งหน้างาน" },
        description: {
          en: "Installed by Pico technicians under engineer supervision.",
          th: "ติดตั้งโดยทีมช่างพิโคภายใต้การควบคุมของวิศวกร",
        },
      },
      {
        title: { en: "Testing & commissioning", th: "ทดสอบและส่งมอบระบบ" },
        description: {
          en: "Full functional testing with documented results.",
          th: "ทดสอบการทำงานเต็มรูปแบบพร้อมบันทึกผล",
        },
      },
      {
        title: { en: "Handover & training", th: "ส่งมอบและอบรม" },
        description: {
          en: "As-built documents and hands-on training for your team.",
          th: "ส่งมอบเอกสาร As-built และอบรมทีมงานของคุณ",
        },
      },
    ],
  },
  {
    slug: "pm",
    title: { en: "Preventive Maintenance (PM)", th: "งานบำรุงรักษาเชิงป้องกัน (PM)" },
    summary: {
      en: "Scheduled inspection, testing and annual certification that keeps systems ready and buildings legally compliant.",
      th: "ตรวจสอบ ทดสอบ และรับรองประจำปีตามกำหนด เพื่อให้ระบบพร้อมใช้และอาคารถูกต้องตามกฎหมายเสมอ",
    },
    steps: [
      {
        title: { en: "Maintenance schedule", th: "วางแผนตารางบำรุงรักษา" },
        description: {
          en: "A PM calendar matched to your systems and legal deadlines.",
          th: "ตารางบำรุงรักษาที่สอดคล้องกับระบบของคุณและกำหนดตามกฎหมาย",
        },
      },
      {
        title: { en: "Inspection & testing", th: "ตรวจสอบและทดสอบ" },
        description: {
          en: "Function-test alarm, sprinkler, pump and hydrant systems on site.",
          th: "ทดสอบการทำงานของระบบแจ้งเหตุ สปริงเกลอร์ เครื่องสูบน้ำ และหัวรับน้ำดับเพลิง",
        },
      },
      {
        title: { en: "Repair & parts replacement", th: "ซ่อมแซมและเปลี่ยนอะไหล่" },
        description: {
          en: "Fix findings with genuine parts before they become failures.",
          th: "แก้ไขจุดบกพร่องด้วยอะไหล่แท้ก่อนกลายเป็นความเสียหาย",
        },
      },
      {
        title: { en: "Report & certification", th: "รายงานผลและออกใบรับรอง" },
        description: {
          en: "Annual inspection reports and certificates for authorities and insurers.",
          th: "รายงานตรวจสอบประจำปีและใบรับรองสำหรับหน่วยงานราชการและบริษัทประกัน",
        },
      },
      {
        title: { en: "24/7 emergency support", th: "บริการฉุกเฉิน 24 ชม." },
        description: {
          en: "Contract customers get round-the-clock emergency response.",
          th: "ลูกค้าสัญญาบำรุงรักษาได้รับบริการฉุกเฉินตลอด 24 ชั่วโมง",
        },
      },
    ],
  },
  {
    slug: "other",
    title: { en: "Other Services", th: "บริการอื่น ๆ" },
    summary: {
      en: "Consulting, audits and special works — scoped and delivered with the same engineering discipline.",
      th: "งานที่ปรึกษา ตรวจประเมิน และงานพิเศษอื่น ๆ ด้วยความเข้มงวดทางวิศวกรรมเดียวกัน",
    },
    steps: [
      {
        title: { en: "Consultation", th: "ปรึกษาปัญหา" },
        description: {
          en: "Tell us the problem — an engineer reviews it, not a salesperson.",
          th: "เล่าปัญหาให้เราฟัง วิศวกรเป็นผู้พิจารณา ไม่ใช่ฝ่ายขาย",
        },
      },
      {
        title: { en: "Scope & proposal", th: "กำหนดขอบเขตและเสนอราคา" },
        description: {
          en: "A written scope with clear deliverables and pricing.",
          th: "ขอบเขตงานเป็นลายลักษณ์อักษร พร้อมผลงานส่งมอบและราคาชัดเจน",
        },
      },
      {
        title: { en: "Execution", th: "ดำเนินงาน" },
        description: {
          en: "Delivered by the same engineers and technicians as our core work.",
          th: "ดำเนินงานโดยทีมวิศวกรและช่างชุดเดียวกับงานหลักของเรา",
        },
      },
      {
        title: { en: "Handover", th: "ส่งมอบงาน" },
        description: {
          en: "Documentation and follow-up support included.",
          th: "พร้อมเอกสารประกอบและการดูแลหลังส่งมอบ",
        },
      },
    ],
  },
]
