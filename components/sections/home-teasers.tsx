"use client"

import Link from "next/link"
import { Bi, L } from "@/components/language"
import { Reveal } from "@/components/reveal"
import { PartnerNetwork } from "@/components/sections/partners"
import { getJobs, getPartners, getWorkflows } from "@/lib/content"
import {
  ArrowRight,
  PenTool,
  Wrench,
  ShieldCheck,
  Puzzle,
  MapPin,
  Clock,
  GraduationCap,
  Quote,
} from "lucide-react"

const workflowIcons = {
  design: PenTool,
  install: Wrench,
  pm: ShieldCheck,
  other: Puzzle,
} as const

function Eyebrow({ en, th }: { en: string; th: string }) {
  return (
    <span className="mb-3 inline-flex items-center gap-2 font-heading text-xs font-semibold uppercase tracking-[0.14em] text-navy-800">
      <span className="h-0.5 w-7 bg-brand-green-deep" />
      <Bi en={en} th={th} />
    </span>
  )
}

function SectionLink({ href, en, th }: { href: string; en: string; th: string }) {
  return (
    <Link
      href={href}
      className="group mt-10 inline-flex min-h-12 items-center gap-2 rounded-md border-[1.5px] border-navy-800 px-7 py-3 font-heading font-semibold text-navy-900 transition-all hover:border-brand-green-deep hover:text-brand-green-deep active:scale-95"
    >
      <Bi en={en} th={th} />
      <ArrowRight size={18} className="transition-transform group-hover:translate-x-1" />
    </Link>
  )
}

/** Home teaser: the four Workflows, each linking to its Process Diagram. */
export function ServicesTeaser() {
  const workflows = getWorkflows()
  return (
    <section className="py-24">
      <div className="mx-auto max-w-6xl px-6 text-center">
        <Reveal>
          <Eyebrow en="Our Services" th="บริการของเรา" />
          <h2 className="text-3xl font-semibold text-navy-900 md:text-4xl">
            <Bi
              en="Four workflows, each with a transparent process"
              th="สี่งานหลัก ทุกงานมีขั้นตอนโปร่งใสให้ดูก่อนจ้าง"
            />
          </h2>
          <p className="mx-auto mt-3 max-w-2xl text-slate-600">
            <Bi
              en="Every service is delivered step-by-step against a documented diagram — see exactly what happens from first survey to handover."
              th="ทุกบริการส่งมอบตามแผนภาพขั้นตอนที่ชัดเจน เห็นได้เลยว่าเกิดอะไรขึ้นตั้งแต่สำรวจครั้งแรกจนถึงส่งมอบ"
            />
          </p>
        </Reveal>
        <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {workflows.map((w, i) => {
            const Icon = workflowIcons[w.slug as keyof typeof workflowIcons] ?? Puzzle
            return (
              <Reveal key={w.slug} delay={i * 70}>
                <Link
                  href={`/services#${w.slug}`}
                  className="group flex h-full flex-col rounded-2xl border border-slate-200 bg-white p-7 text-left shadow-sm transition-all duration-300 hover:-translate-y-1.5 hover:border-brand-green-deep/40 hover:shadow-xl"
                >
                  <div className="mb-4 grid h-13 w-13 place-items-center rounded-xl bg-brand-green-deep/10 p-3 text-brand-green-deep">
                    <Icon size={26} strokeWidth={1.8} />
                  </div>
                  <span className="font-heading text-[11px] font-bold tracking-widest text-slate-400">
                    {String(i + 1).padStart(2, "0")}
                  </span>
                  <h3 className="mt-1 font-heading text-lg font-semibold text-navy-900">
                    <L text={w.title} />
                  </h3>
                  <p className="mt-2 flex-1 text-sm text-slate-600">
                    <L text={w.summary} />
                  </p>
                  <span className="mt-4 inline-flex items-center gap-1.5 font-heading text-sm font-semibold text-brand-green-deep">
                    <Bi en={`${w.steps.length}-step process`} th={`ดูขั้นตอนทั้ง ${w.steps.length} ขั้น`} />
                    <ArrowRight size={15} className="transition-transform group-hover:translate-x-1" />
                  </span>
                </Link>
              </Reveal>
            )
          })}
        </div>
      </div>
    </section>
  )
}

/** Home teaser: partner-brand network diagram. */
export function PartnersTeaser() {
  const partners = getPartners()
  return (
    <section className="border-y border-slate-200 bg-white py-24">
      <div className="mx-auto max-w-6xl px-6 text-center">
        <Reveal>
          <Eyebrow en="Products & partner brands" th="สินค้าและแบรนด์พันธมิตร" />
          <h2 className="text-3xl font-semibold text-navy-900 md:text-4xl">
            <Bi
              en="One network, one point of responsibility"
              th="หนึ่งเครือข่าย หนึ่งผู้รับผิดชอบทั้งระบบ"
            />
          </h2>
          <p className="mx-auto mt-3 max-w-2xl text-slate-600">
            <Bi
              en="World-class equipment brands, designed-in, installed and maintained by Pico at the centre."
              th="แบรนด์อุปกรณ์ระดับโลก ออกแบบ ติดตั้ง และดูแลโดยพิโคที่อยู่ตรงกลางของเครือข่าย"
            />
          </p>
        </Reveal>
        <Reveal delay={100} className="mt-10">
          <PartnerNetwork partners={partners} />
        </Reveal>
        <Reveal delay={160}>
          <SectionLink href="/products" en="Explore partner brands" th="ดูแบรนด์พันธมิตรทั้งหมด" />
        </Reveal>
      </div>
    </section>
  )
}

