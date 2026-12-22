"use client"

import { Bi, L } from "@/components/language"
import { Reveal } from "@/components/reveal"
import { ShieldCheck } from "lucide-react"
import { getCompanyProfile } from "@/lib/content"

const standards = [
  { en: "NFPA 13 / 20 / 72", th: "NFPA 13 / 20 / 72" },
  { en: "Thai Ministerial Regulations", th: "กฎกระทรวง (ควบคุมอาคาร)" },
  { en: "TIS Standards", th: "มาตรฐาน มอก." },
  { en: "UL / FM Approved Equipment", th: "อุปกรณ์รับรอง UL / FM" },
  { en: "EIT Guidelines", th: "มาตรฐาน วสท." },
]

export function Projects() {
  const { clientSectors } = getCompanyProfile()
  return (
    <section id="projects" className="scroll-mt-16 py-24">
      <div className="mx-auto max-w-6xl px-6">
        <Reveal className="text-center">
          <span className="mb-3 inline-flex items-center gap-2 font-heading text-xs font-semibold uppercase tracking-[0.14em] text-brand-blue">
            <span className="h-0.5 w-7 bg-brand-green" />
            <Bi en="Our work" th="ผลงานที่ผ่านมา" />
          </span>
          <h2 className="text-3xl font-semibold text-navy-900 md:text-4xl">
            <Bi en="Clients by type of business" th="ลูกค้าแยกตามประเภทธุรกิจ" />
          </h2>
        </Reveal>
        <Reveal>
          <div className="mt-12 grid gap-x-8 gap-y-12 sm:grid-cols-2 lg:grid-cols-4">
            {clientSectors.map((s) => (
              <div key={s.name.en}>
                <h3 className="border-b-2 border-brand-blue pb-3 font-heading text-lg font-semibold text-navy-900">
                  <L text={s.name} />
                </h3>
                <ul className="mt-4 space-y-3">
                  {s.clients.map((c) => (
                    <li key={c.name.en}>
                      <span className="block text-navy-900">
                        <L text={c.name} />
                      </span>
                      <span className="block text-sm text-slate-500">
                        <L text={c.work} />
                      </span>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </Reveal>

        {/* Documented projects, by the same sectors */}
        <Reveal className="mt-20 text-center">
          <h2 className="text-3xl font-semibold text-navy-900">
            <Bi en="Documented projects" th="งานที่มีเอกสารอ้างอิง" />
          </h2>
          <p className="mx-auto mt-3 max-w-2xl text-slate-600">
            <Bi
              en="Each project below is backed by a contract, purchase order or certificate."
              th="ทุกงานในรายการมีสัญญา ใบสั่งจ้าง หรือหนังสือรับรองประกอบ"
            />
          </p>
        </Reveal>
        <Reveal>
          <div className="mt-10 divide-y divide-slate-200 border-y border-slate-200">
            {clientSectors
              .filter((s) => s.projects.length > 0)
              .map((s) => (
                <div key={s.name.en} className="grid gap-x-8 gap-y-4 py-8 md:grid-cols-[14rem_1fr]">
                  <h3 className="font-heading text-lg font-semibold text-navy-900">
                    <L text={s.name} />
                  </h3>
                  <ol className="space-y-5">
                    {s.projects.map((p) => (
                      <li key={p.client.en + p.work.en} className="grid gap-x-6 gap-y-1 sm:grid-cols-[1fr_7rem]">
                        <div>
                          <p className="text-navy-900">
                            <L text={p.work} />
                          </p>
                          <p className="text-sm text-slate-500">
                            <L text={p.client} />
                          </p>
                        </div>
                        <span className="font-heading text-sm font-semibold text-brand-green-deep sm:text-right">
                          <L text={p.year} />
                        </span>
                      </li>
                    ))}
                  </ol>
                </div>
              ))}
          </div>
        </Reveal>

        {/* Standards */}
        <Reveal className="mt-20 text-center">
          <h3 className="text-xl font-semibold text-navy-900">
            <Bi
              en="Engineered to recognised standards"
              th="ออกแบบตามมาตรฐานที่ได้รับการยอมรับ"
            />
          </h3>
          <div className="mt-6 flex flex-wrap justify-center gap-3">
            {standards.map((s) => (
              <span
                key={s.en}
                className="inline-flex items-center gap-2 rounded-full border border-slate-200 bg-white px-5 py-2.5 font-heading text-sm font-semibold text-navy-800 shadow-sm transition-all hover:-translate-y-0.5 hover:border-brand-blue"
              >
                <ShieldCheck size={16} className="text-brand-green-deep" />
                <Bi en={s.en} th={s.th} />
              </span>
            ))}
          </div>
        </Reveal>
      </div>
    </section>
  )
}
