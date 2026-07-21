"use client"

import { Bi, L, useLang } from "@/components/language"
import { Reveal } from "@/components/reveal"
import { getJobs, getSiteInfo } from "@/lib/content"
import { MapPin, Clock, GraduationCap, Mail, Check } from "lucide-react"

export function Careers() {
  const { t, tl } = useLang()
  const jobs = getJobs()
  const site = getSiteInfo()

  const applyHref = (jobTitle: string) =>
    `mailto:${site.hrEmail}?subject=${encodeURIComponent(`Application — ${jobTitle}`)}`

  return (
    <main className="pt-28">
      <div className="mx-auto max-w-5xl px-6 pb-24">
        <Reveal className="text-center">
          <span className="mb-3 inline-flex items-center gap-2 font-heading text-xs font-semibold uppercase tracking-[0.14em] text-navy-800">
            <span className="h-0.5 w-7 bg-brand-green-deep" />
            <Bi en="Careers" th="ร่วมงานกับเรา" />
          </span>
          <h1 className="text-3xl font-semibold text-navy-900 md:text-5xl">
            <Bi en="Build systems that protect lives" th="มาสร้างระบบที่ปกป้องชีวิตผู้คนด้วยกัน" />
          </h1>
          <p className="mx-auto mt-4 max-w-2xl text-slate-600">
            <Bi
              en="Fire protection is engineering with real stakes. Join a team where your work matters every day it's in service."
              th="งานป้องกันอัคคีภัยคืองานวิศวกรรมที่เดิมพันด้วยชีวิตจริง มาร่วมทีมที่ผลงานของคุณมีความหมายทุกวันที่ระบบทำงาน"
            />
          </p>
        </Reveal>

        {/* Open positions */}
        <div className="mt-14 space-y-6">
          <Reveal>
            <h2 className="text-2xl font-semibold text-navy-900">
              <Bi en="Open positions" th="ตำแหน่งงานที่เปิดรับ" />
            </h2>
          </Reveal>
          {jobs.map((job, i) => (
            <Reveal key={job.slug} delay={i * 70}>
              <article className="rounded-2xl border border-slate-200 bg-white p-8 shadow-sm transition-all duration-300 hover:shadow-lg">
                <div className="flex flex-wrap items-start justify-between gap-4">
                  <div>
                    <h3 className="text-xl font-semibold text-navy-900">
                      <L text={job.title} />
                    </h3>
                    <div className="mt-2 flex flex-wrap gap-4 text-sm text-slate-500">
                      <span className="inline-flex items-center gap-1.5">
                        <Clock size={15} />
                        <L text={job.type} />
                      </span>
                      <span className="inline-flex items-center gap-1.5">
                        <MapPin size={15} />
                        <L text={job.location} />
                      </span>
                      {job.freshGradFriendly && (
                        <span className="inline-flex items-center gap-1.5 rounded-full bg-brand-green-deep/10 px-3 py-0.5 font-heading text-xs font-semibold text-brand-green-deep">
                          <GraduationCap size={14} />
                          <Bi en="Fresh graduates welcome" th="รับนักศึกษาจบใหม่" />
                        </span>
                      )}
                    </div>
                  </div>
                  <a
                    href={applyHref(tl(job.title))}
                    className="inline-flex min-h-11 items-center gap-2 rounded-md bg-brand-green-deep px-6 py-2.5 font-heading text-sm font-semibold text-white shadow transition-all hover:bg-brand-green-dark active:scale-95"
                  >
                    <Mail size={16} />
                    <Bi en="Apply" th="สมัครงาน" />
                  </a>
                </div>
                <p className="mt-4 text-slate-600">
                  <L text={job.summary} />
                </p>
                <ul className="mt-4 space-y-2">
                  {job.requirements.map((r) => (
                    <li key={r.en} className="flex items-start gap-2.5 text-sm text-slate-600">
                      <Check size={16} strokeWidth={2.5} className="mt-0.5 shrink-0 text-brand-green-deep" />
                      <L text={r} />
                    </li>
                  ))}
                </ul>
              </article>
            </Reveal>
          ))}
        </div>

        {/* Fresh graduates & internships */}
        <Reveal className="mt-14 rounded-2xl bg-gradient-to-br from-navy-900 to-navy-800 p-10">
          <div className="flex flex-col items-center gap-4 text-center">
            <span className="grid h-14 w-14 place-items-center rounded-xl bg-white/10 text-white">
              <GraduationCap size={28} strokeWidth={1.8} />
            </span>
            <h2 className="text-2xl font-semibold text-white">
              <Bi
                en="Students & fresh graduates"
                th="นักศึกษาฝึกงานและผู้จบใหม่"
              />
            </h2>
            <p className="max-w-xl text-slate-300">
              <Bi
                en="No opening that fits? We take interns and train fresh graduates year-round. Send us your transcript and tell us what you want to learn."
                th="ไม่มีตำแหน่งที่ตรง? เรารับนักศึกษาฝึกงานและฝึกสอนผู้จบใหม่ตลอดทั้งปี ส่งใบแสดงผลการเรียนมาพร้อมเล่าให้ฟังว่าอยากเรียนรู้อะไร"
              />
            </p>
            <a
              href={`mailto:${site.hrEmail}?subject=${encodeURIComponent(
                t("Internship / fresh graduate enquiry", "สอบถามฝึกงาน / นักศึกษาจบใหม่")
              )}`}
              className="mt-2 inline-flex min-h-12 items-center gap-2 rounded-md bg-brand-green-deep px-7 py-3 font-heading font-semibold text-white shadow-lg transition-all hover:bg-brand-green-dark active:scale-95"
            >
              <Mail size={18} />
              {site.hrEmail}
            </a>
          </div>
        </Reveal>
      </div>
    </main>
  )
}
