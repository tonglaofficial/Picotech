import { IntroOverlay } from "@/components/intro-overlay"
import { HeroCarousel } from "@/components/hero-carousel"
import { Stats } from "@/components/sections/hero"
import { CompanyProfile } from "@/components/sections/company-profile"
import {
  ServicesTeaser,
  PartnersTeaser,
  CompanyTeaser,
  CareersTeaser,
} from "@/components/sections/home-teasers"
import { ContactCta } from "@/components/sections/home-previews"

/**
 * Main page — one-scroll layout: highlights of every page in one continuous
 * scroll, each section linking out to its full page.
 */
export default function HomePage() {
  return (
    <main>
      <IntroOverlay />
      <HeroCarousel />
      <CompanyProfile />
      <ServicesTeaser />
      <PartnersTeaser />
      <Stats />
      <CompanyTeaser />
      <CareersTeaser />
      <ContactCta />
    </main>
  )
}
