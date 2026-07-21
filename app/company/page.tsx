import type { Metadata } from "next"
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
    <main className="pt-16">
      <About />
      <Team />
      <Projects />
    </main>
  )
}
