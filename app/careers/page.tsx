import type { Metadata } from "next"
import { Careers } from "@/components/sections/careers"

export const metadata: Metadata = {
  title: "Careers — Pico Technology World",
  description:
    "Open positions for engineers, technicians and fresh graduates at Pico Technology World, Bangkok.",
}

export default function CareersPage() {
  return <Careers />
}
