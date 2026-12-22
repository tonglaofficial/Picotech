"use client"

import Image from "next/image"
import { Bi } from "@/components/language"
import { Reveal } from "@/components/reveal"

const timeline = [
  {
    year: "2000",
    en: "Founded in Bangkok",
    th: "ก่อตั้งในกรุงเทพฯ",
    descEn: "Company established, focusing on fire alarm installation for commercial buildings.",
    descTh: "ก่อตั้งบริษัท มุ่งเน้นงานติดตั้งระบบแจ้งเหตุเพลิงไหม้สำหรับอาคารพาณิชย์",
  },
  {
    year: "2005",
    en: "Full suppression capability",
    th: "ขยายสู่ระบบดับเพลิงครบวงจร",
    descEn: "Expanded into sprinkler systems, fire pumps and clean agent suppression.",
    descTh: "ขยายบริการสู่ระบบสปริงเกลอร์ เครื่องสูบน้ำดับเพลิง และระบบสารสะอาด",
  },
  {
    year: "2012",
    en: "In-house design department",
    th: "จัดตั้งฝ่ายออกแบบภายใน",
    descEn: "Licensed engineers and hydraulic calculation capability brought fully in-house.",
    descTh: "มีวิศวกรใบอนุญาตและทีมคำนวณไฮดรอลิกประจำบริษัทอย่างเต็มรูปแบบ",
  },
  {
    year: "2018",
    en: "Critical facilities practice",
    th: "เชี่ยวชาญสถานที่สำคัญยิ่งยวด",
    descEn: "Specialised team for data centers, hospitals and mission-critical sites.",
    descTh: "ทีมเฉพาะทางสำหรับศูนย์ข้อมูล โรงพยาบาล และสถานที่ที่หยุดไม่ได้",
  },
  {
    year: "2025",
    en: "500+ projects delivered",
    th: "ส่งมอบมากกว่า 500 โครงการ",
    descEn: "Serving clients nationwide with 120+ buildings under maintenance contracts.",
    descTh: "ให้บริการทั่วประเทศ พร้อมอาคารกว่า 120 แห่งภายใต้สัญญาบำรุงรักษา",
  },
]

const values = [
  {
    tagEn: "SAFETY FIRST",
    tagTh: "ความปลอดภัยต้องมาก่อน",
    en: "No shortcuts, ever",
    th: "ไม่มีทางลัด ไม่ว่ากรณีใด",
    descEn:
      "If a design or installation doesn't meet code, it doesn't leave our hands. Lives depend on the systems we build.",
    descTh:
      "หากงานออกแบบหรือติดตั้งไม่ผ่านมาตรฐาน งานนั้นจะไม่ถูกส่งมอบ เพราะชีวิตผู้คนขึ้นอยู่กับระบบที่เราสร้าง",
  },
  {
    tagEn: "HONESTY",
    tagTh: "ความซื่อตรง",
    en: "We tell you what you need",
    th: "เราบอกสิ่งที่คุณจำเป็นต้องมี",
    descEn:
      "Not more, not less. Our engineers recommend what the hazard requires — and will tell you when you don't need to spend.",
    descTh:
      "ไม่มากเกิน ไม่น้อยเกิน วิศวกรของเราแนะนำตามความเสี่ยงจริง และจะบอกตรง ๆ เมื่อคุณไม่จำเป็นต้องจ่ายเพิ่ม",
  },
  {
    tagEn: "LONG-TERM CARE",
    tagTh: "ดูแลระยะยาว",
    en: "Partners, not vendors",
    th: "พันธมิตร ไม่ใช่แค่ผู้ขาย",
    descEn:
      "Many clients have been with us for over 15 years. We design systems we're proud to maintain for decades.",
    descTh:
      "ลูกค้าจำนวนมากอยู่กับเรามานานกว่า 15 ปี เราออกแบบระบบที่เราภูมิใจจะดูแลต่อไปอีกหลายสิบปี",
  },
]

