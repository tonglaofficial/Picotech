/**
 * Content accessor layer — the only entry point pages/components may use.
 *
 * Never import the data files directly from UI code. When the future CMS
 * lands (plan Phase 5), only the function bodies here change from static
 * imports to fetches.
 */
import { workflows } from "./workflows"
import { jobs } from "./jobs"
import {
  companyFacts,
  isoCertificates,
  isoScope,
  milestones,
  mission,
  referenceGroups,
  referenceProjects,
} from "./company"
import { heroPhotos, heroSlides, siteInfo, stats } from "./site"

export type * from "./types"

export function getWorkflows() {
  return workflows
}

export function getJobs() {
  return jobs
}

export function getSiteInfo() {
  return siteInfo
}

export function getStats() {
  return stats
}

export function getHeroSlides() {
  return heroSlides
}

export function getHeroPhotos() {
  return heroPhotos
}

/** Facts taken from the Company Profile. */
export function getCompanyProfile() {
  return { companyFacts, isoCertificates, isoScope, milestones, mission, referenceGroups, referenceProjects }
}
