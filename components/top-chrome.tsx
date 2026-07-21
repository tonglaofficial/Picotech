"use client"

import { useEffect, useState } from "react"
import Link from "next/link"
import Image from "next/image"
import { LangToggle } from "@/components/language"

/**
 * Logo + language toggle, docked to the top of the viewport. Slides away once
 * the user scrolls past the Home hero (or a short distance on subpages) so it
 * never follows the reader down the page. The fluid nav stays put.
 */
export function TopChrome() {
  const [hidden, setHidden] = useState(false)

  useEffect(() => {
    const onScroll = () => {
      const hero = document.querySelector('section[aria-roledescription="carousel"]')
      const limit = hero ? hero.getBoundingClientRect().height - 120 : 160
      setHidden(window.scrollY > limit)
    }
    onScroll()
    window.addEventListener("scroll", onScroll, { passive: true })
    return () => window.removeEventListener("scroll", onScroll)
  }, [])

  return (
    <div
      className={`fixed inset-x-0 top-0 z-50 h-0 transition-all duration-500 ${
        hidden ? "pointer-events-none -translate-y-6 opacity-0" : "translate-y-0 opacity-100"
      }`}
    >
      <Link href="/" aria-label="PicoTech — home" className="absolute left-6 top-1">
        <Image src="/logo.png" alt="" width={124} height={124} priority />
      </Link>
      <div className="absolute right-28 top-[41px]">
        <LangToggle />
      </div>
    </div>
  )
}
