"use client"

import { Bi, L } from "@/components/language"
import { Reveal } from "@/components/reveal"
import { getCompanyProfile } from "@/lib/content"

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
"Our work continues after handover, such as the 5-year CCTV installation and maintenance contract covering 8 depots for PTT Digital Solutions.",
    descTh:
      "งานของเราไม่จบที่วันส่งมอบ เช่น สัญญา 5 ปีติดตั้งและบำรุงรักษาระบบ CCTV 8 คลัง ให้ PTT Digital Solutions",
  },
]

export function About() {
  const { companyFacts, isoCertificates, milestones, mission } = getCompanyProfile()
  return (
    <section id="about" className="bg-white py-24">
      <div className="mx-auto max-w-6xl px-6">
        <div className="grid items-start gap-14 md:grid-cols-2">
          <Reveal>
            <span className="mb-3 inline-flex items-center gap-2 font-heading text-xs font-semibold uppercase tracking-[0.14em] text-brand-blue">
              <span className="h-0.5 w-7 bg-brand-green" />
              <Bi en="About us" th="เกี่ยวกับเรา" />
            </span>
            <p className="mt-2 text-slate-600">
              <Bi
                en="Founded in Bangkok in 2000, Pico Technology World began as a small team of engineers who believed that fire protection in Thailand deserved the same engineering rigour applied to any other critical building system."
                th="ก่อตั้งขึ้นในกรุงเทพฯ เมื่อปี 2543 พิโคเทคโนโลยีเวิลด์เริ่มต้นจากทีมวิศวกรกลุ่มเล็ก ๆ ที่เชื่อว่างานป้องกันอัคคีภัยในประเทศไทยสมควรได้รับความเข้มงวดทางวิศวกรรมเทียบเท่าระบบสำคัญอื่น ๆ ของอาคาร"
              />
            </p>
            <p className="mt-4 text-slate-600">
              <Bi
                en="More than 25 years later, that principle hasn't changed. Our name — and the globe in our logo — reflects our founding ambition: bringing world-class fire safety technology and standards to Thailand."
                th="กว่า 25 ปีผ่านไป หลักการนั้นไม่เคยเปลี่ยน ชื่อบริษัทและลูกโลกในโลโก้ของเรา สะท้อนความมุ่งมั่นตั้งแต่ก่อตั้ง: นำเทคโนโลยีและมาตรฐานความปลอดภัยอัคคีภัยระดับโลกมาสู่ประเทศไทย"
              />
            </p>
            <blockquote className="mt-8 border-l-4 border-brand-green-deep pl-5 font-heading text-lg font-semibold text-navy-900">
              <L text={mission} />
            </blockquote>
            <dl className="mt-8 divide-y divide-slate-200 border-y border-slate-200 text-sm">
              {companyFacts.map((f) => (
                <div key={f.label.en} className="flex flex-wrap justify-between gap-x-6 gap-y-1 py-3">
                  <dt className="text-slate-500">
                    <L text={f.label} />
                  </dt>
                  <dd className="font-semibold text-navy-900">
                    <L text={f.value} />
                  </dd>
                </div>
              ))}
            </dl>
          </Reveal>

          <Reveal delay={120}>
            <ol className="relative space-y-8 border-l-2 border-slate-200 pl-8">
              {milestones.map((m) => (
                <li key={m.year.en} className="relative">
                  <span className="absolute -left-[41px] top-1.5 h-4 w-4 rounded-full border-[3px] border-white bg-brand-blue shadow-[0_0_0_2px_var(--color-brand-blue)]" />
                  <div className="font-heading font-bold text-brand-green-deep">
                    <L text={m.year} />
                  </div>
                  <h3 className="mt-0.5 font-heading text-lg font-semibold text-navy-900">
                    <L text={m.title} />
                  </h3>
                  <p className="mt-1 text-sm text-slate-600">
                    <L text={m.body} />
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

        {/* Certificates */}
        <Reveal className="mt-20">
          <h2 className="text-center text-3xl font-semibold text-navy-900">
            <Bi en="Quality and environmental management" th="คุณภาพและสิ่งแวดล้อม" />
          </h2>
          <p className="mt-3 text-center text-slate-600">
            <Bi en="Certified by GSCS International Ltd." th="ได้รับการรับรองจาก GSCS International Ltd." />
          </p>
          <div className="mt-10 grid gap-6 md:grid-cols-2">
            {isoCertificates.map((c) => (
              <div key={c.standard} className="rounded-2xl border border-slate-200 bg-cream p-7">
                <h3 className="font-heading text-2xl font-bold text-navy-900">{c.standard}</h3>
                <p className="mt-1 text-slate-600">
                  <L text={c.title} />
                </p>
                <p className="mt-4 text-sm text-slate-600">
                  <Bi en="Certificate no. " th="เลขทะเบียน " />
                  {c.number}
                </p>
                <p className="mt-1 text-sm text-slate-600">
                  <Bi en="Valid " th="มีผล " />
                  <L text={c.validity} />
                </p>
              </div>
            ))}
          </div>
        </Reveal>
      </div>
    </section>
  )
}
