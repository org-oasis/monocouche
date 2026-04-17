import { ui, defaultLang, rtlLangs, type Lang, type TranslationKey } from "./ui";

export function getLangFromUrl(url: URL): Lang {
  const [, maybeLang] = url.pathname.split("/");
  if (maybeLang && maybeLang in ui) return maybeLang as Lang;
  return defaultLang;
}

export function useTranslations(lang: Lang) {
  return function t(key: TranslationKey): string {
    return ui[lang][key] ?? ui[defaultLang][key];
  };
}

export function isRtl(lang: Lang): boolean {
  return rtlLangs.includes(lang);
}

export function getDir(lang: Lang): "ltr" | "rtl" {
  return isRtl(lang) ? "rtl" : "ltr";
}

export function localizedUrl(path: string, lang: Lang): string {
  const clean = path.startsWith("/") ? path : `/${path}`;
  if (lang === defaultLang) return clean === "/" ? "/" : clean;
  return clean === "/" ? `/${lang}/` : `/${lang}${clean}`;
}

export function swapLangInPath(currentPath: string, target: Lang): string {
  const segments = currentPath.split("/").filter(Boolean);
  const first = segments[0];

  const isCurrentLocalePrefixed = first && first in ui;
  const rest = isCurrentLocalePrefixed ? segments.slice(1) : segments;
  const subPath = rest.length ? `/${rest.join("/")}` : "/";

  if (target === defaultLang) return subPath;
  return subPath === "/" ? `/${target}/` : `/${target}${subPath}`;
}
