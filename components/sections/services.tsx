"use client"

import { Bi } from "@/components/language"
import { Reveal } from "@/components/reveal"
import {
  Bell,
  Camera,
  Droplets,
  Presentation,
  Fingerprint,
  LayoutDashboard,
  Volume2,
  Wifi,
  ChevronDown,
} from "lucide-react"

const systems = [
  {
    icon: Bell,
    accent: "blue",
    en: "Fire Alarm System (FA)",
    th: "Fire Alarm System (FA)",
    descEn: "Fire alarm & detection",
    descTh: "ระบบแจ้งเหตุเพลิงไหม้",
    products: "Bosch · Notifier · Simplex · Ajax (Wireless)",
  },
  {
    icon: Camera,
    accent: "green",
    en: "CCTV",
    th: "CCTV",
    descEn: "Closed-circuit television",
    descTh: "โทรทัศน์วงจรปิด",
    products: "Bosch · Hikvision · Dahua",
  },
  {
    icon: Droplets,
    accent: "blue",
    en: "Fire Suppression System",
    th: "Fire Suppression System",
    descEn: "Automatic fire suppression",
    descTh: "ระบบดับเพลิงอัตโนมัติ",
    products: "FK-5-1-12 (Novec 1230)",
  },
  {
    icon: Presentation,
    accent: "green",
    en: "Conference System",
    th: "Conference System",
    descEn: "Meeting room systems",
    descTh: "ระบบชุดประชุม",
    products: "Bosch · TOA · ITC",
  },
  {
    icon: Fingerprint,
    accent: "blue",
    en: "Access Control System",
    th: "Access Control System",
    descEn: "Entry & exit access control",
    descTh: "ระบบควบคุมการผ่านเข้า-ออก",
    products: "Bosch · Honeywell · HID",
  },
  {
    icon: LayoutDashboard,
    accent: "green",
    en: "KVM Solution (OCC)",
    th: "KVM Solution (OCC)",
    descEn: "Computer & control equipment management for control rooms",
    descTh: "ระบบจัดการคอมพิวเตอร์และอุปกรณ์ควบคุม สำหรับห้องควบคุม",
    products: "ihse",
  },
  {
    icon: Volume2,
    accent: "blue",
    en: "Public Address System (PA)",
    th: "Public Address System (PA)",
    descEn: "Public address announcement system",
    descTh: "ระบบเสียงประกาศ",
    products: "Bosch · TOA · ITC",
  },
  {
    icon: Wifi,
    accent: "green",
    en: "IoT Solution",
    th: "IoT Solution",
    descEn: "Device & sensor management",
    descTh: "ระบบจัดการอุปกรณ์และเซ็นเซอร์",
    products: "",
  },
] as const

const fullService = [
  { en: "Supply", th: "จำหน่าย" },
  { en: "Design", th: "ออกแบบ" },
  { en: "Install", th: "ติดตั้ง" },
  { en: "Inspect", th: "ตรวจสอบ" },
  { en: "Upgrade", th: "ปรับปรุง" },
  { en: "Maintain", th: "ซ่อมบำรุง" },
]

const accentClasses = {
  blue: "bg-brand-sky/15 text-brand-sky",
  green: "bg-brand-green/20 text-brand-green",
} as const

/** Services page: the systems we cover, as a dark two-column grid, closing with a full-service pill row. */
export function WhatWeDo() {
  return (
    <section className="bg-gradient-to-b from-navy-950 via-navy-900 to-navy-800 pb-20 pt-14">
      <div className="mx-auto max-w-5xl px-6">
        <Reveal className="text-center">
          <h2 className="text-3xl font-semibold text-white md:text-4xl">
            <Bi en="What we do" th="สิ่งที่เราทำ" />
          </h2>
        </Reveal>

        <div className="mt-12 grid gap-4 sm:grid-cols-2">
          {systems.map((s, i) => (
            <Reveal key={s.en} delay={i * 60}>
              <div className="flex h-full items-center gap-4 rounded-2xl border border-white/10 bg-white/5 p-5 transition-all duration-300 hover:-translate-y-1 hover:bg-white/10">
                <span
                  className={`grid h-12 w-12 shrink-0 place-items-center rounded-full ${accentClasses[s.accent]}`}
                >
                  <s.icon size={22} strokeWidth={1.8} />
                </span>
                <div>
                  <h3 className="font-heading text-base font-semibold text-white">{s.en}</h3>
                  <p className="mt-0.5 text-sm text-slate-400">
                    <Bi en={s.descEn} th={s.descTh} />
                  </p>
                  {s.products && <p className="mt-1.5 text-sm text-slate-300">{s.products}</p>}
                </div>
              </div>
            </Reveal>
          ))}
        </div>

        <Reveal delay={520} className="mt-14 text-center">
          <span className="mb-4 inline-flex items-center gap-2 font-heading text-xs font-semibold uppercase tracking-[0.14em] text-brand-sky">
            <span className="h-0.5 w-7 bg-brand-sky" />
            <Bi en="Full-service" th="บริการครบวงจร" />
          </span>
          <div className="flex flex-wrap items-center justify-center gap-3">
            {fullService.map((f) => (
              <span
                key={f.en}
                className="inline-flex items-center rounded-full border border-white/20 bg-white/5 px-5 py-2 font-heading text-sm font-semibold text-white"
              >
                <Bi en={f.en} th={f.th} />
              </span>
            ))}
          </div>
          <div className="mt-10 flex justify-center">
            <span className="grid h-11 w-11 place-items-center rounded-full bg-white/10 text-white">
              <ChevronDown size={20} className="animate-bounce" />
            </span>
          </div>
        </Reveal>
      </div>
    </section>
  )
}
