// Shared SEO helpers for every page.
//   - buildMetadata(): use it for `export const metadata` or inside `generateMetadata`
//   - articleJsonLd() / breadcrumbJsonLd(): structured data, render with <JsonLd data={...} />
//
// Next.js metadata can't be a React component, so this is a helper that returns the metadata
// object; <JsonLd> (components/seo/JsonLd.jsx) is the component part.

export const SITE_NAME = 'Revknew Media';
export const SITE_URL = (process.env.NEXT_PUBLIC_SITE_URL || 'http://localhost:3000').replace(
  /\/$/,
  '',
);

// Optional fallback social image (put a 1200x630 file in /public and set the path here).
const DEFAULT_IMAGE = null;

export const absoluteUrl = (path = '/') => new URL(path, SITE_URL).toString();

/**
 * @param {object}   options
 * @param {string}   options.title
 * @param {string}   [options.description]
 * @param {string}   [options.path]         canonical path, e.g. '/resources/blog' (no query string)
 * @param {string}   [options.image]        absolute URL or /path
 * @param {'website'|'article'} [options.type]
 * @param {string}   [options.publishedTime]  ISO date (articles)
 * @param {string}   [options.modifiedTime]   ISO date (articles)
 * @param {string[]} [options.authors]
 * @param {string[]} [options.tags]
 * @param {boolean}  [options.noIndex]
 */
export function buildMetadata({
  title,
  description,
  path = '/',
  image = DEFAULT_IMAGE,
  type = 'website',
  publishedTime,
  modifiedTime,
  authors,
  tags,
  noIndex = false,
}) {
  const url = absoluteUrl(path);
  const imageUrl = image ? absoluteUrl(image) : undefined;

  return {
    title,
    description,
    // The canonical never carries ?q= or ?page=, so search/pagination variants don't compete in Google.
    alternates: { canonical: url },
    openGraph: {
      title,
      description,
      url,
      siteName: SITE_NAME,
      type,
      images: imageUrl ? [{ url: imageUrl }] : undefined,
      ...(type === 'article' && {
        publishedTime,
        modifiedTime,
        authors: authors?.length ? authors : undefined,
        tags: tags?.length ? tags : undefined,
      }),
    },
    twitter: {
      card: imageUrl ? 'summary_large_image' : 'summary',
      title,
      description,
      images: imageUrl ? [imageUrl] : undefined,
    },
    ...(noIndex && { robots: { index: false, follow: false } }),
  };
}

export function breadcrumbJsonLd(items) {
  return {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: items.map((item, index) => ({
      '@type': 'ListItem',
      position: index + 1,
      name: item.name,
      item: absoluteUrl(item.path),
    })),
  };
}

export function articleJsonLd({
  title,
  description,
  path,
  image,
  publishedAt,
  updatedAt,
  authorName,
  tags,
}) {
  return {
    '@context': 'https://schema.org',
    '@type': 'Article',
    headline: title,
    description,
    mainEntityOfPage: absoluteUrl(path),
    image: image ? [absoluteUrl(image)] : undefined,
    datePublished: publishedAt ?? undefined,
    dateModified: updatedAt ?? publishedAt ?? undefined,
    keywords: tags?.length ? tags.join(', ') : undefined,
    author: authorName ? { '@type': 'Person', name: authorName } : undefined,
    publisher: { '@type': 'Organization', name: SITE_NAME, url: SITE_URL },
  };
}
