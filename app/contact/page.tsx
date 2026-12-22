import type { Metadata } from "next"
import { PageHero } from "@/components/page-hero"
import { Contact } from "@/components/sections/contact"

export const metadata: Metadata = {
  title: "Contact — Pico Technology World",
  description:
    "Talk to a fire protection engineer. Address, phone, email and enquiry form — site surveys are always free.",
}

export default function ContactPage() {
  return (
    <main>
      <PageHero
        image="/page-contact.jpg"
        title={{ en: "Talk to an engineer", th: "ปรึกษาวิศวกรของเรา" }}
        body={{
          en: "Tell us about your building or project. We'll respond within one business day — and site surveys are always free.",
          th: "เล่าให้เราฟังเกี่ยวกับอาคารหรือโครงการของคุณ เราจะตอบกลับภายใน 1 วันทำการ และการสำรวจหน้างานฟรีเสมอ",
        }}
        ctaLabel={{ en: "Request a Free Site Survey", th: "ขอสำรวจหน้างานฟรี" }}
        ctaHref="#enquiry"
      />
      <Contact />
    </main>
  )
}
