import { unstable_noStore as noStore } from 'next/cache';

/**
 * Images are built on GitHub Actions, where the database is not reachable.
 * When a page's data query fails during `next build`, mark the page as rendered
 * per request instead of freezing an empty list into the build output.
 */
export function noCacheIfBuildWithoutDb() {
  // BUILD_WITHOUT_DB is set only in the Dockerfile's build stage
  if (process.env.BUILD_WITHOUT_DB === '1') noStore();
}
