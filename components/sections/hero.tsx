"use client"

import { Bi, L, useLang } from "@/components/language"
import { Counter, Reveal } from "@/components/reveal"
import { getStats } from "@/lib/content"
import { ArrowRight } from "lucide-react"

export function Hero() {
  const { t } = useLang()
  return (
    <section
      id="home"
      className="relative flex min-h-[88vh] flex-col items-center justify-center overflow-hidden bg-gradient-to-br from-navy-950 via-navy-900 to-navy-800 px-6 py-24 text-center"
    >
      {/* blueprint grid */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 opacity-40 [background-image:linear-gradient(rgba(255,255,255,.05)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,.05)_1px,transparent_1px)] [background-size:56px_56px] [mask-image:radial-gradient(800px_500px_at_50%_40%,#000_30%,transparent_75%)]"
      />
      <div className="relative">
        <p className="mb-5 inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/5 px-4 py-1.5 text-sm font-semibold text-brand-sky">
          <span className="h-2 w-2 animate-pulse rounded-full bg-brand-green" />
          <Bi
            en="Trusted fire protection partner since 2000"
            th="พันธมิตรด้านการป้องกันอัคคีภัยที่ไว้วางใจได้ ตั้งแต่ปี 2543"
          />
        </p>
        <h1 className="mx-auto max-w-4xl text-4xl font-bold leading-tight text-white md:text-6xl">
          <Bi en="Engineering that protects " th="วิศวกรรมที่ปกป้อง " />
          <span className="text-brand-sky">
            <Bi
              en="lives, assets and business continuity"
              th="ชีวิต ทรัพย์สิน และความต่อเนื่องของธุรกิจ"
            />
          </span>
        </h1>
        <p className="mx-auto mt-6 max-w-2xl text-lg text-slate-300">
          <Bi
            en="Pico Technology World designs, installs and maintains complete fire alarm and fire suppression systems for factories, high-rise buildings and critical facilities across Thailand — engineered to NFPA standards and Thai fire safety law."
            th="พิโคเทคโนโลยีเวิลด์ ออกแบบ ติดตั้ง และบำรุงรักษาระบบแจ้งเหตุเพลิงไหม้และระบบดับเพลิงครบวงจร สำหรับโรงงาน อาคารสูง และสถานที่สำคัญทั่วประเทศไทย ตามมาตรฐาน NFPA และกฎหมายความปลอดภัยอัคคีภัยของไทย"
          />
        </p>
        <div className="mt-8 flex flex-wrap items-center justify-center gap-4">
          <a
            href="#contact"
            className="inline-flex min-h-12 cursor-pointer items-center gap-2 rounded-md bg-brand-blue px-7 py-3 font-heading font-semibold text-white shadow-lg transition-all hover:bg-brand-blue-dark active:scale-95"
          >
            <Bi en="Request a Free Site Survey" th="ขอสำรวจหน้างานฟรี" />
            <ArrowRight size={18} strokeWidth={2} />
          </a>
          <a
            href="#services"
            className="inline-flex min-h-12 cursor-pointer items-center rounded-md border border-white/40 px-7 py-3 font-heading font-semibold text-white transition-all hover:border-white hover:bg-white/10 active:scale-95"
          >
            <Bi en="Explore Our Services" th="ดูบริการของเรา" />
          </a>
        </div>
        <p className="mt-10 text-sm text-slate-400">
          {t(
            "Navigate anywhere with the fluid menu in the top-right corner",
            "ไปยังส่วนต่าง ๆ ได้ด้วยเมนูวงกลมมุมขวาบน"
          )}
        </p>
      </div>
    </section>
  )
}

export function Stats() {
  const stats = getStats()
  return (
    <section aria-label="Company statistics" className="border-b border-slate-200 bg-white">
      <div className="mx-auto grid max-w-6xl grid-cols-2 gap-6 px-6 py-10 md:grid-cols-4">
        {stats.map((s, i) => (
          <Reveal key={s.label.en} delay={i * 80} className="text-center">
            <div className="font-heading text-4xl font-bold tabular-nums text-navy-800">
              <Counter to={s.to} />
              <span className="text-brand-green-deep">{s.suffix}</span>
            </div>
            <div className="mt-1 text-sm text-slate-500">
              <L text={s.label} />
            </div>
          </Reveal>
        ))}
      </div>
    </section>
  )
}
