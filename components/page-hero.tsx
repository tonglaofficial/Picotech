import Image from "next/image"
import Link from "next/link"
import { L } from "@/components/language"
import type { Localized } from "@/lib/content/types"

/**
 * Photo hero for the inner pages, on the same golden-section grid as Home:
 * copy starts 61.8% across and 61.8% down.
 */
export function PageHero({
  image,
  title,
  body,
  ctaLabel,
  ctaHref,
}: {
  image: string
  title: Localized
  body: Localized
  ctaLabel: Localized
  ctaHref: string
}) {
  return (
    <section className="relative flex min-h-[min(84svh,760px)] flex-col overflow-hidden bg-navy-950">
      <Image src={image} alt="" fill priority sizes="100vw" className="object-cover" />
      <div
        aria-hidden="true"
        className="absolute inset-0 bg-gradient-to-l from-navy-950/90 via-navy-950/30 to-transparent"
      />
      <div
        aria-hidden="true"
        className="absolute inset-x-0 bottom-0 h-2/3 bg-gradient-to-t from-navy-950/95 to-transparent"
      />
      <div aria-hidden="true" className="h-[min(51.9svh,470px)] shrink-0" />
      <div className="golden-column relative pb-14 text-center">
        <h1 className="text-balance text-[1.625rem] font-bold leading-snug text-white md:text-[2rem] xl:-mx-7">
          <L text={title} />
        </h1>
        <p className="mt-3 text-balance text-base text-slate-300 md:text-lg">
          <L text={body} />
        </p>
        <Link
          href={ctaHref}
          className="mt-8 inline-flex min-h-12 min-w-[214px] items-center justify-center rounded-full bg-brand-green-deep px-7 py-3 font-heading font-semibold text-white shadow-lg transition-all hover:bg-brand-green-dark active:scale-95"
        >
          <L text={ctaLabel} />
        </Link>
      </div>
    </section>
  )
}
