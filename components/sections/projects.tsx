"use client"

import { Bi } from "@/components/language"
import { Reveal } from "@/components/reveal"
import {
  Factory,
  Building2,
  Server,
  Warehouse,
  Hospital,
  Hotel,
  ShieldCheck,
} from "lucide-react"

const projects = [
  {
    icon: Factory,
    sectorEn: "Manufacturing",
    sectorTh: "โรงงานอุตสาหกรรม",
    en: "Electronics Factory — Eastern Seaboard",
    th: "โรงงานอิเล็กทรอนิกส์ — อีสเทิร์นซีบอร์ด",
    descEn:
      "Complete sprinkler system with dedicated fire pump house and addressable alarm network covering 45,000 m² of production and warehouse space.",
    descTh:
      "ระบบสปริงเกลอร์ครบวงจร พร้อมอาคารเครื่องสูบน้ำดับเพลิงและเครือข่ายแจ้งเหตุแบบ Addressable ครอบคลุมพื้นที่ 45,000 ตร.ม.",
  },
  {
    icon: Building2,
    sectorEn: "High-rise",
    sectorTh: "อาคารสูง",
    en: "32-Storey Office Tower — Sukhumvit, Bangkok",
    th: "อาคารสำนักงาน 32 ชั้น — สุขุมวิท กรุงเทพฯ",
    descEn:
      "Retrofit of aging fire alarm system to a modern addressable network with voice evacuation, completed floor-by-floor without disrupting tenants.",
    descTh:
      "ปรับปรุงระบบแจ้งเหตุเพลิงไหม้เดิมเป็นระบบ Addressable ทันสมัยพร้อมระบบประกาศอพยพ ดำเนินงานทีละชั้นโดยไม่กระทบผู้เช่า",
  },
  {
    icon: Server,
    sectorEn: "Data Center",
    sectorTh: "ศูนย์ข้อมูล",
    en: "Banking Data Center — Bangkok",
    th: "ศูนย์ข้อมูลธนาคาร — กรุงเทพฯ",
    descEn:
      "FM-200 clean agent suppression with VESDA aspirating detection protecting mission-critical server halls — zero-downtime installation.",
    descTh:
      "ระบบดับเพลิงสารสะอาด FM-200 พร้อมระบบตรวจจับ VESDA ปกป้องห้องเซิร์ฟเวอร์สำคัญ ติดตั้งโดยไม่มีการหยุดระบบ",
  },
  {
    icon: Warehouse,
    sectorEn: "Logistics",
    sectorTh: "โลจิสติกส์",
    en: "Distribution Center — Bang Na–Trat",
    th: "ศูนย์กระจายสินค้า — บางนา–ตราด",
    descEn:
      "ESFR sprinkler protection for high-rack storage with fire pump upgrade and hydrant loop, designed to insurer (FM) requirements.",
    descTh:
      "ระบบสปริงเกลอร์ ESFR สำหรับชั้นวางสินค้าสูง พร้อมปรับปรุงเครื่องสูบน้ำและวงแหวนหัวรับน้ำดับเพลิง ตามข้อกำหนดผู้รับประกันภัย (FM)",
  },
  {
    icon: Hospital,
    sectorEn: "Healthcare",
    sectorTh: "สถานพยาบาล",
    en: "Private Hospital — Nonthaburi",
    th: "โรงพยาบาลเอกชน — นนทบุรี",
    descEn:
      "Hospital-wide fire alarm and sprinkler systems with phased evacuation zoning designed around patient-care areas that can never be interrupted.",
    descTh:
      "ระบบแจ้งเหตุและสปริงเกลอร์ทั่วทั้งโรงพยาบาล พร้อมการแบ่งโซนอพยพเป็นลำดับ คำนึงถึงพื้นที่ดูแลผู้ป่วยที่ห้ามหยุดชะงัก",
  },
  {
    icon: Hotel,
    sectorEn: "Hospitality",
    sectorTh: "โรงแรม",
    en: "Riverside Hotel — Bangkok",
    th: "โรงแรมริมแม่น้ำ — กรุงเทพฯ",
    descEn:
      "Annual inspection and preventive maintenance contract covering alarm, sprinkler, pump and hydrant systems for a 400-room property.",
    descTh:
      "สัญญาตรวจสอบและบำรุงรักษาประจำปี ครอบคลุมระบบแจ้งเหตุ สปริงเกลอร์ เครื่องสูบน้ำ สำหรับโรงแรม 400 ห้อง",
  },
]

