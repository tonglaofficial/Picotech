"use client"

import Image from "next/image"
import { Bi, L, useLang } from "@/components/language"
import { Reveal } from "@/components/reveal"
import { getCompanyProfile } from "@/lib/content"
import type { Localized } from "@/lib/content/types"

// Quality and environment: condensed from the policy published at
// picotech.co.th/about-us and the sustainability text on the same site.
// TODO(real-data): add the signed QHSE policy, including health and safety.
const approach: { title: Localized; body: Localized }[] = [
  {
    title: { en: "Quality", th: "คุณภาพ" },
    body: {
      en: "We deliver and maintain security and safety systems with quality at every step, to meet our customers' needs, and keep reviewing how we work.",
      th: "ส่งมอบและบำรุงรักษาระบบอุปกรณ์รักษาความปลอดภัยให้มีคุณภาพทุกขั้นตอน ตรงตามความต้องการของลูกค้า และทบทวนการดำเนินงานให้มีประสิทธิภาพอยู่เสมอ",
    },
  },
  {
    title: { en: "Health and safety", th: "อาชีวอนามัยและความปลอดภัย" },
    body: {
      en: "Pictured: our technician wearing a safety helmet and full-body harness while installing CCTV cameras at height.",
      th: "ในภาพคือช่างของเราสวมหมวกนิรภัยและสายรัดตัวนิรภัย ขณะติดตั้งกล้องวงจรปิดบนที่สูง",
    },
  },
  {
    title: { en: "Environment", th: "สิ่งแวดล้อม" },
    body: {
      en: "We keep our processes environmentally friendly, save water and electricity, and use resources cost-effectively.",
      th: "ดูแลให้ทุกกระบวนการทำงานเป็นมิตรต่อสิ่งแวดล้อม ประหยัดน้ำและไฟฟ้า และใช้ทรัพยากรอย่างคุ้มค่า",
    },
  },
]

export function Qhse() {
  const { t } = useLang()
  const { isoCertificates, isoScope } = getCompanyProfile()
  return (
    <div className="mx-auto max-w-6xl px-6 pb-24 pt-12">
      <Reveal className="grid items-center gap-10 md:grid-cols-[1fr_1.618fr] md:gap-14">
        <Image
          src="/qhse-cctv-at-height.jpg"
          alt=""
          width={1385}
          height={1385}
          priority
          sizes="(min-width: 768px) 38vw, 100vw"
          className="w-full rounded-2xl"
        />
        <div className="space-y-8">
          {approach.map((a) => (
            <div key={a.title.en}>
              <h2 className="text-2xl font-semibold text-navy-900">
                <L text={a.title} />
              </h2>
              <p className="mt-2 text-slate-600">
                <L text={a.body} />
              </p>
            </div>
          ))}
        </div>
      </Reveal>

      <section className="mt-24">
        <Reveal>
          <h2 className="text-3xl font-semibold text-navy-900">
            <Bi en="ISO certificates" th="ใบรับรองมาตรฐาน ISO" />
          </h2>
          <p className="mt-3 text-slate-600">
            <Bi en="Certified by GSCS International Ltd." th="รับรองโดย GSCS International Ltd." />
          </p>
        </Reveal>
        <div className="mt-10 grid gap-10 md:grid-cols-2">
          {isoCertificates.map((c) => (
            <Reveal key={c.standard} className="grid gap-6 sm:grid-cols-[1fr_1.618fr]">
              <a
                href={c.image}
                target="_blank"
                rel="noreferrer"
                aria-label={t(`Open the ${c.standard} certificate`, `เปิดใบรับรอง ${c.standard}`)}
                className="block max-w-56 overflow-hidden rounded-lg border border-slate-200 transition-shadow hover:shadow-lg"
              >
                <Image src={c.image} alt="" width={1100} height={1532} sizes="224px" className="w-full" />
              </a>
              <div>
                <h3 className="font-heading text-2xl font-bold text-navy-900">{c.standard}</h3>
                <p className="mt-1 text-slate-600">
                  <L text={c.title} />
                </p>
                <dl className="mt-5 space-y-3 text-sm">
                  <div>
                    <dt className="text-slate-500">
                      <Bi en="Registration no." th="เลขทะเบียน" />
                    </dt>
                    <dd className="font-semibold text-navy-900">{c.number}</dd>
                  </div>
                  <div>
                    <dt className="text-slate-500">
                      <Bi en="Certified – expires" th="วันที่รับรอง – วันหมดอายุ" />
                    </dt>
                    <dd className="font-semibold text-navy-900">
                      <L text={c.validity} />
                    </dd>
                  </div>
                </dl>
              </div>
            </Reveal>
          ))}
        </div>
        <Reveal>
          <p className="mt-10 max-w-3xl text-sm text-slate-600">
            <span className="font-semibold text-navy-900">
              <Bi en="Scope: " th="ขอบข่าย: " />
            </span>
            <L text={isoScope} />
          </p>
        </Reveal>
      </section>

      <Reveal className="mt-24 grid items-center gap-10 md:grid-cols-[1.618fr_1fr] md:gap-14">
        <Image
          src="/qhse-community.jpg"
          alt=""
          width={1600}
          height={658}
          sizes="(min-width: 768px) 60vw, 100vw"
          className="w-full rounded-2xl"
        />
        <div>
          <h2 className="text-2xl font-semibold text-navy-900">
            <Bi en="Community activity" th="กิจกรรมทางสังคม" />
          </h2>
          <p className="mt-2 text-slate-600">
            <Bi
              en="Our team donated sports equipment and school supplies to Ao Phrao School on Ko Kut, Trat."
              th="ทีมงานสนับสนุนอุปกรณ์กีฬาและอุปกรณ์การศึกษาให้โรงเรียนอ่าวพร้าว เกาะกูด จ.ตราด"
            />
          </p>
        </div>
      </Reveal>
    </div>
  )
}
