"use client"

import { useLayoutEffect, useRef } from "react"

/**
 * Renders `text` as a single line that shrinks to fit its container's width.
 * Starts from the CSS `clamp()` size baked into `className` and only scales
 * down as far as needed (never up), stopping at `minScale` of that size —
 * used for hero headlines whose length varies per slide/language, so a short
 * title stays big while a long one auto-shrinks instead of wrapping.
 */
export function FitHeading({
  as: Tag = "h1",
  text,
  className = "",
  minScale = 0.55,
}: {
  as?: "h1" | "h2"
  text: string
  className?: string
  minScale?: number
}) {
  const ref = useRef<HTMLHeadingElement | null>(null)

  useLayoutEffect(() => {
    const el = ref.current
    if (!el) return

    const fit = () => {
      el.style.fontSize = ""
      const base = parseFloat(getComputedStyle(el).fontSize)
      let size = base
      while (el.scrollWidth > el.clientWidth + 1 && size > base * minScale) {
        size -= 1
        el.style.fontSize = `${size}px`
      }
    }

    fit()
    const ro = new ResizeObserver(fit)
    ro.observe(el)
    return () => ro.disconnect()
  }, [text, minScale])

  return (
    <Tag ref={ref as never} className={`block w-full whitespace-nowrap ${className}`}>
      {text}
    </Tag>
  )
}
