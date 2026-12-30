import type { Locale } from '../i18n/home';

export const SITE_URL = 'https://yassinlokhat.com/';

/** Relative prefix from a generated page to the site root: './' at the root, '../' under fr/. */
export const rootPrefix = (lang: Locale) => (lang === 'fr' ? '../' : './');

/** Absolute URL of a page, such as pageUrl('fr', 'origami.html'). The homepage path is ''. */
export const pageUrl = (lang: Locale, path: string) => `${SITE_URL}${lang === 'fr' ? 'fr/' : ''}${path}`;

/** Relative link to the same page in the other language. */
export const switchHref = (lang: Locale, path: string) => (lang === 'fr' ? `../${path}` : `./fr/${path}`);
