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
  const { referenceGroups, referenceProjects } = getCompanyProfile()
  return (
    <section id="projects" className="scroll-mt-16 py-24">
      <div className="mx-auto max-w-6xl px-6">
        <Reveal className="text-center">
          <span className="mb-3 inline-flex items-center gap-2 font-heading text-xs font-semibold uppercase tracking-[0.14em] text-brand-blue">
            <span className="h-0.5 w-7 bg-brand-green" />
            <Bi en="Selected projects" th="ผลงานที่ผ่านมา" />
          </span>
          <h2 className="text-3xl font-semibold text-navy-900 md:text-4xl">
            <Bi
              en="Documented projects"
              th="งานที่มีเอกสารอ้างอิง"
            />
          </h2>
          <p className="mx-auto mt-3 max-w-2xl text-slate-600">
            <Bi
              en="Each project below is backed by a contract, purchase order or certificate."
              th="ทุกงานในรายการมีสัญญา ใบสั่งจ้าง หรือหนังสือรับรองประกอบ"
            />
          </p>
        </Reveal>
        <Reveal>
          <ol className="mt-12 divide-y divide-slate-200 border-y border-slate-200">
            {referenceProjects.map((p) => (
              <li key={p.client.en + p.work.en} className="grid gap-x-6 gap-y-1 py-4 md:grid-cols-[8rem_16rem_1fr]">
                <span className="font-heading text-sm font-semibold text-brand-green-deep">
                  <L text={p.year} />
                </span>
                <h3 className="font-heading font-semibold text-navy-900">
                  <L text={p.client} />
                </h3>
                <p className="text-slate-600">
                  <L text={p.work} />
                </p>
              </li>
            ))}
          </ol>
        </Reveal>

        {/* Reference clients by system */}
        <Reveal className="mt-20">
          <h2 className="text-center text-3xl font-semibold text-navy-900">
            <Bi en="Reference clients by system" th="ผลงานอ้างอิงแยกตามระบบ" />
          </h2>
          <div className="mt-10 grid gap-x-8 gap-y-10 sm:grid-cols-2 lg:grid-cols-4">
            {referenceGroups.map((g) => (
              <div key={g.system.en}>
                <h3 className="border-b-2 border-brand-blue pb-3 font-heading font-semibold text-navy-900 lg:min-h-[3.9rem]">
                  <L text={g.system} />
                </h3>
                <ul className="mt-4 space-y-2 text-sm text-slate-600">
                  {g.clients.map((c) => (
                    <li key={c.en}>
                      <L text={c} />
                    </li>
                  ))}
                </ul>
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
