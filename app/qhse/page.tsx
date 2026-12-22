import type { Metadata } from "next"
import { PageTitle } from "@/components/page-title"
import { Qhse } from "@/components/sections/qhse"

export const metadata: Metadata = {
  title: "QHSE — Pico Technology World",
  description:
    "Quality, health, safety and environment at Pico Technology World: ISO 9001:2015 and ISO 14001:2015 certificates and how we work.",
}

export default function QhsePage() {
  return (
    <main>
      <PageTitle
        title={{ en: "Quality, Health, Safety and Environment", th: "คุณภาพ อาชีว\u2060อนามัย ความ\u2060ปลอดภัย และสิ่งแวดล้อม" }}
        body={{
          en: "How we look after the quality of our work, our people and the environment.",
          th: "แนวทางดูแลคุณภาพงาน ทีม\u2060งาน และสิ่งแวดล้อมของเรา",
        }}
      />
      <Qhse />
    </main>
  )
}
