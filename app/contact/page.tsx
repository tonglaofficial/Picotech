import type { Metadata } from "next"
import { Contact } from "@/components/sections/contact"

export const metadata: Metadata = {
  title: "Contact — Pico Technology World",
  description:
    "Talk to a fire protection engineer. Address, phone, email and enquiry form — site surveys are always free.",
}

export default function ContactPage() {
  return (
    <main className="pt-16">
      <Contact />
    </main>
  )
}
