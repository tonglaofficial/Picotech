/** Public origin of the production site; follows the domain set in Vercel. */
export const siteUrl = `https://${
  process.env.VERCEL_PROJECT_PRODUCTION_URL ?? "picotech-three.vercel.app"
}`
