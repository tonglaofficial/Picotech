"use client"

import Link from "next/link"
import { Bi, L } from "@/components/language"
import { Reveal } from "@/components/reveal"
import { ProcessDiagram } from "@/components/process-diagram"
import { getWorkflows } from "@/lib/content"
import { ArrowRight, PenTool, Wrench, ShieldCheck, Puzzle, Handshake } from "lucide-react"

const workflowIcons = {
  design: PenTool,
  install: Wrench,
  pm: ShieldCheck,
  other: Puzzle,
} as const

export function ServiceWorkflows() {
  const workflows = getWorkflows()
  return (
    <main className="pt-28">
      <div className="mx-auto max-w-6xl px-6">
        <Reveal className="text-center">
          <span className="mb-3 inline-flex items-center gap-2 font-heading text-xs font-semibold uppercase tracking-[0.14em] text-navy-800">
            <span className="h-0.5 w-7 bg-brand-green-deep" />
            <Bi en="Our Services" th="บริการของเรา" />
          </span>
          <h1 className="text-3xl font-semibold text-navy-900 md:text-5xl">
            <Bi
              en="Everything we deliver, and exactly how we work"
              th="ทุกสิ่งที่เราส่งมอบ พร้อมขั้นตอนการทำงานที่ชัดเจน"
            />
          </h1>
          <p className="mx-auto mt-4 max-w-2xl text-slate-600">
            <Bi
              en="Every workflow follows a documented process — these diagrams are the actual steps our engineers follow."
              th="ทุกงานมีกระบวนการชัดเจน แผนภาพเหล่านี้คือขั้นตอนจริงที่วิศวกรของเราใช้ทำงาน"
            />
          </p>
        </Reveal>

        {/* quick jump */}
        <Reveal className="mt-10 flex flex-wrap justify-center gap-3">
          {workflows.map((w) => (
            <a
              key={w.slug}
              href={`#${w.slug}`}
              className="inline-flex items-center gap-2 rounded-full border border-slate-200 bg-white px-5 py-2.5 font-heading text-sm font-semibold text-navy-800 shadow-sm transition-all hover:-translate-y-0.5 hover:border-brand-green-deep"
            >
              <L text={w.title} />
            </a>
          ))}
          <Link
            href="/products"
            className="inline-flex items-center gap-2 rounded-full border border-brand-green-deep/40 bg-brand-green-deep/5 px-5 py-2.5 font-heading text-sm font-semibold text-brand-green-deep shadow-sm transition-all hover:-translate-y-0.5 hover:border-brand-green-deep"
          >
            <Handshake size={16} strokeWidth={2} />
            <Bi en="Partner & Product" th="พันธมิตรและสินค้า" />
          </Link>
        </Reveal>
      </div>

      <div className="mx-auto mt-8 max-w-6xl space-y-6 px-6 pb-24">
        {workflows.map((w, i) => {
          const Icon = workflowIcons[w.slug as keyof typeof workflowIcons] ?? Puzzle
          return (
            <section
              key={w.slug}
              id={w.slug}
              className="scroll-mt-24 rounded-2xl border border-slate-200 bg-white p-8 shadow-sm md:p-12"
            >
              <Reveal>
                <div className="flex items-start gap-5">
                  <span className="grid h-14 w-14 shrink-0 place-items-center rounded-xl bg-brand-green-deep/10 text-brand-green-deep">
                    <Icon size={28} strokeWidth={1.8} />
                  </span>
                  <div>
                    <span className="font-heading text-[11px] font-bold tracking-widest text-slate-400">
                      {String(i + 1).padStart(2, "0")}
                    </span>
                    <h2 className="text-2xl font-semibold text-navy-900 md:text-3xl">
                      <L text={w.title} />
                    </h2>
                    <p className="mt-2 max-w-2xl text-slate-600">
                      <L text={w.summary} />
                    </p>
                  </div>
                </div>
              </Reveal>
              <div className="mt-10 md:pl-19">
                <ProcessDiagram steps={w.steps} />
              </div>
            </section>
          )
        })}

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
