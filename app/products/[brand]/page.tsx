import type { Metadata } from "next"
import { notFound } from "next/navigation"
import { getPartner, getPartners } from "@/lib/content"
import { BrandDetail } from "@/components/sections/partners"

type Props = { params: Promise<{ brand: string }> }

export function generateStaticParams() {
  return getPartners().map((p) => ({ brand: p.slug }))
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { brand } = await params
  const partner = getPartner(brand)
  if (!partner) return {}
  return {
    title: `${partner.name} — Partner Brand | Pico Technology World`,
    description: partner.tagline.en,
  }
}

export default async function BrandPage({ params }: Props) {
  const { brand } = await params
  const partner = getPartner(brand)
  if (!partner) notFound()
  return <BrandDetail partner={partner} />
}
