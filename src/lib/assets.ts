/** Resolves a path under /public (e.g. "photos/saad.jpg") for any deploy base path. */
export const assetUrl = (path: string): string =>
  `${import.meta.env.BASE_URL}${path.replace(/^\//, '')}`
