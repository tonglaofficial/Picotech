"use client"

import Image from "next/image"
import { Bi } from "@/components/language"
import { Reveal } from "@/components/reveal"
import { HardHat, PenTool, Headset } from "lucide-react"

// TODO(real-data): confirm the team structure.
const groups = [
  {
    icon: PenTool,
    en: "Engineering & Design",
    th: "ทีมวิศวกรรมและออกแบบ",
    bodyEn: "Licensed engineers who design, calculate and sign every system we deliver.",
    bodyTh: "วิศวกรใบอนุญาตผู้ออกแบบ คำนวณ และลงนามรับรองทุกระบบที่เราส่งมอบ",
  },
  {
    icon: HardHat,
    en: "Installation & Service",
    th: "ทีมติดตั้งและบริการ",
    bodyEn: "Factory-trained technicians who build and maintain systems on site.",
    bodyTh: "ช่างเทคนิคที่ผ่านการอบรมจากผู้ผลิต ติดตั้งและดูแลระบบหน้างาน",
  },
  {
    icon: Headset,
    en: "Support & Coordination",
    th: "ทีมประสานงานและซัพพอร์ต",
    bodyEn: "The people who keep projects on schedule and customers informed.",
    bodyTh: "ทีมที่ทำให้โครงการตรงเวลาและลูกค้าได้รับข้อมูลตลอดเส้นทาง",
  },
]

export function Team() {
  return (
    <section className="border-t border-slate-200 bg-white py-24">
      <div className="mx-auto max-w-6xl px-6">
        <Reveal className="text-center">
          <span className="mb-3 inline-flex items-center gap-2 font-heading text-xs font-semibold uppercase tracking-[0.14em] text-navy-800">
            <span className="h-0.5 w-7 bg-brand-green-deep" />
            <Bi en="Our team" th="ทีมของเรา" />
          </span>
          <h2 className="text-3xl font-semibold text-navy-900 md:text-4xl">
            <Bi en="One team, single point of responsibility" th="ทีมเดียว รับผิดชอบครบทุกขั้นตอน" />
          </h2>
        </Reveal>
        <Reveal>
          <figure className="mx-auto mt-12 max-w-4xl">
            <Image
              src="/team-panel-inspection.jpg"
              alt=""
              width={1600}
              height={989}
              sizes="(min-width: 896px) 896px, 100vw"
              className="w-full rounded-2xl"
            />
            <figcaption className="mt-3 text-center text-sm text-slate-500">
              <Bi en="Our technician inspecting a control panel" th="ช่างของเราตรวจตู้ควบคุมระบบ" />
            </figcaption>
          </figure>
        </Reveal>
        <div className="mt-12 grid gap-6 md:grid-cols-3">
          {groups.map((g, i) => (
            <Reveal key={g.en} delay={i * 80}>
              <div className="h-full rounded-2xl border border-slate-200 bg-cream p-7 text-center">
                <span className="mx-auto grid h-14 w-14 place-items-center rounded-xl bg-brand-green-deep/10 text-brand-green-deep">
                  <g.icon size={28} strokeWidth={1.8} />
                </span>
                <h3 className="mt-4 text-lg font-semibold text-navy-900">
                  <Bi en={g.en} th={g.th} />
                </h3>
                <p className="mt-2 text-sm text-slate-600">
                  <Bi en={g.bodyEn} th={g.bodyTh} />
                </p>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}
