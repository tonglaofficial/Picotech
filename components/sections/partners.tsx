"use client"

import Link from "next/link"
import { Bi, L, useLang } from "@/components/language"
import { Reveal } from "@/components/reveal"
import { getPartners } from "@/lib/content"
import type { Partner } from "@/lib/content"
import { ArrowRight, ArrowLeft, Handshake } from "lucide-react"

/**
 * Hub-and-spoke connection diagram — the whiteboard's "network feeling":
 * Pico at the centre, Partner Brands connected around it. A diagram, not a graphic.
 */
export function PartnerNetwork({ partners }: { partners: Partner[] }) {
  const { t } = useLang()
  const cx = 350
  const cy = 190
  const rx = 260
  const ry = 120
  const nodes = partners.map((p, i) => {
    const angle = (Math.PI * 2 * i) / partners.length - Math.PI / 2
    return { p, x: cx + rx * Math.cos(angle), y: cy + ry * Math.sin(angle) }
  })
  return (
    <svg
      viewBox="0 0 700 380"
      role="img"
      aria-label={t("Partner network diagram", "แผนภาพเครือข่ายพันธมิตร")}
      className="mx-auto w-full max-w-3xl"
    >
      {nodes.map(({ p, x, y }) => (
        <line
          key={`l-${p.slug}`}
          x1={cx}
          y1={cy}
          x2={x}
          y2={y}
          stroke="var(--color-brand-green-deep)"
          strokeWidth="1.5"
          strokeDasharray="6 5"
          opacity="0.55"
        />
      ))}
      <circle cx={cx} cy={cy} r="52" fill="var(--color-navy-900)" />
      <text
        x={cx}
        y={cy + 5}
        textAnchor="middle"
        fill="white"
        fontSize="16"
        fontWeight="700"
        fontFamily="var(--font-lexend), sans-serif"
      >
        PICO
      </text>
      {nodes.map(({ p, x, y }) => (
        <g key={`n-${p.slug}`}>
          <circle cx={x} cy={y} r="38" fill="white" stroke="var(--color-brand-green-deep)" strokeWidth="1.5" />
          <text
            x={x}
            y={y + 4}
            textAnchor="middle"
            fill="var(--color-navy-900)"
            fontSize="11"
            fontWeight="600"
            fontFamily="var(--font-lexend), sans-serif"
          >
            {p.name.length > 14 ? `${p.name.slice(0, 13)}…` : p.name}
          </text>
        </g>
      ))}
    </svg>
  )
}

/** Full "Partner & Product" page — network diagram plus one card per partner brand. */
export function PartnersPage() {
  return (
    <main className="pt-28">
      <div className="mx-auto max-w-6xl px-6 pb-24">
        <PartnersSection />
      </div>
    </main>
  )
}

