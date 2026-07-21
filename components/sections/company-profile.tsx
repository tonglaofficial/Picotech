"use client"

import Link from "next/link"
import Image from "next/image"
import { Bi } from "@/components/language"
import { Reveal } from "@/components/reveal"
import { ArrowRight, MapPin } from "lucide-react"

/**
 * Home section: company profile as a magazine spread — the HQ photo bleeds
 * edge-to-edge on the left page, editorial copy sits on the white right page.
 */
export function CompanyProfile() {
  return (
    <section className="bg-white py-16 md:py-24">
      <div className="grid md:grid-cols-2">
        {/* left page — portrait 9:16 photo on every screen size, never stretched */}
        <div className="group relative mx-auto aspect-[9/16] w-full max-w-md overflow-hidden shadow-lg">
          <Image
            src="/office-building-2.png"
            alt="Pico Technology World head office, Bangkok"
            fill
            sizes="(min-width: 768px) 50vw, 100vw"
            className="object-cover transition-transform duration-700 group-hover:scale-105"
          />
          <div className="absolute bottom-5 left-5 flex items-center gap-2.5 rounded-full bg-white/95 py-2 pl-3 pr-4 shadow-lg backdrop-blur">
            <span className="grid h-8 w-8 place-items-center rounded-full bg-brand-green-deep/10 text-brand-green-deep">
              <MapPin size={16} strokeWidth={2} />
            </span>
            <span className="font-heading text-sm font-semibold text-navy-900">
              <Bi en="Head office · Bangkok" th="สำนักงานใหญ่ · กรุงเทพฯ" />
            </span>
          </div>
        </div>

        {/* right page — editorial copy, generous whitespace */}
        <div className="flex items-center px-6 py-20 md:px-16 lg:px-24 md:py-28">
          <Reveal>
            <span className="mb-4 inline-flex items-center gap-2 font-heading text-xs font-semibold uppercase tracking-[0.14em] text-navy-800">
              <span className="h-0.5 w-7 bg-brand-green-deep" />
              <Bi en="Company profile" th="ข้อมูลบริษัท" />
            </span>
            <h2 className="whitespace-nowrap text-[clamp(1.15rem,2vw,1.8rem)] font-semibold leading-snug text-navy-900">
              <Bi
                en="Pico Technology World Co., Ltd."
                th="บริษัท พิโคเทคโนโลยีเวิลด์ จำกัด"
              />
            </h2>
            <p className="mt-6 text-slate-600">
              <Bi
                en="A Bangkok-based fire protection engineering company. We design, install and maintain complete fire alarm and suppression systems for factories, high-rise buildings and critical facilities — one team responsible from the first survey to the final certificate."
                th="บริษัทวิศวกรรมป้องกันอัคคีภัยจากกรุงเทพฯ เราออกแบบ ติดตั้ง และดูแลระบบแจ้งเหตุเพลิงไหม้และระบบดับเพลิงครบวงจร สำหรับโรงงาน อาคารสูง และสถานที่สำคัญ — ทีมเดียวรับผิดชอบตั้งแต่สำรวจครั้งแรกจนถึงใบรับรองฉบับสุดท้าย"
              />
            </p>
            <Link
              href="/company"
              className="group mt-10 inline-flex min-h-12 items-center gap-2 rounded-md border-[1.5px] border-navy-800 px-7 py-3 font-heading font-semibold text-navy-900 transition-all hover:border-brand-green-deep hover:text-brand-green-deep active:scale-95"
            >
              <Bi en="Read the full profile" th="อ่านข้อมูลบริษัทฉบับเต็ม" />
              <ArrowRight size={18} className="transition-transform group-hover:translate-x-1" />
            </Link>
          </Reveal>
        </div>
      </div>
    </section>
  )
}
