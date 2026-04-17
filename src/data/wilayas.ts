export type Wilaya = {
  code: string;
  slug: string;
  nameFr: string;
  nameAr: string;
  region: "Est" | "Centre" | "Ouest" | "Sud";
  priority: "P0" | "P1" | "P2";
};

export const wilayas: readonly Wilaya[] = [
  { code: "01", slug: "adrar", nameFr: "Adrar", nameAr: "أدرار", region: "Sud", priority: "P2" },
  { code: "02", slug: "chlef", nameFr: "Chlef", nameAr: "الشلف", region: "Centre", priority: "P2" },
  { code: "03", slug: "laghouat", nameFr: "Laghouat", nameAr: "الأغواط", region: "Sud", priority: "P2" },
  { code: "04", slug: "oum-el-bouaghi", nameFr: "Oum El Bouaghi", nameAr: "أم البواقي", region: "Est", priority: "P1" },
  { code: "05", slug: "batna", nameFr: "Batna", nameAr: "باتنة", region: "Est", priority: "P1" },
  { code: "06", slug: "bejaia", nameFr: "Béjaïa", nameAr: "بجاية", region: "Est", priority: "P2" },
  { code: "07", slug: "biskra", nameFr: "Biskra", nameAr: "بسكرة", region: "Est", priority: "P2" },
  { code: "08", slug: "bechar", nameFr: "Béchar", nameAr: "بشار", region: "Sud", priority: "P2" },
  { code: "09", slug: "blida", nameFr: "Blida", nameAr: "البليدة", region: "Centre", priority: "P1" },
  { code: "10", slug: "bouira", nameFr: "Bouira", nameAr: "البويرة", region: "Centre", priority: "P2" },
  { code: "11", slug: "tamanrasset", nameFr: "Tamanrasset", nameAr: "تمنراست", region: "Sud", priority: "P2" },
  { code: "12", slug: "tebessa", nameFr: "Tébessa", nameAr: "تبسة", region: "Est", priority: "P2" },
  { code: "13", slug: "tlemcen", nameFr: "Tlemcen", nameAr: "تلمسان", region: "Ouest", priority: "P2" },
  { code: "14", slug: "tiaret", nameFr: "Tiaret", nameAr: "تيارت", region: "Ouest", priority: "P2" },
  { code: "15", slug: "tizi-ouzou", nameFr: "Tizi Ouzou", nameAr: "تيزي وزو", region: "Centre", priority: "P2" },
  { code: "16", slug: "alger", nameFr: "Alger", nameAr: "الجزائر", region: "Centre", priority: "P1" },
  { code: "17", slug: "djelfa", nameFr: "Djelfa", nameAr: "الجلفة", region: "Sud", priority: "P2" },
  { code: "18", slug: "jijel", nameFr: "Jijel", nameAr: "جيجل", region: "Est", priority: "P1" },
  { code: "19", slug: "setif", nameFr: "Sétif", nameAr: "سطيف", region: "Est", priority: "P0" },
  { code: "20", slug: "saida", nameFr: "Saïda", nameAr: "سعيدة", region: "Ouest", priority: "P2" },
  { code: "21", slug: "skikda", nameFr: "Skikda", nameAr: "سكيكدة", region: "Est", priority: "P2" },
  { code: "22", slug: "sidi-bel-abbes", nameFr: "Sidi Bel Abbès", nameAr: "سيدي بلعباس", region: "Ouest", priority: "P2" },
  { code: "23", slug: "annaba", nameFr: "Annaba", nameAr: "عنابة", region: "Est", priority: "P2" },
  { code: "24", slug: "guelma", nameFr: "Guelma", nameAr: "قالمة", region: "Est", priority: "P2" },
  { code: "25", slug: "constantine", nameFr: "Constantine", nameAr: "قسنطينة", region: "Est", priority: "P0" },
  { code: "26", slug: "medea", nameFr: "Médéa", nameAr: "المدية", region: "Centre", priority: "P2" },
  { code: "27", slug: "mostaganem", nameFr: "Mostaganem", nameAr: "مستغانم", region: "Ouest", priority: "P2" },
  { code: "28", slug: "msila", nameFr: "M'Sila", nameAr: "المسيلة", region: "Centre", priority: "P2" },
  { code: "29", slug: "mascara", nameFr: "Mascara", nameAr: "معسكر", region: "Ouest", priority: "P2" },
  { code: "30", slug: "ouargla", nameFr: "Ouargla", nameAr: "ورقلة", region: "Sud", priority: "P2" },
  { code: "31", slug: "oran", nameFr: "Oran", nameAr: "وهران", region: "Ouest", priority: "P1" },
  { code: "32", slug: "el-bayadh", nameFr: "El Bayadh", nameAr: "البيض", region: "Ouest", priority: "P2" },
  { code: "33", slug: "illizi", nameFr: "Illizi", nameAr: "إليزي", region: "Sud", priority: "P2" },
  { code: "34", slug: "bordj-bou-arreridj", nameFr: "Bordj Bou Arréridj", nameAr: "برج بوعريريج", region: "Est", priority: "P2" },
  { code: "35", slug: "boumerdes", nameFr: "Boumerdès", nameAr: "بومرداس", region: "Centre", priority: "P2" },
  { code: "36", slug: "el-tarf", nameFr: "El Tarf", nameAr: "الطارف", region: "Est", priority: "P2" },
  { code: "37", slug: "tindouf", nameFr: "Tindouf", nameAr: "تندوف", region: "Sud", priority: "P2" },
  { code: "38", slug: "tissemsilt", nameFr: "Tissemsilt", nameAr: "تيسمسيلت", region: "Ouest", priority: "P2" },
  { code: "39", slug: "el-oued", nameFr: "El Oued", nameAr: "الوادي", region: "Sud", priority: "P2" },
  { code: "40", slug: "khenchela", nameFr: "Khenchela", nameAr: "خنشلة", region: "Est", priority: "P2" },
  { code: "41", slug: "souk-ahras", nameFr: "Souk Ahras", nameAr: "سوق أهراس", region: "Est", priority: "P2" },
  { code: "42", slug: "tipaza", nameFr: "Tipaza", nameAr: "تيبازة", region: "Centre", priority: "P2" },
  { code: "43", slug: "mila", nameFr: "Mila", nameAr: "ميلة", region: "Est", priority: "P0" },
  { code: "44", slug: "ain-defla", nameFr: "Aïn Defla", nameAr: "عين الدفلى", region: "Centre", priority: "P2" },
  { code: "45", slug: "naama", nameFr: "Naâma", nameAr: "النعامة", region: "Ouest", priority: "P2" },
  { code: "46", slug: "ain-temouchent", nameFr: "Aïn Témouchent", nameAr: "عين تموشنت", region: "Ouest", priority: "P2" },
  { code: "47", slug: "ghardaia", nameFr: "Ghardaïa", nameAr: "غرداية", region: "Sud", priority: "P2" },
  { code: "48", slug: "relizane", nameFr: "Relizane", nameAr: "غليزان", region: "Ouest", priority: "P2" },
] as const;

export function getWilayaBySlug(slug: string): Wilaya | undefined {
  return wilayas.find((w) => w.slug === slug);
}
