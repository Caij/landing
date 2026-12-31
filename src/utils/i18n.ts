import en from '../../public/locales/en/translation.json';
import zh from '../../public/locales/zh/translation.json';

export type Locale = 'en' | 'zh';

const translations = { en, zh } satisfies Record<Locale, typeof en>;
export const supportedLocales = Object.keys(translations);
export const localePreferenceKey = 'preferredLocale';

export function getLocale(url: URL): Locale {
  return url.pathname.split('/')[1] === 'zh' ? 'zh' : 'en';
}

export function getI18n(url: URL) {
  const locale = getLocale(url);
  const alternate: Locale = locale === 'zh' ? 'en' : 'zh';
  return { locale, alternate, t: translations[locale] };
}

export function localizePath(pathname: string, locale: Locale): string {
  const path = pathname.replace(/^\/zh(?=\/|$)/, '') || '/';
  return locale === 'zh' ? '/zh' + path : path;
}

export function format(template: string, values: Record<string, number | string>): string {
  return template.replace(/{{(\w+)}}/g, (match, key) => String(values[key] ?? match));
}
