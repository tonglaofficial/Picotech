"use client"

import { useEffect, useRef, useState } from "react"
import { L } from "@/components/language"
import type { WorkflowStep } from "@/lib/content"

/**
 * Process Diagram — the site's selling point. A vertical step diagram whose
 * connector line draws itself and whose steps reveal one-by-one on scroll.
 * Steps come from the content data layer, so all four Workflows (and any
 * future one) share this single component.
 */
export function ProcessDiagram({ steps }: { steps: WorkflowStep[] }) {
  const ref = useRef<HTMLOListElement>(null)
  const [visible, setVisible] = useState(0)

  useEffect(() => {
    const el = ref.current
    if (!el) return
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      setVisible(steps.length)
      return
    }
    const items = Array.from(el.querySelectorAll("[data-step]"))
    const seen = new Set<number>()
    const io = new IntersectionObserver(
      (entries) => {
        for (const e of entries) {
          if (e.isIntersecting) {
            seen.add(Number((e.target as HTMLElement).dataset.step))
            io.unobserve(e.target)
          }
        }
        // reveal contiguously from the top so the line never skips ahead
        let count = 0
        while (seen.has(count)) count++
        setVisible((v) => Math.max(v, count))
      },
      { threshold: 0.4 }
    )
    items.forEach((i) => io.observe(i))
    return () => io.disconnect()
  }, [steps.length])

  return (
    <ol ref={ref} className="relative ml-5 md:ml-7">
      {/* connector line: grey track + red progress that grows step-by-step */}
      <span aria-hidden="true" className="absolute -left-px top-3 bottom-3 w-0.5 bg-slate-200" />
      <span
        aria-hidden="true"
        className="absolute -left-px top-3 w-0.5 origin-top bg-brand-green-deep transition-all duration-700 ease-out"
        style={{
          height: `calc((100% - 24px) * ${steps.length > 1 ? Math.max(visible - 1, 0) / (steps.length - 1) : 1})`,
        }}
      />
      {steps.map((s, i) => {
        const on = i < visible
        return (
          <li
            key={i}
            data-step={i}
            className={`relative pb-10 pl-10 transition-all duration-500 last:pb-0 ${
              on ? "translate-y-0 opacity-100" : "translate-y-4 opacity-0"
            }`}
            style={{ transitionDelay: `${(i % steps.length) * 60}ms` }}
          >
            {/* node */}
            <span
              className={`absolute -left-5 top-0 grid h-10 w-10 place-items-center rounded-full border-2 bg-white font-heading text-sm font-bold transition-colors duration-500 md:-left-6 md:h-12 md:w-12 ${
                on ? "border-brand-green-deep text-brand-green-deep" : "border-slate-300 text-slate-400"
              }`}
            >
              {String(i + 1).padStart(2, "0")}
            </span>
            <h3 className="pt-1.5 font-heading text-lg font-semibold text-navy-900 md:pt-2.5">
              <L text={s.title} />
            </h3>
            <p className="mt-1.5 max-w-xl text-slate-600">
              <L text={s.description} />
            </p>
          </li>
        )
      })}
    </ol>
  )
}