export function About() {
  return (
    <section id="about" className="bg-white py-24">
      <div className="mx-auto max-w-6xl px-6">
        <div className="grid items-start gap-14 md:grid-cols-2">
          <Reveal>
            <span className="mb-3 inline-flex items-center gap-2 font-heading text-xs font-semibold uppercase tracking-[0.14em] text-brand-blue">
              <span className="h-0.5 w-7 bg-brand-green" />
              <Bi en="About us" th="เกี่ยวกับเรา" />
            </span>
            <h1 className="text-3xl font-semibold text-navy-900 md:text-4xl">
              <Bi en="Engineering trust since 2000" th="วิศวกรรมที่ไว้วางใจได้ ตั้งแต่ปี 2543" />
            </h1>
            <p className="mt-5 text-slate-600">
              <Bi
                en="Founded in Bangkok in 2000, Pico Technology World began as a small team of engineers who believed that fire protection in Thailand deserved the same engineering rigour applied to any other critical building system."
                th="ก่อตั้งขึ้นในกรุงเทพฯ เมื่อปี 2543 พิโคเทคโนโลยีเวิลด์เริ่มต้นจากทีมวิศวกรกลุ่มเล็ก ๆ ที่เชื่อว่างานป้องกันอัคคีภัยในประเทศไทยสมควรได้รับความเข้มงวดทางวิศวกรรมเทียบเท่าระบบสำคัญอื่น ๆ ของอาคาร"
              />
            </p>
            <p className="mt-4 text-slate-600">
              <Bi
                en="Twenty-five years later, that principle hasn't changed. Our name — and the globe in our logo — reflects our founding ambition: bringing world-class fire safety technology and standards to Thailand."
                th="ยี่สิบห้าปีผ่านไป หลักการนั้นไม่เคยเปลี่ยน ชื่อบริษัทและลูกโลกในโลโก้ของเรา สะท้อนความมุ่งมั่นตั้งแต่ก่อตั้ง: นำเทคโนโลยีและมาตรฐานความปลอดภัยอัคคีภัยระดับโลกมาสู่ประเทศไทย"
              />
            </p>
            <div className="mt-8 flex items-center gap-4 rounded-2xl border border-slate-200 bg-cream p-5">
              <Image src="/logo.png" alt="Pico Technology World logo" width={64} height={64} />
              <div>
                <div className="font-heading font-semibold text-navy-900">
                  <Bi
                    en="Pico Technology World Co., Ltd."
                    th="บริษัท พิโคเทคโนโลยีเวิลด์ จำกัด"
                  />
                </div>
                <div className="text-sm text-slate-500">
                  <Bi
                    en="Fire Protection Engineering · Bangkok"
                    th="วิศวกรรมระบบป้องกันอัคคีภัย · กรุงเทพฯ"
                  />
                </div>
              </div>
            </div>
          </Reveal>

          <Reveal delay={120}>
            <ol className="relative space-y-8 border-l-2 border-slate-200 pl-8">
              {timeline.map((tl) => (
                <li key={tl.year} className="relative">
                  <span className="absolute -left-[41px] top-1.5 h-4 w-4 rounded-full border-[3px] border-white bg-brand-blue shadow-[0_0_0_2px_var(--color-brand-blue)]" />
                  <div className="font-heading font-bold text-brand-green-deep">{tl.year}</div>
                  <h3 className="mt-0.5 font-heading text-lg font-semibold text-navy-900">
                    <Bi en={tl.en} th={tl.th} />
                  </h3>
                  <p className="mt-1 text-sm text-slate-600">
                    <Bi en={tl.descEn} th={tl.descTh} />
                  </p>
                </li>
              ))}
            </ol>
          </Reveal>
        </div>

        {/* Values */}
        <div className="mt-20 grid gap-6 md:grid-cols-3">
          {values.map((v, i) => (
            <Reveal key={v.en} delay={i * 80}>
              <div className="h-full rounded-2xl bg-gradient-to-br from-navy-900 to-navy-800 p-7 text-white transition-all duration-300 hover:-translate-y-1">
                <div className="font-heading text-[11px] font-bold tracking-[0.18em] text-brand-sky">
                  <Bi en={v.tagEn} th={v.tagTh} />
                </div>
                <h3 className="mt-2 text-lg font-semibold">
                  <Bi en={v.en} th={v.th} />
                </h3>
                <p className="mt-2 text-sm text-slate-300">
                  <Bi en={v.descEn} th={v.descTh} />
                </p>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}