const standards = [
  { en: "NFPA 13 / 20 / 72", th: "NFPA 13 / 20 / 72" },
  { en: "Thai Ministerial Regulations", th: "กฎกระทรวง (ควบคุมอาคาร)" },
  { en: "TIS Standards", th: "มาตรฐาน มอก." },
  { en: "UL / FM Approved Equipment", th: "อุปกรณ์รับรอง UL / FM" },
  { en: "EIT Guidelines", th: "มาตรฐาน วสท." },
]

export function Projects() {
  return (
    <section id="projects" className="py-24">
      <div className="mx-auto max-w-6xl px-6">
        <Reveal className="text-center">
          <span className="mb-3 inline-flex items-center gap-2 font-heading text-xs font-semibold uppercase tracking-[0.14em] text-brand-blue">
            <span className="h-0.5 w-7 bg-brand-green" />
            <Bi en="Selected projects" th="ผลงานที่ผ่านมา" />
          </span>
          <h2 className="text-3xl font-semibold text-navy-900 md:text-4xl">
            <Bi
              en="Over 500 projects delivered across Thailand"
              th="ส่งมอบมากกว่า 500 โครงการทั่วประเทศไทย"
            />
          </h2>
          <p className="mx-auto mt-3 max-w-2xl text-slate-600">
            <Bi
              en="A representative selection by sector — client names available on request."
              th="ตัวอย่างผลงานแยกตามกลุ่มอุตสาหกรรม — สอบถามรายชื่อลูกค้าอ้างอิงได้"
            />
          </p>
        </Reveal>
        <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {projects.map((p, i) => (
            <Reveal key={p.en} delay={i * 60}>
              <div className="group h-full overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm transition-all duration-300 hover:-translate-y-1.5 hover:shadow-xl">
                <div className="grid aspect-[16/9] place-items-center bg-gradient-to-br from-navy-800 to-navy-600 [background-size:28px_28px]">
                  <p.icon size={56} strokeWidth={1.3} className="text-white/85" />
                </div>
                <div className="p-6">
                  <span className="inline-block rounded-full bg-[#E9F0FF] px-3 py-1 font-heading text-[11px] font-semibold uppercase tracking-widest text-brand-blue">
                    <Bi en={p.sectorEn} th={p.sectorTh} />
                  </span>
                  <h3 className="mt-3 text-lg font-semibold text-navy-900">
                    <Bi en={p.en} th={p.th} />
                  </h3>
                  <p className="mt-2 text-sm text-slate-600">
                    <Bi en={p.descEn} th={p.descTh} />
                  </p>
                </div>
              </div>
            </Reveal>
          ))}
        </div>

        {/* Standards */}
        <Reveal className="mt-20 text-center">
          <h3 className="text-xl font-semibold text-navy-900">
            <Bi
              en="Engineered to recognised standards"
              th="ออกแบบตามมาตรฐานที่ได้รับการยอมรับ"
            />
          </h3>
          <div className="mt-6 flex flex-wrap justify-center gap-3">
            {standards.map((s) => (
              <span
                key={s.en}
                className="inline-flex items-center gap-2 rounded-full border border-slate-200 bg-white px-5 py-2.5 font-heading text-sm font-semibold text-navy-800 shadow-sm transition-all hover:-translate-y-0.5 hover:border-brand-blue"
              >
                <ShieldCheck size={16} className="text-brand-green-deep" />
                <Bi en={s.en} th={s.th} />
              </span>
            ))}
          </div>
        </Reveal>
      </div>
    </section>
  )
}
