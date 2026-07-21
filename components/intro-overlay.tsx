"use client"

import { useEffect, useState } from "react"
import { useLang } from "@/components/language"
import { getSiteInfo } from "@/lib/content"

const SEEN_KEY = "ptw-intro-seen"
/** How long the intro stays on screen before auto-cutting to Home. */
const INTRO_MS = 3500

/**
 * Intro Overlay — a clean, chrome-free burst of full-screen footage (or the
 * built-in animation until real footage exists) shown once per session on top
 * of the Home page, auto-dismissing after ~3.5s. Not a separate route, so SEO
 * and returning visitors are unaffected. Enter/Escape skips early; skipped
 * entirely under prefers-reduced-motion.
 */
export function IntroOverlay() {
  const { t } = useLang()
  const site = getSiteInfo()
  const [show, setShow] = useState(false)
  const [leaving, setLeaving] = useState(false)

  useEffect(() => {
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches
    if (!reduced && !sessionStorage.getItem(SEEN_KEY)) setShow(true)
  }, [])

  useEffect(() => {
    if (!show) return
    document.body.style.overflow = "hidden"
    const timer = setTimeout(dismiss, INTRO_MS)
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Enter" || e.key === "Escape") dismiss()
    }
    window.addEventListener("keydown", onKey)
    return () => {
      document.body.style.overflow = ""
      clearTimeout(timer)
      window.removeEventListener("keydown", onKey)
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [show])

  function dismiss() {
    sessionStorage.setItem(SEEN_KEY, "1")
    setLeaving(true)
    setTimeout(() => setShow(false), 650)
  }

  if (!show) return null

  return (
    <div
      role="dialog"
      aria-label={t("Welcome", "ยินดีต้อนรับ")}
      className={`fixed inset-0 z-[60] bg-navy-950 transition-opacity duration-700 ${
        leaving ? "pointer-events-none opacity-0" : "opacity-100"
      }`}
    >
      {site.introVideo ? (
        <video
          aria-hidden="true"
          autoPlay
          muted
          playsInline
          onEnded={dismiss}
          poster={site.introVideo.poster ?? undefined}
          className="pointer-events-none absolute inset-0 h-full w-full object-cover"
        >
          <source src={site.introVideo.src} />
        </video>
      ) : (
        /* blueprint grid backdrop (animation fallback until real footage exists) */
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 opacity-40 [background-image:linear-gradient(rgba(255,255,255,.05)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,.05)_1px,transparent_1px)] [background-size:56px_56px] [mask-image:radial-gradient(700px_450px_at_50%_45%,#000_30%,transparent_75%)]"
        />
      )}
    </div>
  )
}
