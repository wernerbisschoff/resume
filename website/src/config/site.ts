export const SITE = {
  name: 'Werner Bisschoff',
  site: 'https://werner.bisschoff.dev',
  base: '/',
  trailingSlash: false,
  googleSiteVerificationId: 'orcPxI47GSa-cRvY11tUe6iGg2IO_RPvnA1q95iEM3M',
};

export const METADATA = {
  title: { default: 'Werner Bisschoff — Software Engineer', template: '%s — Werner Bisschoff' },
  description:
    'Werner Bisschoff is a software engineer in Cape Town, South Africa, working across backend systems, embedded software and developer tooling.',
  robots: { index: true, follow: true },
  openGraph: {
    site_name: 'Werner Bisschoff',
    images: [
      {
        url: '/images/werner-bisschoff-software-engineer.webp',
        width: 1200,
        height: 1200,
        alt: 'Werner Bisschoff - Software Engineer',
      },
    ],
    type: 'website',
  },
  twitter: { handle: '@wbisschoffdev', site: '@wbisschoffdev', cardType: 'summary_large_image' },
};

export const I18N = { language: 'en', textDirection: 'ltr' };

export const APP_BLOG = {
  isEnabled: true,
  postsPerPage: 6,
  post: { isEnabled: true, permalink: '/notes/%slug%', robots: { index: true, follow: true } },
  list: { isEnabled: true, pathname: 'notes', robots: { index: true, follow: true } },
  category: { isEnabled: true, pathname: 'category', robots: { index: true, follow: true } },
  tag: { isEnabled: true, pathname: 'tag', robots: { index: false, follow: true } },
};

export const ANALYTICS = { vendors: { googleAnalytics: { id: 'G-3Y4G3T4PXC', partytown: false } } };
