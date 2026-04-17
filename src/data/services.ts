import type { TranslationKey } from "~/i18n/ui";

export type ServiceKey = "facade" | "masonry" | "plaster";

export type ServiceMeta = {
  key: ServiceKey;
  slug: string;
  titleKey: TranslationKey;
  h1Key: TranslationKey;
  introKey: TranslationKey;
  benefits: ReadonlyArray<{ titleKey: TranslationKey; bodyKey: TranslationKey }>;
  faqKeys: ReadonlyArray<{ q: TranslationKey; a: TranslationKey }>;
};

export const services: readonly ServiceMeta[] = [
  {
    key: "facade",
    slug: "facade-monocouche",
    titleKey: "services.facade",
    h1Key: "srv.facade.h1",
    introKey: "srv.facade.intro",
    benefits: [
      { titleKey: "srv.facade.benefit1.title", bodyKey: "srv.facade.benefit1.body" },
      { titleKey: "srv.facade.benefit2.title", bodyKey: "srv.facade.benefit2.body" },
      { titleKey: "srv.facade.benefit3.title", bodyKey: "srv.facade.benefit3.body" },
      { titleKey: "srv.facade.benefit4.title", bodyKey: "srv.facade.benefit4.body" },
    ],
    faqKeys: [
      { q: "faq.q1", a: "faq.a1" },
      { q: "faq.q2", a: "faq.a2" },
      { q: "faq.q5", a: "faq.a5" },
      { q: "faq.q6", a: "faq.a6" },
    ],
  },
  {
    key: "masonry",
    slug: "maconnerie-chef-chantier",
    titleKey: "services.masonry",
    h1Key: "srv.masonry.h1",
    introKey: "srv.masonry.intro",
    benefits: [
      { titleKey: "srv.masonry.benefit1.title", bodyKey: "srv.masonry.benefit1.body" },
      { titleKey: "srv.masonry.benefit2.title", bodyKey: "srv.masonry.benefit2.body" },
      { titleKey: "srv.masonry.benefit3.title", bodyKey: "srv.masonry.benefit3.body" },
      { titleKey: "srv.masonry.benefit4.title", bodyKey: "srv.masonry.benefit4.body" },
    ],
    faqKeys: [
      { q: "faq.q3", a: "faq.a3" },
      { q: "faq.q4", a: "faq.a4" },
      { q: "faq.q5", a: "faq.a5" },
      { q: "faq.q8", a: "faq.a8" },
    ],
  },
  {
    key: "plaster",
    slug: "platre-projete",
    titleKey: "services.plaster",
    h1Key: "srv.plaster.h1",
    introKey: "srv.plaster.intro",
    benefits: [
      { titleKey: "srv.plaster.benefit1.title", bodyKey: "srv.plaster.benefit1.body" },
      { titleKey: "srv.plaster.benefit2.title", bodyKey: "srv.plaster.benefit2.body" },
      { titleKey: "srv.plaster.benefit3.title", bodyKey: "srv.plaster.benefit3.body" },
      { titleKey: "srv.plaster.benefit4.title", bodyKey: "srv.plaster.benefit4.body" },
    ],
    faqKeys: [
      { q: "faq.q6", a: "faq.a6" },
      { q: "faq.q7", a: "faq.a7" },
      { q: "faq.q3", a: "faq.a3" },
      { q: "faq.q8", a: "faq.a8" },
    ],
  },
] as const;

export function getServiceBySlug(slug: string): ServiceMeta | undefined {
  return services.find((s) => s.slug === slug);
}
