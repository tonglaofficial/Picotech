"use client"

import { useEffect, useState } from "react"
import Image from "next/image"
import Link from "next/link"
import { usePathname } from "next/navigation"
import { LangToggle, useLang } from "@/components/language"

/** Phones use the short labels so all six links fit on one row. */
const pages: { href: string; en: string; th: string; shortEn?: string; shortTh?: string }[] = [
  { href: "/", en: "Home", th: "หน้าแรก" },
  { href: "/services", en: "Our Services", th: "บริการของเรา", shortEn: "Services", shortTh: "บริการ" },
  { href: "/company", en: "Company", th: "บริษัทของเรา", shortTh: "บริษัท" },
  { href: "/qhse", en: "QHSE", th: "QHSE" },
  { href: "/careers", en: "Careers", th: "ร่วมงานกับเรา", shortTh: "ร่วมงาน" },
  { href: "/contact", en: "Contact", th: "ติดต่อเรา", shortTh: "ติดต่อ" },
]

/**
 * Fixed top bar: logo, horizontal page links, language toggle. The current page
 * is marked by text opacity alone. Transparent over the Home hero,
 * solid once scrolled and on every other page. On phones the links take their own row under the logo.
 */
export function SiteHeader() {
  const { t } = useLang()
  const pathname = usePathname()
  const [scrolled, setScrolled] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40)
    onScroll()
    window.addEventListener("scroll", onScroll, { passive: true })
    return () => window.removeEventListener("scroll", onScroll)
  }, [])

  const overHero = pathname === "/" && !scrolled

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-colors duration-300 ${
        overHero ? "bg-gradient-to-b from-navy-950/70 to-transparent text-white" : "bg-cream/95 text-navy-900 shadow-sm backdrop-blur"
      }`}
    >
      <div className="flex flex-wrap items-center justify-between px-4 pt-1.5 md:h-[88px] md:flex-nowrap md:pt-0 md:gap-3 md:pl-6 md:pr-5">
        {/* Over the Home hero on wide screens the logo hangs below the bar at its full size
            (165px at 1440), then shrinks into the bar on scroll. */}
        <Link href="/" className="relative block h-[60px] w-[60px] shrink-0 md:h-20 md:w-20" aria-label={t("Pico Technology World — home", "พิโคเทคโนโลยีเวิลด์ — หน้าแรก")}>
          <Image src="/logo-mark.png" alt="" width={165} height={165} priority className={`absolute left-0 top-0 h-full w-full max-w-none origin-top-left transition-[width,height,translate] duration-300 ${
              overHero ? "lg:h-[clamp(118px,11.46vw,165px)] lg:w-[clamp(118px,11.46vw,165px)] lg:translate-x-5 lg:translate-y-5" : ""
            }`} />
        </Link>
        <nav
          aria-label={t("Site navigation", "เมนูหลัก")}
          className="order-last -mx-4 w-[calc(100%+2rem)] overflow-x-auto md:order-none md:mx-0 md:ml-auto md:w-auto"
        >
          <ul className="mx-auto flex w-max px-2 md:px-0 lg:gap-4">
            {pages.map(({ href, en, th, shortEn, shortTh }) => {
              const active = pathname === href
              return (
                <li key={href}>
                  <Link
                    href={href}
                    aria-current={active ? "page" : undefined}
                    className={`flex min-h-11 items-center whitespace-nowrap px-1.5 font-heading text-[13px] max-[379px]:px-0.5 max-[379px]:text-xs font-semibold transition-opacity duration-200 hover:opacity-100 focus-visible:opacity-100 md:px-2 md:text-[15px] ${
                      active ? "opacity-100" : "opacity-65"
                    }`}
                  >
                    <span className="md:hidden">{t(shortEn ?? en, shortTh ?? th)}</span>
                    <span className="max-md:hidden">{t(en, th)}</span>
                  </Link>
                </li>
              )
            })}
          </ul>
        </nav>
        <LangToggle />
      </div>
    </header>
  )
}
