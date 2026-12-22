"use client"

import { useCallback, useEffect, useRef, useState } from "react"
import Link from "next/link"
import { HeroPhotos } from "@/components/hero-photos"
import { Bi, L, useLang } from "@/components/language"
import { getHeroSlides, getSiteInfo } from "@/lib/content"
import { ChevronLeft, ChevronRight } from "lucide-react"

const INTERVAL_MS = 9000

// Which slide is mid-exit and which way the carousel is moving, bundled with
// the active index so all three update in the same commit — keeping this out
// of refs mutated inside the updater avoids desync under React's double-invoke
// of state updaters (e.g. two auto-advances landing close together left a
// slide's opacity and transform reflecting different transitions).
type CarouselState = { index: number; prevIndex: number; direction: 1 | -1 }

function moveTo(total: number, state: CarouselState, target: number): CarouselState {
  const normalized = ((target % total) + total) % total
  if (normalized === state.index) return state
  const forwardDist = (normalized - state.index + total) % total
  const backwardDist = (state.index - normalized + total) % total
  const direction = forwardDist <= backwardDist ? 1 : -1
  return { index: normalized, prevIndex: state.index, direction }
}

/** Home Widget — the hero carousel summarising the whole site, one slide per selling point. */
export function HeroCarousel() {
  const { t, tl } = useLang()
  const slides = getHeroSlides()
  const { heroVideo, companyName } = getSiteInfo()
  const [{ index, prevIndex, direction }, setCarousel] = useState<CarouselState>({
    index: 0,
    prevIndex: 0,
    direction: 1,
  })
  const timer = useRef<ReturnType<typeof setInterval> | null>(null)
  const reducedMotion = useRef(false)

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

  const go = useCallback(
    (next: number) => setCarousel((state) => moveTo(slides.length, state, next)),
    [slides.length]
  )

  // Endless loop: advance every INTERVAL_MS, wrapping from the last slide to the first.
  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return
    timer.current = setInterval(
      () => setCarousel((state) => moveTo(slides.length, state, state.index + 1)),
      INTERVAL_MS
    )
    return () => {
      if (timer.current) clearInterval(timer.current)
    }
  }, [slides.length])

  return (
    <section
      ref={sectionRef}
      aria-roledescription="carousel"
      aria-label={t("Highlights", "ไฮไลต์")}
      className="relative min-h-[112svh] overflow-hidden bg-gradient-to-br from-navy-950 via-navy-900 to-navy-800"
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
          {/* readability gradients: behind the text side + bottom-up */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 bg-gradient-to-r from-navy-950/90 md:bg-gradient-to-l via-navy-950/30 to-transparent"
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
        className="pointer-events-none absolute left-1/2 top-6 w-[900px] max-w-none -translate-x-1/2 md:left-auto md:right-0 md:translate-x-0"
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

      {/* Golden section: the company block fills the top 61.8% of the 112svh hero,
          the headline starts on that line. The photo shrinks on short screens so
          the button stays in reach. */}
      <div className="golden-column relative pb-12 pt-32 text-center md:min-h-[69.2svh] md:pt-28 md:[@media(max-height:820px)]:min-h-0 md:[@media(max-height:820px)]:pb-6 md:[@media(max-height:820px)]:pt-24">
        <HeroPhotos className="mx-auto w-full md:h-[clamp(120px,100svh-597px,303px)] md:w-auto md:max-w-full" />
        <p className="mt-5 font-heading text-lg font-semibold text-white md:text-[1.375rem]">
          <L text={companyName} />
        </p>
        <p className="mt-2 text-balance text-base text-slate-300">
          <Bi
            en="Founded in Bangkok in 2000, Pico Technology World began as a small team of engineers who believed that fire protection in Thailand deserved the same engineering rigour applied to any other critical building system."
            th="ก่อตั้งขึ้นในกรุงเทพฯ เมื่อปี 2543 พิโคเทคโนโลยีเวิลด์เริ่มต้นจากทีมวิศวกรกลุ่มเล็ก ๆ ที่เชื่อว่างานป้องกันอัคคีภัยในประเทศไทยสมควรได้รับความเข้มงวดทางวิศวกรรมเทียบเท่าระบบสำคัญอื่น ๆ ของอาคาร"
          />
        </p>
      </div>

      <div className="golden-column relative pb-16">
        <div className="grid grid-cols-1 text-center xl:-mx-7">
          {slides.map((s, i) => {
            const isActive = i === index
            const isLeaving = !isActive && i === prevIndex
            const dir = direction
            // Inactive slides rest on the side they'll enter from; the one
            // that just left drifts out the opposite way — so advancing
            // reads left-to-right and going back reverses it.
            const Title = i === 0 ? "h1" : "h2"
            const offsetX = isActive ? 0 : isLeaving ? -dir * 28 : dir * 28
            return (
              <div
                key={s.ctaHref}
                aria-hidden={!isActive}
                inert={!isActive}
                style={{ transform: `translate3d(${offsetX}px, 0, 0) scale(${isActive ? 1 : 0.97})` }}
                className={`min-w-0 [grid-area:1/1] transition-[opacity,transform] duration-[550ms] ease-[cubic-bezier(0.22,1,0.36,1)] ${
                  isActive ? "opacity-100" : "pointer-events-none opacity-0"
                }`}
              >
                <Title className="text-balance text-[1.625rem] font-bold leading-tight text-white md:text-4xl md:[@media(max-height:820px)]:text-[1.875rem]">
                  {tl(s.title)}
                </Title>
                <p className="mx-auto mt-3 max-w-[501px] text-balance text-base text-slate-300 md:text-lg">
                  <L text={s.body} />
                </p>

                <div className="mt-8 md:mt-6 md:[@media(max-height:820px)]:mt-5">
                  <Link
                    href={s.ctaHref}
                    className="inline-flex min-h-12 min-w-[214px] cursor-pointer items-center justify-center rounded-full bg-brand-green-deep px-7 py-3 font-heading font-semibold text-white shadow-lg transition-all hover:bg-brand-green-dark active:scale-95"
                  >
                    <L text={s.ctaLabel} />
                  </Link>
                </div>
              </div>
            )
          })}
        </div>

        {/* controls */}
        <div className="relative mt-8 flex items-center justify-center gap-6">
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