/** Partner Brands section — the body of the Partner & Product page. */
export function PartnersSection() {
  const partners = getPartners()
  return (
    <section id="brands" className="scroll-mt-24 rounded-2xl border border-slate-200 bg-white p-8 shadow-sm md:p-12">
      <div className="mx-auto max-w-5xl">
        <Reveal className="text-center">
          <span className="mb-3 inline-flex items-center gap-2 font-heading text-xs font-semibold uppercase tracking-[0.14em] text-navy-800">
            <span className="h-0.5 w-7 bg-brand-green-deep" />
            <Bi en="Products & partner brands" th="สินค้าและแบรนด์พันธมิตร" />
          </span>
          <h2 className="text-2xl font-semibold text-navy-900 md:text-3xl">
            <Bi en="Partner brands we build with" th="แบรนด์พันธมิตรที่เราร่วมงานด้วย" />
          </h2>
          <p className="mx-auto mt-4 max-w-2xl text-slate-600">
            <Bi
              en="We don't just resell equipment — every brand here is one we design with, install and maintain. Pico sits at the centre of the network, responsible for the whole system."
              th="เราไม่ได้เป็นแค่ผู้ขายอุปกรณ์ ทุกแบรนด์ที่นี่คือแบรนด์ที่เราออกแบบ ติดตั้ง และดูแลด้วยตัวเอง โดยพิโคอยู่ตรงกลางของเครือข่าย รับผิดชอบทั้งระบบ"
            />
          </p>
        </Reveal>

        <Reveal className="mt-12">
          <PartnerNetwork partners={partners} />
        </Reveal>

        <div className="mt-14 grid gap-6 sm:grid-cols-2">
          {partners.map((p, i) => (
            <Reveal key={p.slug} delay={i * 70}>
              <Link
                href={`/products/${p.slug}`}
                className="group flex h-full flex-col rounded-2xl border border-slate-200 bg-white p-8 shadow-sm transition-all duration-300 hover:-translate-y-1.5 hover:border-brand-green-deep/40 hover:shadow-xl"
              >
                <div className="mb-4 grid h-14 w-14 place-items-center rounded-xl bg-slate-100 text-navy-800 transition-colors group-hover:bg-brand-green-deep/10 group-hover:text-brand-green-deep">
                  <Handshake size={28} strokeWidth={1.8} />
                </div>
                <span className="font-heading text-[11px] font-semibold uppercase tracking-widest text-slate-500">
                  <L text={p.category} />
                </span>
                <h3 className="mt-1 text-xl font-semibold text-navy-900">{p.name}</h3>
                <p className="mt-2 flex-1 text-slate-600">
                  <L text={p.tagline} />
                </p>
                <span className="mt-4 inline-flex items-center gap-1.5 font-heading text-sm font-semibold text-brand-green-deep">
                  <Bi en="View brand" th="ดูรายละเอียดแบรนด์" />
                  <ArrowRight size={16} className="transition-transform group-hover:translate-x-1" />
                </span>
              </Link>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}

export function BrandDetail({ partner }: { partner: Partner }) {
  return (
    <main className="pt-28">
      <div className="mx-auto max-w-4xl px-6 pb-24">
        <Reveal>
          <Link
            href="/products"
            className="inline-flex items-center gap-1.5 font-heading text-sm font-semibold text-slate-500 transition-colors hover:text-brand-green-deep"
          >
            <ArrowLeft size={16} />
            <Bi en="Partner & Product" th="พันธมิตรและสินค้า" />
          </Link>
          <span className="mt-6 block font-heading text-[11px] font-semibold uppercase tracking-widest text-brand-green-deep">
            <L text={partner.category} />
          </span>
          <h1 className="mt-1 text-3xl font-semibold text-navy-900 md:text-5xl">{partner.name}</h1>
          <p className="mt-3 text-lg text-slate-600">
            <L text={partner.tagline} />
          </p>
        </Reveal>

        <Reveal delay={80} className="mt-10 rounded-2xl border border-slate-200 bg-white p-8 shadow-sm">
          <h2 className="font-heading text-xs font-semibold uppercase tracking-[0.14em] text-navy-800">
            <Bi en="How we work together" th="การทำงานร่วมกัน" />
          </h2>
          <p className="mt-3 text-slate-600">
            <L text={partner.history} />
          </p>
        </Reveal>

        <Reveal delay={140} className="mt-8">
          <h2 className="text-2xl font-semibold text-navy-900">
            <Bi en="Product lines" th="กลุ่มผลิตภัณฑ์" />
          </h2>
          <div className="mt-5 grid gap-5 sm:grid-cols-2">
            {partner.productLines.map((pl) => (
              <div
                key={pl.name.en}
                className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm"
              >
                <h3 className="font-heading font-semibold text-navy-900">
                  <L text={pl.name} />
                </h3>
                <p className="mt-1.5 text-sm text-slate-600">
                  <L text={pl.description} />
                </p>
              </div>
            ))}
          </div>
        </Reveal>

        <Reveal delay={200} className="mt-12 rounded-2xl bg-gradient-to-br from-navy-900 to-navy-800 p-8 text-center">
          <p className="text-lg font-semibold text-white">
            <Bi
              en={`Interested in ${partner.name} equipment for your building?`}
              th={`สนใจอุปกรณ์ ${partner.name} สำหรับอาคารของคุณ?`}
            />
          </p>
          <Link
            href="/contact"
            className="mt-5 inline-flex min-h-12 items-center gap-2 rounded-md bg-brand-green-deep px-7 py-3 font-heading font-semibold text-white shadow-lg transition-all hover:bg-brand-green-dark active:scale-95"
          >
            <Bi en="Talk to an engineer" th="ปรึกษาวิศวกรของเรา" />
            <ArrowRight size={18} strokeWidth={2} />
          </Link>
        </Reveal>
      </div>
    </main>
  )
}
