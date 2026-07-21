/**
 * Content types for the Picoweb data layer.
 *
 * CMS-migration constraints (see plan Phase 5):
 * - Everything here must stay JSON-serializable — no JSX, no functions, no components.
 * - Every entity has a stable `slug`/`id`; pages must never hardcode names.
 * - Images are referenced by URL/path strings only.
 * - Every human-readable field is a `Localized` pair.
 */

export type Localized = {
  en: string
  th: string
}

export type ProductLine = {
  name: Localized
  description: Localized
}

export type Partner = {
  slug: string
  /** Brand name as written by the brand itself — not localized. */
  name: string
  category: Localized
  tagline: Localized
  /** How Pico works with this brand — the "connection" story. */
  history: Localized
  productLines: ProductLine[]
  /** Path under /public or full URL. null = logo not provided yet. */
  logo: string | null
}

export type WorkflowStep = {
  title: Localized
  description: Localized
}

export type Workflow = {
  slug: string
  title: Localized
  summary: Localized
  steps: WorkflowStep[]
}

export type Job = {
  slug: string
  title: Localized
  type: Localized
  location: Localized
  freshGradFriendly: boolean
  summary: Localized
  requirements: Localized[]
}

export type Stat = {
  to: number
  suffix: string
  label: Localized
}

export type HeroSlide = {
  eyebrow: Localized
  title: Localized
  body: Localized
  ctaLabel: Localized
  ctaHref: string
  /** Background footage for this slide; falls back to SiteInfo.heroVideo when omitted. */
  video?: LoopVideo | null
}

export type SocialLink = {
  label: string
  href: string
}

export type LoopVideo = {
  /** Path under /public or full URL to a short, seamlessly-looping MP4/WebM. */
  src: string
  /** Poster image shown while the video loads. */
  poster: string | null
}

export type SiteInfo = {
  companyName: Localized
  address: Localized
  phone: Localized
  email: string
  hrEmail: string
  hours: Localized
  social: SocialLink[]
  /**
   * Web3Forms access key for the contact form.
   * Empty string = form falls back to a mailto: draft.
   */
  web3formsAccessKey: string
  /**
   * Looping footage of Pico crews at work for the Intro Overlay.
   * null = overlay falls back to the built-in animation.
   */
  introVideo: LoopVideo | null
  /**
   * Looping background video behind the Home Widget (hero carousel).
   * null = plain navy gradient background.
   */
  heroVideo: LoopVideo | null
}