/** Home teaser: company story + values. */
export function CompanyTeaser() {
  return (
    <section className="bg-gradient-to-br from-navy-950 via-navy-900 to-navy-800 py-24">
      <div className="mx-auto max-w-6xl px-6">
        <div className="grid items-center gap-12 md:grid-cols-2">
          <Reveal>
            <span className="mb-3 inline-flex items-center gap-2 font-heading text-xs font-semibold uppercase tracking-[0.14em] text-slate-300">
              <span className="h-0.5 w-7 bg-brand-sky" />
              <Bi en="Our company" th="บริษัทของเรา" />
            </span>
            <h2 className="text-3xl font-semibold text-white md:text-4xl">
              <Bi en="Engineering trust since 2000" th="วิศวกรรมที่ไว้วางใจได้ ตั้งแต่ปี 2543" />
            </h2>
            <p className="mt-5 text-slate-300">
              <Bi
                en="Pico Technology World began as a small team of engineers who believed fire protection in Thailand deserved real engineering rigour. Twenty-five years and 500+ projects later, that principle hasn't changed."
                th="พิโคเทคโนโลยีเวิลด์เริ่มต้นจากทีมวิศวกรกลุ่มเล็ก ๆ ที่เชื่อว่างานป้องกันอัคคีภัยในไทยสมควรได้รับความเข้มงวดทางวิศวกรรมอย่างแท้จริง ยี่สิบห้าปีกับอีกกว่า 500 โครงการผ่านไป หลักการนั้นไม่เคยเปลี่ยน"
              />
            </p>
            <Link
              href="/company"
              className="group mt-8 inline-flex min-h-12 items-center gap-2 rounded-md border-[1.5px] border-white/40 px-7 py-3 font-heading font-semibold text-white transition-all hover:border-white hover:bg-white/10 active:scale-95"
            >
              <Bi en="Read our story" th="อ่านเรื่องราวของเรา" />
              <ArrowRight size={18} className="transition-transform group-hover:translate-x-1" />
            </Link>
          </Reveal>
          <Reveal delay={120}>
            <figure className="rounded-2xl border border-white/10 bg-white/5 p-8">
              <Quote size={28} className="text-brand-sky" />
              <blockquote className="mt-4 text-xl font-semibold leading-relaxed text-white">
                <Bi
                  en="Fire safety is not a product. It's an engineering responsibility."
                  th="ความปลอดภัยจากอัคคีภัยไม่ใช่แค่สินค้า แต่คือความรับผิดชอบทางวิศวกรรม"
                />
              </blockquote>
              <figcaption className="mt-4 text-sm text-slate-400">
                <Bi
                  en="The principle behind every system we design, install and maintain."
                  th="หลักการเบื้องหลังทุกระบบที่เราออกแบบ ติดตั้ง และดูแล"
                />
              </figcaption>
            </figure>
          </Reveal>
        </div>
      </div>
    </section>
  )
}

/** Home teaser: open positions strip. */
export function CareersTeaser() {
  const jobs = getJobs()
  return (
    <section className="py-24">
      <div className="mx-auto max-w-6xl px-6 text-center">
        <Reveal>
          <Eyebrow en="Careers" th="ร่วมงานกับเรา" />
          <h2 className="text-3xl font-semibold text-navy-900 md:text-4xl">
            <Bi en="Build systems that protect lives" th="มาสร้างระบบที่ปกป้องชีวิตผู้คนด้วยกัน" />
          </h2>
        </Reveal>
        <div className="mt-10 grid gap-4 md:grid-cols-3">
          {jobs.map((job, i) => (
            <Reveal key={job.slug} delay={i * 70}>
              <Link
                href="/careers"
                className="group flex h-full flex-col rounded-2xl border border-slate-200 bg-white p-6 text-left shadow-sm transition-all duration-300 hover:-translate-y-1 hover:border-brand-green-deep/40 hover:shadow-lg"
              >
                <h3 className="font-heading font-semibold text-navy-900">
                  <L text={job.title} />
                </h3>
                <div className="mt-2 flex flex-wrap gap-3 text-xs text-slate-500">
                  <span className="inline-flex items-center gap-1">
                    <Clock size={13} />
                    <L text={job.type} />
                  </span>
                  <span className="inline-flex items-center gap-1">
                    <MapPin size={13} />
                    <L text={job.location} />
                  </span>
                </div>
                {job.freshGradFriendly && (
                  <span className="mt-3 inline-flex w-fit items-center gap-1.5 rounded-full bg-brand-green-deep/10 px-3 py-0.5 font-heading text-[11px] font-semibold text-brand-green-deep">
                    <GraduationCap size={13} />
                    <Bi en="Fresh graduates welcome" th="รับนักศึกษาจบใหม่" />
                  </span>
                )}
              </Link>
            </Reveal>
          ))}
        </div>
        <Reveal delay={200}>
          <SectionLink href="/careers" en="See all positions" th="ดูตำแหน่งงานทั้งหมด" />
        </Reveal>
      </div>
    </section>
  )
}
