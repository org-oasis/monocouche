export const site = {
  name: "Touche Monocouche",
  nameAr: "لمسة مونوكوش",
  tagline: "Monocouche, plâtre, maçonnerie | Travaux sérieux",
  url: "https://touche-monocouche.com",

  contact: {
    phones: ["+213657166133", "+213772589069"],
    phonesDisplay: ["+213 657 16 61 33", "+213 772 58 90 69"],
    whatsappPrimary: "+213657166133",
    email: "contact@touche-monocouche.com",
  },

  location: {
    city: "Ferdjioua",
    wilaya: "Mila",
    country: "Algérie",
    countryAr: "الجزائر",
    coverage: "Toute l'Algérie, 48 wilayas",
    coverageAr: "كامل التراب الجزائري، 48 ولاية",
  },

  services: [
    {
      slug: "maconnerie-chef-chantier",
      slugAr: "بناء-إدارة-ورشة",
      keyFr: "services.masonry",
      keyAr: "services.masonry",
    },
    {
      slug: "facade-monocouche",
      slugAr: "واجهة-مونوكوش",
      keyFr: "services.facade",
      keyAr: "services.facade",
    },
    {
      slug: "platre-projete",
      slugAr: "جبس-مرشوش",
      keyFr: "services.plaster",
      keyAr: "services.plaster",
    },
  ],
} as const;

export function whatsappLink(phone: string, message?: string): string {
  const clean = phone.replace(/[^\d]/g, "");
  const base = `https://wa.me/${clean}`;
  if (!message) return base;
  return `${base}?text=${encodeURIComponent(message)}`;
}

export function telLink(phone: string): string {
  return `tel:${phone.replace(/\s/g, "")}`;
}
