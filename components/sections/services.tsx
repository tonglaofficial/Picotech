"use client"

import { Bi } from "@/components/language"
import { Reveal } from "@/components/reveal"
import { Bell, Droplets, Wrench, BookOpen, Check } from "lucide-react"

const services = [
  {
    icon: Bell,
    en: "Fire Alarm & Detection Systems",
    th: "ระบบแจ้งเหตุเพลิงไหม้และตรวจจับ",
    descEn:
      "Addressable and conventional fire alarm systems, smoke and heat detection, voice evacuation and graphic monitoring — designed for early warning and code compliance.",
    descTh:
      "ระบบแจ้งเหตุเพลิงไหม้แบบ Addressable และ Conventional ระบบตรวจจับควันและความร้อน ระบบประกาศอพยพ และระบบแสดงผลกราฟิก ออกแบบเพื่อการเตือนภัยล่วงหน้าและความถูกต้องตามกฎหมาย",
  },
  {
    icon: Droplets,
    en: "Fire Suppression Systems",
    th: "ระบบดับเพลิงอัตโนมัติ",
    descEn:
      "Automatic sprinklers, fire pumps, FM-200 / clean agent systems, foam and water mist — matched to the hazard, from server rooms to production floors.",
    descTh:
      "ระบบหัวกระจายน้ำดับเพลิงอัตโนมัติ เครื่องสูบน้ำดับเพลิง ระบบสารสะอาด FM-200 ระบบโฟม และละอองน้ำ เลือกให้เหมาะกับความเสี่ยง ตั้งแต่ห้องเซิร์ฟเวอร์จนถึงพื้นที่การผลิต",
  },
  {
    icon: Wrench,
    en: "Inspection & Maintenance",
    th: "ตรวจสอบและบำรุงรักษา",
    descEn:
      "Annual fire system inspection and certification, preventive maintenance contracts, testing and repair — keeping your systems ready and your building legally compliant.",
    descTh:
      "ตรวจสอบและรับรองระบบป้องกันอัคคีภัยประจำปี สัญญาบำรุงรักษาเชิงป้องกัน การทดสอบและซ่อมแซม เพื่อให้ระบบพร้อมใช้งานและอาคารถูกต้องตามกฎหมายเสมอ",
  },
  {
    icon: BookOpen,
    en: "Consulting & System Design",
    th: "ที่ปรึกษาและออกแบบระบบ",
    descEn:
      "Fire safety audits, code compliance reviews against Thai Ministerial Regulations and NFPA, hydraulic calculations and full engineering drawings for permits and construction.",
    descTh:
      "ตรวจประเมินความปลอดภัยอัคคีภัย ตรวจสอบความสอดคล้องตามกฎกระทรวงและมาตรฐาน NFPA การคำนวณไฮดรอลิก และแบบวิศวกรรมฉบับสมบูรณ์สำหรับขออนุญาตและก่อสร้าง",
  },
]

const whyUs = [
  {
    en: "Licensed professional engineers sign off on every design — full compliance with Thai Building Control Act and Ministerial Regulations.",
    th: "วิศวกรวิชาชีพที่มีใบอนุญาตรับรองทุกงานออกแบบ สอดคล้องตาม พ.ร.บ.ควบคุมอาคารและกฎกระทรวงอย่างครบถ้วน",
  },
  {
    en: "NFPA-based engineering — hydraulic calculations, hazard classification and documentation to international standards.",
    th: "วิศวกรรมตามมาตรฐาน NFPA — การคำนวณไฮดรอลิก การจำแนกประเภทความเสี่ยง และเอกสารตามมาตรฐานสากล",
  },
  {
    en: "Single point of responsibility — design, supply, installation, commissioning and maintenance from one team.",
    th: "รับผิดชอบครบวงจรจากทีมเดียว — ออกแบบ จัดหา ติดตั้ง ทดสอบส่งมอบ และบำรุงรักษา",
  },
  {
    en: "24/7 emergency response for maintenance customers — because fire protection can't wait for business hours.",
    th: "บริการฉุกเฉิน 24 ชั่วโมงสำหรับลูกค้าสัญญาบำรุงรักษา เพราะระบบป้องกันอัคคีภัยรอเวลาทำการไม่ได้",
  },
]

const steps = [
  {
    en: "Site Survey & Risk Assessment",
    th: "สำรวจหน้างานและประเมินความเสี่ยง",
    descEn: "We inspect your facility, classify hazards and identify compliance gaps.",
    descTh: "ตรวจสอบสถานที่ จำแนกความเสี่ยง และหาจุดที่ยังไม่สอดคล้องตามกฎหมาย",
  },
  {
    en: "Engineering Design",
    th: "ออกแบบทางวิศวกรรม",
    descEn: "NFPA-based system design and drawings signed by licensed engineers.",
    descTh: "ออกแบบตาม NFPA พร้อมแบบที่วิศวกรใบอนุญาตลงนามรับรอง",
  },
  {
    en: "Supply & Installation",
    th: "จัดหาและติดตั้ง",
    descEn: "Certified equipment installed by our own technicians with minimal disruption.",
    descTh: "ติดตั้งอุปกรณ์ที่ได้รับการรับรองโดยทีมช่างของเรา รบกวนงานให้น้อยที่สุด",
  },
  {
    en: "Testing & Commissioning",
    th: "ทดสอบและส่งมอบระบบ",
    descEn: "Full functional testing, documentation and handover training for your team.",
    descTh: "ทดสอบการทำงานเต็มรูปแบบ ส่งมอบเอกสาร และอบรมทีมงานของคุณ",
  },
  {
    en: "Maintenance & Certification",
    th: "บำรุงรักษาและรับรองประจำปี",
    descEn: "Scheduled inspection, annual certification and 24/7 emergency support.",
    descTh: "ตรวจสอบตามกำหนด รับรองประจำปี และบริการฉุกเฉินตลอด 24 ชั่วโมง",
  },
]

