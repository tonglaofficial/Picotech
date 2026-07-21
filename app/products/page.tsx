import type { Metadata } from "next"
import { PartnersPage } from "@/components/sections/partners"

export const metadata: Metadata = {
  title: "Partner & Product — Pico Technology World",
  description:
    "Partner brands and the fire safety equipment we import, distribute, install and maintain — one network with Pico responsible at the centre.",
}

export default function ProductsPage() {
  return <PartnersPage />
}
