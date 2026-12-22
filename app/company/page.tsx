import type { Metadata } from "next"
import { PageTitle } from "@/components/page-title"
import { About } from "@/components/sections/about"
import { Team } from "@/components/sections/team"
import { Projects } from "@/components/sections/projects"

export const metadata: Metadata = {
  title: "Our Company — Pico Technology World",
  description:
    "The story, team and track record of Pico Technology World — fire protection engineering in Thailand since 2000.",
}

export default function CompanyPage() {
  return (
    <main>
      <PageTitle
        title={{ en: "Engineering trust since 2000", th: "วิศวกรรมที่ไว้วางใจได้ ตั้งแต่ปี 2543" }}
        body={{
          en: "Fire protection engineering company based in Bangkok, protecting lives and assets across Thailand since 2000.",
          th: "บริษัทวิศวกรรมระบบป้องกันอัคคีภัยในกรุงเทพฯ ปกป้องชีวิตและทรัพย์สินทั่วประเทศไทยตั้งแต่ปี 2543",
        }}
      />
      <About />
      <Team />
      <Projects />
    </main>
  )
}
