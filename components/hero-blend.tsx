"use client"

import { useEffect, useRef } from "react"

const FRAME_MS = 66
/** Canvas pixels per CSS pixel; the result is blurred, so a tiny canvas is enough. */
const SCALE = 0.12
/** The canvas hangs over the hero edges by this much so the blur has no pale rim. */
const BLEED = 32

/**
 * Soft copy of the playing hero clip that carries the footage on behind the copy.
 * Wide screens continue it as a mirror image, so it meets the sharp clip without a
 * seam; phones spread one frame over the whole hero.
 */
export function HeroBlend({ activeSrc }: { activeSrc: string | undefined }) {
  const ref = useRef<HTMLCanvasElement | null>(null)

  useEffect(() => {
    const canvas = ref.current
    const section = canvas?.closest("section")
    const box = section?.querySelector<HTMLElement>(".hero-footage")
    const video = [...(box?.querySelectorAll("video") ?? [])].find((v) => v.dataset.src === activeSrc)
    const ctx = canvas?.getContext("2d")
    if (!canvas || !section || !box || !video || !ctx) return

    const draw = (alpha: number) => {
      if (video.readyState < 2) return
      const w = Math.round((section.clientWidth + BLEED * 2) * SCALE)
      const h = Math.round((section.clientHeight + BLEED * 2) * SCALE)
      if (canvas.width !== w || canvas.height !== h) {
        canvas.width = w
        canvas.height = h
      }
      const wide = window.matchMedia("(min-width: 768px)").matches
      const dw = wide ? box.clientWidth : section.clientWidth
      const dh = section.clientHeight
      // same crop as object-fit: cover
      const zoom = Math.max(dw / video.videoWidth, dh / video.videoHeight)
      const sw = dw / zoom
      const sh = dh / zoom
      const sx = (video.videoWidth - sw) / 2
      const sy = (video.videoHeight - sh) / 2
      // alpha below 1 leaves some of the last frame, which softens cuts and slide changes
      ctx.globalAlpha = alpha
      ctx.setTransform(SCALE, 0, 0, SCALE, BLEED * SCALE, BLEED * SCALE)
      ctx.drawImage(video, sx, sy, sw, sh, 0, 0, dw, dh)
      if (wide) {
        ctx.setTransform(-SCALE, 0, 0, SCALE, (dw * 2 + BLEED) * SCALE, BLEED * SCALE)
        ctx.drawImage(video, sx, sy, sw, sh, 0, 0, dw, dh)
      }
    }

    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      const still = () => draw(1)
      still()
      video.addEventListener("loadeddata", still)
      return () => video.removeEventListener("loadeddata", still)
    }

    let visible = true
    const observer = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting
    })
    observer.observe(section)
    const timer = setInterval(() => {
      if (visible && !document.hidden) draw(0.3)
    }, FRAME_MS)
    return () => {
      observer.disconnect()
      clearInterval(timer)
    }
  }, [activeSrc])

  return (
    <canvas
      ref={ref}
      style={{ left: -BLEED, top: -BLEED, width: `calc(100% + ${BLEED * 2}px)`, height: `calc(100% + ${BLEED * 2}px)` }}
      className="absolute max-w-none blur-[14px] max-md:opacity-50"
    />
  )
}
