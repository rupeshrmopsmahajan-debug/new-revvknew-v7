// import { notFound } from 'next/navigation';
// import { Suspense } from 'react';
// import { Loader } from '../ui/Loader';
// import { JsonLd } from '@/components/resourcePages/JsonLd';
// import { buildMetadata, breadcrumbJsonLd } from '@/lib/seo';
// import { defaultLocale, locales } from './locale';
// import { toRouteSegment } from './page-types';
// import { getPage, getSlugs } from './servicePages';
// import { ServicePageView } from './ServicePageView';

// export function createServicePage(type) {
//   const segment = toRouteSegment(type);

//   async function generateStaticParams() {
//     const slugs = await getSlugs(type);
//     return locales.flatMap((locale) => slugs.map((slug) => ({ locale, slug })));
//   }

//   async function generateMetadata({ params }) {
//     const { locale, slug } = await params;
//     const page = await getPage(type, slug, locale);
//     if (!page) return {};

//     const seo = page.seo && typeof page.seo === 'object' ? page.seo : {};
//     const path = locale === defaultLocale ? `/${segment}/${slug}` : `/${locale}/${segment}/${slug}`;

//     return buildMetadata({
//       title: seo.title ?? page.title,
//       description: seo.description,
//       path,
//       image: seo.image,
//       type: 'website',
//       tags: Array.isArray(seo.keywords) ? seo.keywords : undefined,
//       noIndex: Boolean(seo.noIndex),
//     });
//   }

//   async function Content({ params }) {
//     const { locale, slug } = await params;
//     const page = await getPage(type, slug, locale);
//     if (!page) notFound();

//     const basePrefix = locale === defaultLocale ? '' : `/${locale}`;
//     const breadcrumbs = breadcrumbJsonLd([
//       { name: 'Home', path: `${basePrefix}/` },
//       { name: segment, path: `${basePrefix}/${segment}` },
//       { name: page.title, path: `${basePrefix}/${segment}/${slug}` },
//     ]);

//     return (
//       <>
//         <JsonLd data={breadcrumbs} />
//         <ServicePageView page={page} />
//       </>
//     );
//   }

//   function Page({ params }) {
//     return (
//       <Suspense fallback={<Loader />}>
//         <Content params={params} />
//       </Suspense>
//     );
//   }

//   return { generateStaticParams, generateMetadata, Page };
// }
import { notFound } from 'next/navigation';
import { Suspense } from 'react';
import { Loader } from '../ui/Loader';
import { JsonLd } from '@/components/resourcePages/JsonLd';
import { buildMetadata, breadcrumbJsonLd } from '@/lib/seo';
import { defaultLocale, locales } from './locale';
import { toRouteSegment } from './page-types';
import { getPage, getSlugs } from './servicePages';
import { ServicePageView } from './ServicePageView';

// Cache Components requires at least one param at build time.
// This slug never exists in the DB, so it always resolves to a 404.
const PLACEHOLDER_SLUG = '__placeholder__';

export function createServicePage(type) {
  const segment = toRouteSegment(type);

  async function generateStaticParams() {
    const slugs = await getSlugs(type);
    const effectiveSlugs = slugs.length > 0 ? slugs : [PLACEHOLDER_SLUG];
    return locales.flatMap((locale) =>
      effectiveSlugs.map((slug) => ({ locale, slug })),
    );
  }

  async function generateMetadata({ params }) {
    const { locale, slug } = await params;
    if (slug === PLACEHOLDER_SLUG) return buildMetadata({ title: 'Not found', noIndex: true });

    const page = await getPage(type, slug, locale);
    if (!page) return buildMetadata({ title: 'Not found', noIndex: true });

    const seo = page.seo && typeof page.seo === 'object' ? page.seo : {};
    const path = locale === defaultLocale ? `/${segment}/${slug}` : `/${locale}/${segment}/${slug}`;

    return buildMetadata({
      title: seo.title ?? page.title,
      description: seo.description,
      path,
      image: seo.image,
      type: 'website',
      tags: Array.isArray(seo.keywords) ? seo.keywords : undefined,
      noIndex: Boolean(seo.noIndex),
    });
  }

  async function Content({ params }) {
    const { locale, slug } = await params;
    if (slug === PLACEHOLDER_SLUG) notFound();

    const page = await getPage(type, slug, locale);
    if (!page) notFound();

    const basePrefix = locale === defaultLocale ? '' : `/${locale}`;
    const breadcrumbs = breadcrumbJsonLd([
      { name: 'Home', path: `${basePrefix}/` },
      { name: segment, path: `${basePrefix}/${segment}` },
      { name: page.title, path: `${basePrefix}/${segment}/${slug}` },
    ]);

    return (
      <>
        <JsonLd data={breadcrumbs} />
        <ServicePageView page={page} />
      </>
    );
  }

  function Page({ params }) {
    return (
      <Suspense fallback={<Loader />}>
        <Content params={params} />
      </Suspense>
    );
  }

  return { generateStaticParams, generateMetadata, Page };
}