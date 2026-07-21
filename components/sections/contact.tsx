"use client"

import React, { useState } from "react"
import { Bi, L, useLang } from "@/components/language"
import { Reveal } from "@/components/reveal"
import { getSiteInfo } from "@/lib/content"
import { MapPin, Phone, Mail, Clock, Check, ArrowRight } from "lucide-react"

export function Contact() {
  const { t } = useLang()
  const site = getSiteInfo()
  const [sent, setSent] = useState(false)
  const [sending, setSending] = useState(false)
  const [errors, setErrors] = useState<Record<string, boolean>>({})

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault()
    const form = e.currentTarget
    const data = new FormData(form)
    const get = (k: string) => String(data.get(k) ?? "").trim()

    const nextErrors: Record<string, boolean> = {}
    if (!get("name")) nextErrors.name = true
    if (!get("phone")) nextErrors.phone = true
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(get("email"))) nextErrors.email = true
    if (!get("message")) nextErrors.message = true
    setErrors(nextErrors)
    if (Object.keys(nextErrors).length > 0) {
      const first = form.querySelector<HTMLElement>(
        `[name="${Object.keys(nextErrors)[0]}"]`
      )
      first?.focus()
      return
    }

    if (site.web3formsAccessKey) {
      // Form service path — message lands in the company inbox via Web3Forms.
      setSending(true)
      try {
        data.append("access_key", site.web3formsAccessKey)
        data.append("subject", `Website enquiry — ${get("company") || get("name")}`)
        const res = await fetch("https://api.web3forms.com/submit", {
          method: "POST",
          body: data,
        })
        if (!res.ok) throw new Error(`Web3Forms ${res.status}`)
        setSent(true)
        form.reset()
      } catch {
        // Network/service failure — fall back to a mail draft so no lead is lost.
        openMailDraft(get)
      } finally {
        setSending(false)
      }
      return
    }

    // No access key configured yet — mailto fallback.
    openMailDraft(get)
    setSent(true)
    form.reset()
  }

  function openMailDraft(get: (k: string) => string) {
    const subject = encodeURIComponent(`Website enquiry — ${get("company") || get("name")}`)
    const body = encodeURIComponent(
      `Name: ${get("name")}\nCompany: ${get("company")}\nPhone: ${get("phone")}\nEmail: ${get(
        "email"
      )}\nService: ${get("service")}\n\n${get("message")}`
    )
    window.location.href = `mailto:${site.email}?subject=${subject}&body=${body}`
  }

  const fieldClass = (key: string) =>
    `w-full min-h-12 rounded-md border-[1.5px] bg-white px-3.5 py-3 text-slate-900 transition-all focus:border-brand-blue focus:outline-none focus:ring-[3px] focus:ring-brand-blue/15 ${
      errors[key] ? "border-brand-red" : "border-slate-200"
    }`

  return (
    <section id="contact" className="py-24">
      <div className="mx-auto max-w-6xl px-6">
        <Reveal className="text-center">
          <span className="mb-3 inline-flex items-center gap-2 font-heading text-xs font-semibold uppercase tracking-[0.14em] text-brand-blue">
            <span className="h-0.5 w-7 bg-brand-green" />
            <Bi en="Contact" th="ติดต่อเรา" />
          </span>
          <h2 className="text-3xl font-semibold text-navy-900 md:text-4xl">
            <Bi en="Talk to an engineer" th="ปรึกษาวิศวกรของเรา" />
          </h2>
          <p className="mx-auto mt-3 max-w-2xl text-slate-600">
            <Bi
              en="Tell us about your building or project. We'll respond within one business day — and site surveys are always free."
              th="เล่าให้เราฟังเกี่ยวกับอาคารหรือโครงการของคุณ เราจะตอบกลับภายใน 1 วันทำการ และการสำรวจหน้างานฟรีเสมอ"
            />
          </p>
        </Reveal>

        <div className="mt-12 grid items-start gap-10 lg:grid-cols-[1fr_1.2fr]">
          {/* Contact info */}
          <Reveal>
            <ul className="space-y-6">
              {[
                { icon: MapPin, en: "Address", th: "ที่อยู่", body: site.address },
                { icon: Phone, en: "Phone", th: "โทรศัพท์", body: site.phone },
                { icon: Mail, en: "Email", th: "อีเมล", body: { en: site.email, th: site.email } },
                { icon: Clock, en: "Business hours", th: "เวลาทำการ", body: site.hours },
              ].map((c) => (
                <li key={c.en} className="flex gap-4">
                  <span className="grid h-12 w-12 shrink-0 place-items-center rounded-xl bg-brand-green-deep/10 text-brand-green-deep">
                    <c.icon size={22} strokeWidth={1.8} />
                  </span>
                  <div>
                    <h3 className="font-heading font-semibold text-navy-900">
                      <Bi en={c.en} th={c.th} />
                    </h3>
                    <p className="text-sm text-slate-600">
                      <L text={c.body} />
                    </p>
                  </div>
                </li>
              ))}
            </ul>
            <iframe
              className="mt-8 h-64 w-full rounded-2xl border-0 shadow-md"
              title={t(
                "Map — Pico Technology World Co., Ltd., Soi Ramkhamhaeng 152, Saphan Sung, Bangkok",
                "แผนที่ — บจก. พิโค เทคโนโลยี เวิลด์ ซอยรามคำแหง 152 สะพานสูง กรุงเทพฯ"
              )}
              src="https://www.google.com/maps?q=7%2F106%20%E0%B8%8B%E0%B8%AD%E0%B8%A2%E0%B8%A3%E0%B8%B2%E0%B8%A1%E0%B8%84%E0%B8%B3%E0%B9%81%E0%B8%AB%E0%B8%87%20152%20%E0%B9%81%E0%B8%82%E0%B8%A7%E0%B8%87%E0%B8%AA%E0%B8%B0%E0%B8%9E%E0%B8%B2%E0%B8%99%E0%B8%AA%E0%B8%B9%E0%B8%87%20%E0%B9%80%E0%B8%82%E0%B8%95%E0%B8%AA%E0%B8%B0%E0%B8%9E%E0%B8%B2%E0%B8%99%E0%B8%AA%E0%B8%B9%E0%B8%87%20%E0%B8%81%E0%B8%A3%E0%B8%B8%E0%B8%87%E0%B9%80%E0%B8%97%E0%B8%9E%E0%B8%A1%E0%B8%AB%E0%B8%B2%E0%B8%99%E0%B8%84%E0%B8%A3%2010240&output=embed"
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
            />
          </Reveal>

          {/* Form */}
          <Reveal delay={120}>
            <form
              onSubmit={handleSubmit}
              noValidate
              className="rounded-2xl border border-slate-200 bg-white p-8 shadow-md"
            >
              <h3 className="text-xl font-semibold text-navy-900">
                <Bi
                  en="Request a survey or quotation"
                  th="ขอสำรวจหน้างานหรือใบเสนอราคา"
                />
              </h3>
              <div className="mt-5 grid gap-4 sm:grid-cols-2">
                <div>
                  <label htmlFor="cf-name" className="mb-1.5 block font-heading text-sm font-semibold">
                    <Bi en="Your name" th="ชื่อของคุณ" /> <span className="text-brand-red">*</span>
                  </label>
                  <input id="cf-name" name="name" type="text" autoComplete="name" className={fieldClass("name")} />
                  {errors.name && (
                    <p className="mt-1 text-sm text-brand-red">
                      <Bi en="Please enter your name." th="กรุณากรอกชื่อของคุณ" />
                    </p>
                  )}
                </div>
                <div>
                  <label htmlFor="cf-company" className="mb-1.5 block font-heading text-sm font-semibold">
                    <Bi en="Company / building" th="บริษัท / อาคาร" />
                  </label>
                  <input id="cf-company" name="company" type="text" autoComplete="organization" className={fieldClass("company")} />
                </div>
                <div>
                  <label htmlFor="cf-phone" className="mb-1.5 block font-heading text-sm font-semibold">
                    <Bi en="Phone" th="โทรศัพท์" /> <span className="text-brand-red">*</span>
                  </label>
                  <input id="cf-phone" name="phone" type="tel" autoComplete="tel" className={fieldClass("phone")} />
                  {errors.phone && (
                    <p className="mt-1 text-sm text-brand-red">
                      <Bi en="Please enter a phone number." th="กรุณากรอกหมายเลขโทรศัพท์" />
                    </p>
                  )}
                </div>
                <div>
                  <label htmlFor="cf-email" className="mb-1.5 block font-heading text-sm font-semibold">
                    <Bi en="Email" th="อีเมล" /> <span className="text-brand-red">*</span>
                  </label>
                  <input id="cf-email" name="email" type="email" autoComplete="email" className={fieldClass("email")} />
                  {errors.email && (
                    <p className="mt-1 text-sm text-brand-red">
                      <Bi en="Please enter a valid email address." th="กรุณากรอกอีเมลที่ถูกต้อง" />
                    </p>
                  )}
                </div>
              </div>
              <div className="mt-4">
                <label htmlFor="cf-service" className="mb-1.5 block font-heading text-sm font-semibold">
                  <Bi en="Service of interest" th="บริการที่สนใจ" />
                </label>
                <select id="cf-service" name="service" className={fieldClass("service")}>
                  <option value="Site survey">— {t("Select", "เลือก")} —</option>
                  <option value="Fire alarm & detection">{t("Fire alarm & detection", "ระบบแจ้งเหตุเพลิงไหม้")}</option>
                  <option value="Fire suppression">{t("Fire suppression", "ระบบดับเพลิง")}</option>
                  <option value="Inspection & maintenance">{t("Inspection & maintenance", "ตรวจสอบและบำรุงรักษา")}</option>
                  <option value="Consulting & design">{t("Consulting & design", "ที่ปรึกษาและออกแบบ")}</option>
                </select>
              </div>
              <div className="mt-4">
                <label htmlFor="cf-message" className="mb-1.5 block font-heading text-sm font-semibold">
                  <Bi en="Tell us about your project" th="รายละเอียดโครงการของคุณ" /> <span className="text-brand-red">*</span>
                </label>
                <textarea id="cf-message" name="message" rows={4} className={fieldClass("message")} />
                {errors.message && (
                  <p className="mt-1 text-sm text-brand-red">
                    <Bi en="Please describe your project briefly." th="กรุณาอธิบายโครงการโดยย่อ" />
                  </p>
                )}
              </div>
              <button
                type="submit"
                disabled={sending}
                className="mt-6 inline-flex min-h-12 w-full cursor-pointer items-center justify-center gap-2 rounded-md bg-brand-green-deep px-7 py-3 font-heading font-semibold text-white shadow transition-all hover:bg-brand-green-dark active:scale-[0.98] disabled:cursor-wait disabled:opacity-60"
              >
                {sending ? (
                  <Bi en="Sending…" th="กำลังส่ง…" />
                ) : (
                  <>
                    <Bi en="Send Enquiry" th="ส่งข้อความ" />
                    <ArrowRight size={18} />
                  </>
                )}
              </button>
              {sent && (
                <p
                  role="status"
                  className="mt-4 flex items-center gap-2 rounded-md border border-green-200 bg-green-50 p-4 text-sm font-semibold text-green-700"
                >
                  <Check size={20} className="shrink-0" />
                  {site.web3formsAccessKey ? (
                    <Bi
                      en="Thank you — your enquiry has been sent. We'll respond within one business day."
                      th="ขอบคุณครับ/ค่ะ — ส่งข้อความเรียบร้อยแล้ว เราจะตอบกลับภายใน 1 วันทำการ"
                    />
                  ) : (
                    <Bi
                      en="Thank you — your email app should open with your enquiry ready to send."
                      th="ขอบคุณครับ/ค่ะ — แอปอีเมลของคุณจะเปิดขึ้นพร้อมข้อความ"
                    />
                  )}
                </p>
              )}
            </form>
          </Reveal>
        </div>
      </div>
    </section>
  )
}

