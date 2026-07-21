"use client"

import Link from "next/link"
import { Bi } from "@/components/language"
import { ArrowRight } from "lucide-react"

/** Slim call-to-action strip above the footer. */
export function ContactCta() {
  return (
    <section className="bg-gradient-to-br from-navy-900 to-navy-800 py-16">
      <div className="mx-auto flex max-w-6xl flex-col items-center gap-6 px-6 text-center">
        <h2 className="max-w-2xl text-2xl font-semibold text-white md:text-3xl">
          <Bi
            en="Tell us about your building — site surveys are always free."
            th="เล่าเรื่องอาคารของคุณให้เราฟัง — สำรวจหน้างานฟรีเสมอ"
          />
        </h2>
        <Link
          href="/contact"
          className="inline-flex min-h-12 items-center gap-2 rounded-md bg-brand-green-deep px-7 py-3 font-heading font-semibold text-white shadow-lg transition-all hover:bg-brand-green-dark active:scale-95"
        >
          <Bi en="Contact us" th="ติดต่อเรา" />
          <ArrowRight size={18} strokeWidth={2} />
        </Link>
      </div>
    </section>
  )
}
