"use client"

import { useCallback, useEffect, useRef, useState } from "react"
import Link from "next/link"
import { L, useLang } from "@/components/language"
import { getHeroSlides, getSiteInfo } from "@/lib/content"
import { ArrowRight, ChevronLeft, ChevronRight } from "lucide-react"

const INTERVAL_MS = 6000

/** Home Widget — the hero carousel summarising the whole site, one slide per selling point. */
export function HeroCarousel() {
  const { t } = useLang()
  const slides = getHeroSlides()
  const { heroVideo } = getSiteInfo()
  const [index, setIndex] = useState(0)
  const timer = useRef<ReturnType<typeof setInterval> | null>(null)
  const sectionRef = useRef<HTMLElement | null>(null)

  // Unique background videos across slides; each slide falls back to heroVideo.
  const videos = slides.reduce<NonNullable<typeof heroVideo>[]>((list, s) => {
    const v = s.video ?? heroVideo
    if (v && !list.some((x) => x.src === v.src)) list.push(v)
    return list
  }, [])
  const activeSrc = (slides[index].video ?? heroVideo)?.src

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      sectionRef.current?.querySelectorAll("video").forEach((v) => v.pause())
    }
  }, [])

  const go = useCallback(
    (next: number) => setIndex(((next % slides.length) + slides.length) % slides.length),
    [slides.length]
  )

  // Endless loop: advance every INTERVAL_MS, wrapping from the last slide to the first.
  useEffect(() => {
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches
    if (reduced) return
    timer.current = setInterval(() => setIndex((i) => (i + 1) % slides.length), INTERVAL_MS)
    return () => {
      if (timer.current) clearInterval(timer.current)
    }
  }, [slides.length])

  return (
    <section
      ref={sectionRef}
      aria-roledescription="carousel"
      aria-label={t("Highlights", "ไฮไลต์")}
      className="relative flex min-h-svh flex-col justify-center overflow-hidden bg-gradient-to-br from-navy-950 via-navy-900 to-navy-800"
    >
      {videos.length > 0 && (
        <>
          {/* per-slide looping footage at 60%, crossfading as the carousel moves */}
          {videos.map((v) => (
            <video
              key={v.src}
              aria-hidden="true"
              autoPlay
              muted
              loop
              playsInline
              poster={v.poster ?? undefined}
              className={`pointer-events-none absolute inset-0 h-full w-full object-cover transition-opacity duration-700 ${
                v.src === activeSrc ? "opacity-60" : "opacity-0"
              }`}
            >
              <source src={v.src} />
            </video>
          ))}
          {/* readability gradients: left edge + bottom-up */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 bg-gradient-to-r from-navy-950/90 via-navy-950/30 to-transparent"
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-x-0 bottom-0 h-2/3 bg-gradient-to-t from-navy-950/95 to-transparent"
          />
        </>
      )}

      {/* central ellipse glow — teal/dark-green, gaussian-blurred */}
      <svg
        aria-hidden="true"
        viewBox="0 0 900 320"
        className="pointer-events-none absolute left-1/2 top-6 w-[900px] max-w-none -translate-x-1/2"
      >
        <defs>
          <filter id="hero-glow" x="-50%" y="-50%" width="200%" height="200%">
            <feGaussianBlur stdDeviation="25" />
          </filter>
        </defs>
        <ellipse cx="450" cy="150" rx="360" ry="85" fill="#2DD4BF" opacity="0.22" filter="url(#hero-glow)" />
        <ellipse cx="450" cy="165" rx="250" ry="60" fill="#15803D" opacity="0.25" filter="url(#hero-glow)" />
      </svg>

      {/* vertical grid lines at 25 / 50 / 75% (desktop) */}
      <div aria-hidden="true" className="pointer-events-none absolute inset-y-0 left-1/4 hidden w-px bg-white/10 md:block" />
      <div aria-hidden="true" className="pointer-events-none absolute inset-y-0 left-1/2 hidden w-px bg-white/10 md:block" />
      <div aria-hidden="true" className="pointer-events-none absolute inset-y-0 left-3/4 hidden w-px bg-white/10 md:block" />

      {/* blueprint grid */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 opacity-40 [background-image:linear-gradient(rgba(255,255,255,.05)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,.05)_1px,transparent_1px)] [background-size:56px_56px] [mask-image:radial-gradient(800px_500px_at_50%_40%,#000_30%,transparent_75%)]"
      />

      {/* full-bleed liquid glass — frosts the whole video like a filter */}
      <div
        aria-hidden="true"
        className="liquid-glass pointer-events-none absolute inset-0 backdrop-blur-[4px]"
      />

      <div className="relative mx-auto w-full max-w-5xl px-6 py-24 text-center">

        {slides.map((s, i) => (
          <div
            key={s.ctaHref}
            aria-hidden={i !== index}
            className={`transition-all duration-700 ${
              i === index
                ? "relative translate-y-0 opacity-100"
                : "pointer-events-none absolute inset-x-6 top-24 translate-y-4 opacity-0"
            }`}
          >
            <p className="mb-5 inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/5 px-4 py-1.5 text-sm font-semibold text-slate-200">
              <span className="h-2 w-2 animate-pulse rounded-full bg-brand-green" />
              <L text={s.eyebrow} />
            </p>
            <h1 className="mx-auto max-w-4xl text-4xl font-bold leading-tight text-white md:text-6xl">
              <L text={s.title} />
            </h1>
            <p className="mx-auto mt-6 max-w-2xl text-lg text-slate-300">
              <L text={s.body} />
            </p>
            <div className="mt-8">
              <Link
                href={s.ctaHref}
                className="inline-flex min-h-12 cursor-pointer items-center gap-2 rounded-md bg-brand-green-deep px-7 py-3 font-heading font-semibold text-white shadow-lg transition-all hover:bg-brand-green-dark active:scale-95"
              >
                <L text={s.ctaLabel} />
                <ArrowRight size={18} strokeWidth={2} />
              </Link>
            </div>
          </div>
        ))}

        {/* controls */}
        <div className="mt-14 flex items-center justify-center gap-6">
          <button
            type="button"
            aria-label={t("Previous slide", "สไลด์ก่อนหน้า")}
            onClick={() => go(index - 1)}
            className="grid h-11 w-11 cursor-pointer place-items-center rounded-full border border-white/25 text-white transition-all hover:border-white hover:bg-white/10 active:scale-95"
          >
            <ChevronLeft size={20} />
          </button>
          <div className="flex gap-2.5" role="tablist" aria-label={t("Slides", "สไลด์")}>
            {slides.map((s, i) => (
              <button
                key={s.ctaHref}
                type="button"
                role="tab"
                aria-selected={i === index}
                aria-label={t(`Slide ${i + 1}`, `สไลด์ที่ ${i + 1}`)}
                onClick={() => go(i)}
                className={`h-2.5 cursor-pointer rounded-full transition-all ${
                  i === index ? "w-8 bg-brand-sky" : "w-2.5 bg-white/30 hover:bg-white/60"
                }`}
              />
            ))}
          </div>
          <button
            type="button"
            aria-label={t("Next slide", "สไลด์ถัดไป")}
            onClick={() => go(index + 1)}
            className="grid h-11 w-11 cursor-pointer place-items-center rounded-full border border-white/25 text-white transition-all hover:border-white hover:bg-white/10 active:scale-95"
          >
            <ChevronRight size={20} />
          </button>
        </div>
      </div>
    </section>
  )
}
