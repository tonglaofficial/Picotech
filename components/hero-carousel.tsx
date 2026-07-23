"use client"

import { useCallback, useEffect, useRef, useState } from "react"
import Link from "next/link"
import { Bi, L, useLang } from "@/components/language"
import { FitHeading } from "@/components/fit-heading"
import { getHeroSlides, getSiteInfo, getStats } from "@/lib/content"
import { ArrowRight, Award, Building2, ChevronDown, ChevronLeft, ChevronRight, ShieldCheck } from "lucide-react"

const statIcons = [Award, Building2, ShieldCheck] as const

const INTERVAL_MS = 6000

/** Home Widget — the hero carousel summarising the whole site, one slide per selling point. */
export function HeroCarousel() {
  const { t, tl } = useLang()
  const slides = getHeroSlides()
  const { heroVideo } = getSiteInfo()
  // Three headline stats for the card's proof row — years, projects, emergency coverage.
  const allStats = getStats()
  const cardStats = [allStats[0], allStats[1], allStats[3]]
  const [index, setIndex] = useState(0)
  const timer = useRef<ReturnType<typeof setInterval> | null>(null)
  const reducedMotion = useRef(false)
  // Which slide is mid-exit and which way the carousel is moving, so the
  // incoming/outgoing pair can slide past each other instead of just fading
  // in place — read during render, written from `go`/`advance` below.
  const prevIndexRef = useRef(0)
  const directionRef = useRef<1 | -1>(1)

  // Unique background videos across slides; each slide falls back to heroVideo.
  const videos = slides.reduce<NonNullable<typeof heroVideo>[]>((list, s) => {
    const v = s.video ?? heroVideo
    if (v && !list.some((x) => x.src === v.src)) list.push(v)
    return list
  }, [])
  const activeSrc = (slides[index].video ?? heroVideo)?.src
  const sectionRef = useRef<HTMLElement | null>(null)

  useEffect(() => {
    reducedMotion.current = window.matchMedia("(prefers-reduced-motion: reduce)").matches
  }, [])

  // Single source of truth for play/pause. The `autoplay` HTML attribute is
  // deliberately never used here — mixing it with programmatic play()/pause()
  // on sibling videos races the browser's own async autoplay handling and
  // intermittently leaves the wrong clip playing (visible as a flicker to
  // the hidden slide's video on some loads).
  useEffect(() => {
    if (reducedMotion.current) return
    sectionRef.current?.querySelectorAll<HTMLVideoElement>("video[data-src]").forEach((v) => {
      if (v.dataset.src === activeSrc) v.play().catch(() => {})
      else v.pause()
    })
  }, [activeSrc])

  // Records which slide is leaving and which direction we're travelling,
  // then commits the new index — both refs are read synchronously by the
  // render that follows, so the transition always animates the correct way.
  const moveTo = useCallback(
    (total: number, current: number, target: number) => {
      const normalized = ((target % total) + total) % total
      if (normalized === current) return normalized
      prevIndexRef.current = current
      const forwardDist = (normalized - current + total) % total
      const backwardDist = (current - normalized + total) % total
      directionRef.current = forwardDist <= backwardDist ? 1 : -1
      return normalized
    },
    []
  )

  const go = useCallback(
    (next: number) => setIndex((current) => moveTo(slides.length, current, next)),
    [slides.length, moveTo]
  )

  // Endless loop: advance every INTERVAL_MS, wrapping from the last slide to the first.
  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return
    timer.current = setInterval(
      () => setIndex((current) => moveTo(slides.length, current, current + 1)),
      INTERVAL_MS
    )
    return () => {
      if (timer.current) clearInterval(timer.current)
    }
  }, [slides.length, moveTo])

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
          {videos.map((v) => {
            const active = v.src === activeSrc
            return (
              <video
                key={v.src}
                data-src={v.src}
                aria-hidden="true"
                muted
                loop
                playsInline
                preload="auto"
                poster={v.poster ?? undefined}
                className={`pointer-events-none absolute inset-0 h-full w-full object-cover transition-opacity duration-700 ${
                  active ? "opacity-60" : "opacity-0"
                }`}
              >
                <source src={v.src} />
              </video>
            )
          })}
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

      {/* full-screen liquid glass — lighter than the card's blur, adds background
          depth and smooths over compression/loop seams in the footage */}
      <div
        aria-hidden="true"
        className="liquid-glass pointer-events-none absolute inset-0 backdrop-blur-[6px]"
      />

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

      {/* blueprint grid */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 opacity-40 [background-image:linear-gradient(rgba(255,255,255,.05)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,.05)_1px,transparent_1px)] [background-size:56px_56px] [mask-image:radial-gradient(800px_500px_at_50%_40%,#000_30%,transparent_75%)]"
      />

      <div className="relative mx-auto w-full max-w-5xl px-6 py-24">
        {/* content sits directly on the background liquid-glass layer — no front frame */}
        <div className="mx-auto grid max-w-2xl px-7 py-10 text-center md:px-12 md:py-12">
          {slides.map((s, i) => {
            const isActive = i === index
            const isLeaving = !isActive && i === prevIndexRef.current
            const dir = directionRef.current
            // Inactive slides rest on the side they'll enter from; the one
            // that just left drifts out the opposite way — so advancing
            // reads left-to-right and going back reverses it.
            const offsetX = isActive ? 0 : isLeaving ? -dir * 28 : dir * 28
            return (
              <div
                key={s.ctaHref}
                aria-hidden={!isActive}
                style={{ transform: `translate3d(${offsetX}px, 0, 0) scale(${isActive ? 1 : 0.97})` }}
                className={`min-w-0 [grid-area:1/1] transition-[opacity,transform] duration-[550ms] ease-[cubic-bezier(0.22,1,0.36,1)] ${
                  isActive ? "opacity-100" : "pointer-events-none opacity-0"
                }`}
              >
                <p className="mb-5 inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/10 px-4 py-1.5 text-sm font-semibold text-slate-200">
                  <span className="h-2 w-2 animate-pulse rounded-full bg-brand-green" />
                  <L text={s.eyebrow} />
                </p>
                <FitHeading
                  text={tl(s.title)}
                  className="mx-auto max-w-full font-bold leading-tight text-white text-[clamp(1.4rem,3.6vw,3rem)]"
                />
                <p className="mx-auto mt-4 max-w-lg text-base text-slate-300 md:text-lg">
                  <L text={s.body} />
                </p>

                {/* proof row — years, projects, emergency coverage */}
                <div className="mt-6 flex flex-wrap items-center justify-center gap-x-4 gap-y-1.5 text-sm text-slate-300">
                  {cardStats.map((stat, si) => {
                    const Icon = statIcons[si]
                    return (
                      <span key={stat.label.en} className="inline-flex items-center gap-1.5">
                        {si > 0 && <span aria-hidden="true" className="text-slate-500">·</span>}
                        <Icon size={15} strokeWidth={2} className="text-brand-sky" />
                        <span className="font-heading font-semibold text-white">
                          {stat.to}
                          {stat.suffix}
                        </span>
                        <L text={stat.label} />
                      </span>
                    )
                  })}
                </div>

                <div className="mt-7">
                  <Link
                    href={s.ctaHref}
                    className="inline-flex min-h-12 cursor-pointer items-center gap-2 rounded-full bg-brand-green-deep px-7 py-3 font-heading font-semibold text-white shadow-lg transition-all hover:bg-brand-green-dark active:scale-95"
                  >
                    <L text={s.ctaLabel} />
                    <ArrowRight size={18} strokeWidth={2} />
                  </Link>
                </div>
                <p className="mt-3 text-xs text-slate-400">
                  <Bi
                    en="No cost to enquire · we respond within one business day"
                    th="ไม่มีค่าใช้จ่าย · ทีมงานติดต่อกลับภายใน 1 วันทำการ"
                  />
                </p>
              </div>
            )
          })}
        </div>

        {/* controls */}
        <div className="relative mt-10 flex items-center justify-center gap-6">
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

        {/* scroll cue */}
        <div className="mt-10 flex flex-col items-center gap-1 text-slate-400">
          <ChevronDown size={18} className="animate-bounce" />
          <span className="text-xs">
            <Bi en="Scroll for more" th="เลื่อนดูเพิ่มเติม" />
          </span>
        </div>
      </div>
    </section>
  )
}
