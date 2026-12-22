import { L } from "@/components/language"
import type { Localized } from "@/lib/content/types"

/**
 * Compact title for the inner pages: no photo, no button, so each page opens
 * straight on its content. The photo hero belongs to Home only.
 */
export function PageTitle({
  title,
  body,
  tone = "light",
  className = "max-w-6xl",
}: {
  title: Localized
  body: Localized
  /** "dark" sits on the navy background of the section below it. */
  tone?: "light" | "dark"
  /** Container width, to line up with the page's content. */
  className?: string
}) {
  const dark = tone === "dark"
  return (
    <div className={dark ? "bg-navy-950 text-center" : ""}>
      <div className={`mx-auto px-6 pt-36 md:pt-32 ${className}`}>
        <h1
          className={`text-balance text-3xl font-bold leading-snug md:text-4xl ${dark ? "text-white" : "text-navy-900"}`}
        >
          <L text={title} />
        </h1>
        <p className={`mt-3 max-w-2xl text-balance md:text-lg ${dark ? "mx-auto text-slate-300" : "text-slate-600"}`}>
          <L text={body} />
        </p>
      </div>
    </div>
  )
}