function Eyebrow({ en, th }: { en: string; th: string }) {
  return (
    <span className="mb-3 inline-flex items-center gap-2 font-heading text-xs font-semibold uppercase tracking-[0.14em] text-brand-blue">
      <span className="h-0.5 w-7 bg-brand-green" />
      <Bi en={en} th={th} />
    </span>
  )
}

export function Services() {
  return (
    <section id="services" className="py-24">
      <div className="mx-auto max-w-6xl px-6">
        <Reveal className="text-center">
          <Eyebrow en="What we do" th="บริการของเรา" />
          <h2 className="text-3xl font-semibold text-navy-900 md:text-4xl">
            <Bi
              en="Complete fire protection, from design to lifetime care"
              th="ระบบป้องกันอัคคีภัยครบวงจร ตั้งแต่ออกแบบจนถึงดูแลตลอดอายุการใช้งาน"
            />
          </h2>
        </Reveal>
        <div className="mt-12 grid gap-6 md:grid-cols-2">
          {services.map((s, i) => (
            <Reveal key={s.en} delay={i * 70}>
              <div className="group h-full rounded-2xl border border-slate-200 bg-white p-8 shadow-sm transition-all duration-300 hover:-translate-y-1.5 hover:shadow-xl">
                <div className="mb-4 grid h-14 w-14 place-items-center rounded-xl bg-gradient-to-br from-[#E9F0FF] to-[#E9F9EF] text-brand-blue">
                  <s.icon size={28} strokeWidth={1.8} />
                </div>
                <h3 className="text-xl font-semibold text-navy-900">
                  <Bi en={s.en} th={s.th} />
                </h3>
                <p className="mt-2 text-slate-600">
                  <Bi en={s.descEn} th={s.descTh} />
                </p>
              </div>
            </Reveal>
          ))}
        </div>
      </div>

      {/* Why us */}
      <div className="mx-auto mt-24 max-w-6xl px-6">
        <div className="grid items-center gap-12 md:grid-cols-2">
          <Reveal>
            <Eyebrow en="Why Pico Technology World" th="ทำไมต้องพิโคเทคโนโลยีเวิลด์" />
            <h2 className="text-3xl font-semibold text-navy-900">
              <Bi
                en="Fire safety is not a product. It's an engineering responsibility."
                th="ความปลอดภัยจากอัคคีภัยไม่ใช่แค่สินค้า แต่คือความรับผิดชอบทางวิศวกรรม"
              />
            </h2>
            <p className="mt-4 text-lg text-slate-600">
              <Bi
                en="A fire system that fails when needed is worse than no system at all — it creates false confidence. Every project we deliver is engineered, documented and tested, not just installed."
                th="ระบบดับเพลิงที่ล้มเหลวในยามจำเป็น อันตรายยิ่งกว่าไม่มีระบบ เพราะสร้างความมั่นใจที่ผิด ทุกโครงการของเราจึงผ่านการออกแบบทางวิศวกรรม จัดทำเอกสาร และทดสอบจริง"
              />
            </p>
          </Reveal>
          <Reveal delay={120}>
            <ul className="space-y-4">
              {whyUs.map((w) => (
                <li key={w.en} className="flex items-start gap-3">
                  <Check size={20} strokeWidth={2.5} className="mt-1 shrink-0 text-brand-green" />
                  <span className="text-slate-600">
                    <Bi en={w.en} th={w.th} />
                  </span>
                </li>
              ))}
            </ul>
          </Reveal>
        </div>
      </div>

      {/* Process */}
      <div className="mt-24 bg-gradient-to-br from-navy-900 to-navy-800 py-20">
        <div className="mx-auto max-w-6xl px-6">
          <Reveal className="text-center">
            <span className="mb-3 inline-flex items-center gap-2 font-heading text-xs font-semibold uppercase tracking-[0.14em] text-brand-sky">
              <span className="h-0.5 w-7 bg-brand-green" />
              <Bi en="How we work" th="ขั้นตอนการทำงาน" />
            </span>
            <h2 className="text-3xl font-semibold text-white">
              <Bi
                en="A disciplined process, from first survey to final certificate"
                th="กระบวนการที่เป็นระบบ ตั้งแต่สำรวจครั้งแรกจนถึงใบรับรองฉบับสุดท้าย"
              />
            </h2>
          </Reveal>
          <div className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-5">
            {steps.map((s, i) => (
              <Reveal key={s.en} delay={i * 70}>
                <div className="h-full rounded-xl border border-white/10 bg-white/5 p-6 transition-all duration-300 hover:-translate-y-1 hover:bg-white/10">
                  <div className="font-heading text-xs font-bold tracking-widest text-brand-sky">
                    {String(i + 1).padStart(2, "0")}
                  </div>
                  <h3 className="mt-2 font-heading text-base font-semibold text-white">
                    <Bi en={s.en} th={s.th} />
                  </h3>
                  <p className="mt-2 text-sm text-slate-400">
                    <Bi en={s.descEn} th={s.descTh} />
                  </p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
