"use client"

import Image from "next/image"
import Link from "next/link"
import { Bi } from "@/components/language"
import { PageHero } from "@/components/page-hero"
import { Reveal } from "@/components/reveal"
import { WhatWeDo } from "@/components/sections/services"
import { ArrowRight } from "lucide-react"

export function ServiceWorkflows() {
  return (
    <main>
      <PageHero
        image="/page-services.jpg"
        title={{ en: "Complete fire protection, from design to lifetime care", th: "ระบบป้องกันอัคคีภัยครบวงจร ตั้งแต่ออกแบบจนถึงดูแลตลอดอายุการใช้งาน" }}
        body={{
          en: "Design, supply, installation, inspection, upgrades and maintenance — one engineering team responsible for every system we deliver.",
          th: "ออกแบบ จัดหา ติดตั้ง ตรวจสอบ ปรับปรุง และบำรุงรักษา — ทีมวิศวกรรมทีมเดียวรับผิดชอบทุกระบบที่เราส่งมอบ",
        }}
        ctaLabel={{ en: "Contact us", th: "ติดต่อ" }}
        ctaHref="/contact"
      />

      <WhatWeDo />

      {/* Service examples (Company Profile 2026) */}
      <section className="mx-auto max-w-6xl px-6 pt-20">
        <Reveal className="grid items-center gap-10 md:grid-cols-[1.618fr_1fr]">
          <Image
            src="/service-cctv.jpg"
            alt=""
            width={1285}
            height={950}
            sizes="(min-width: 768px) 60vw, 100vw"
            className="aspect-[1.618] w-full rounded-2xl object-cover"
          />
          <div className="space-y-8">
            <div>
              <h2 className="text-2xl font-semibold text-navy-900">
                <Bi en="Installation and upgrades" th="ติดตั้งและปรับปรุง" />
              </h2>
              <p className="mt-2 text-slate-600">
                <Bi
                  en="For example, upgrading the fire alarm and fire suppression systems at the Saraburi oil depot of PTT Oil and Retail Business."
                  th="เช่น งานปรับปรุงระบบแจ้งเหตุเพลิงไหม้และระบบดับเพลิง คลังน้ำมันสระบุรี ของ ปตท. น้ำมันและการค้าปลีก"
                />
              </p>
            </div>
            <div>
              <h2 className="text-2xl font-semibold text-navy-900">
                <Bi en="Preventive maintenance" th="ซ่อมบำรุงเชิงป้องกัน" />
              </h2>
              <p className="mt-2 text-slate-600">
                <Bi
                  en="For example, maintaining CCTV at 15 NGV mother stations for PTT."
                  th="เช่น งานบำรุงรักษาระบบ CCTV ในสถานีก๊าซธรรมชาติหลัก NGV 15 สถานี ของ ปตท."
                />
              </p>
            </div>
          </div>
        </Reveal>
      </section>

      <div className="mx-auto mt-16 max-w-6xl px-6 pb-24">
        <Reveal className="rounded-2xl bg-gradient-to-br from-navy-900 to-navy-800 p-10 text-center">
          <h2 className="text-2xl font-semibold text-white">
            <Bi
              en="Not sure which service you need?"
              th="ยังไม่แน่ใจว่าต้องใช้บริการแบบไหน?"
            />
          </h2>
          <p className="mx-auto mt-2 max-w-xl text-slate-300">
            <Bi
              en="Tell us about your building — an engineer will recommend only what the hazard requires."
              th="เล่าเรื่องอาคารของคุณให้เราฟัง วิศวกรจะแนะนำเฉพาะสิ่งที่ความเสี่ยงของคุณต้องการจริง ๆ"
            />
          </p>
          <Link
            href="/contact"
            className="mt-6 inline-flex min-h-12 items-center gap-2 rounded-md bg-brand-green-deep px-7 py-3 font-heading font-semibold text-white shadow-lg transition-all hover:bg-brand-green-dark active:scale-95"
          >
            <Bi en="Contact us" th="ติดต่อเรา" />
            <ArrowRight size={18} strokeWidth={2} />
          </Link>
        </Reveal>
      </div>
    </main>
  )
}
