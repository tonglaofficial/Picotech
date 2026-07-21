import type { Metadata } from "next"
import { ServiceWorkflows } from "@/components/sections/service-workflows"

export const metadata: Metadata = {
  title: "Our Services — Pico Technology World",
  description:
    "Fire system design, installation and preventive maintenance — with the full step-by-step process for each workflow, from first survey to handover.",
}

export default function ServicesPage() {
  return <ServiceWorkflows />
}
