/**
 * Centralized Canonical URL utility for lake-maps.us
 * Strictly enforces self-referencing canonical URLs and prevents duplicate content.
 */

export const BASE_CANONICAL_DOMAIN = 'https://lake-maps.us';

/**
 * Normalizes a path string:
 * - strips extraneous query params & hash
 * - converts to lowercase
 * - ensures leading and trailing slash
 * - prevents duplicate slashes
 */
export function normalizePath(path: string): string {
  // Strip origin if accidentally passed
  let clean = path.replace(/^https?:\/\/[^/]+/i, '');
  
  // Strip query string and fragment
  clean = clean.split('?')[0].split('#')[0];
  
  // Convert to lowercase
  clean = clean.toLowerCase();
  
  // Remove consecutive slashes
  clean = clean.replace(/\/+/g, '/');
  
  // Ensure leading slash
  if (!clean.startsWith('/')) {
    clean = '/' + clean;
  }
  
  // Ensure trailing slash (canonical standard for lake-maps.us directory and pages)
  if (!clean.endsWith('/')) {
    clean = clean + '/';
  }
  
  return clean;
}

/**
 * Generates the absolute canonical URL for any site path.
 * Guaranteed never to point a lake or state page to the homepage.
 */
export function getCanonicalUrl(path: string): string {
  const normalized = normalizePath(path);
  if (normalized === '/') {
    return `${BASE_CANONICAL_DOMAIN}/`;
  }
  return `${BASE_CANONICAL_DOMAIN}${normalized}`;
}

/**
 * Validates that a canonical URL matches the intended page and is self-referencing.
 */
export function validateCanonical(currentPath: string, canonicalUrl: string): {
  isValid: boolean;
  isSelfReferencing: boolean;
  isHomepageLeak: boolean;
  error?: string;
} {
  const expectedCanonical = getCanonicalUrl(currentPath);
  const normalizedCurrent = normalizePath(currentPath);
  const isHomepage = normalizedCurrent === '/';
  
  const isSelfReferencing = canonicalUrl.toLowerCase() === expectedCanonical.toLowerCase();
  const isHomepageLeak = !isHomepage && (canonicalUrl === `${BASE_CANONICAL_DOMAIN}/` || canonicalUrl === BASE_CANONICAL_DOMAIN);
  
  if (isHomepageLeak) {
    return {
      isValid: false,
      isSelfReferencing: false,
      isHomepageLeak: true,
      error: `CRITICAL SEO ERROR: Non-homepage route "${currentPath}" points canonical to homepage "${canonicalUrl}". Every lake and state page must canonicalize to itself!`,
    };
  }
  
  if (!isSelfReferencing) {
    return {
      isValid: false,
      isSelfReferencing: false,
      isHomepageLeak: false,
      error: `Canonical mismatch: Expected "${expectedCanonical}", found "${canonicalUrl}"`,
    };
  }
  
  return {
    isValid: true,
    isSelfReferencing: true,
    isHomepageLeak: false,
  };
}
