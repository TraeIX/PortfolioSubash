/**
 * Site-wide SEO constants. Canonicals, Open Graph URLs, the sitemap and
 * robots.txt all derive from SITE_URL so one misconfiguration can't leak a
 * dev URL into production metadata.
 *
 * ⚠️ Set NEXT_PUBLIC_SITE_URL to the real production domain before deploying
 * (e.g. https://subashchaudhary.com). The fallback below is a placeholder so
 * the build works out of the box.
 */
const DEFAULT_SITE_URL = 'https://subashchaudhary.com';

export const SITE_URL = (process.env.NEXT_PUBLIC_SITE_URL || DEFAULT_SITE_URL).replace(/\/+$/, '');

export const SITE_NAME = 'Subash Chaudhary';
export const SITE_TITLE = 'Subash Chaudhary — IT Support Specialist & Web Developer';
export const SITE_DESCRIPTION =
  'IT Support Specialist & Web Developer based in Kathmandu, Nepal. Reliable systems, clear digital experiences.';

/** Public contact email — set NEXT_PUBLIC_CONTACT_EMAIL to your real address. */
export const SITE_EMAIL =
  process.env.NEXT_PUBLIC_CONTACT_EMAIL || 'subashchaudhary@example.com';

/** Default social-share image (the featured Selected Work visual). */
export const SITE_OG_IMAGE =
  'https://images.unsplash.com/photo-1551288049-bebda4e38f71?auto=format&fit=crop&q=80&w=1200';
