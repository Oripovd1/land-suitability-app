// lib/data/regions.ts
// O'zbekiston Respublikasining 1-darajali ma'muriy bo'linishlari:
// 12 viloyat + Toshkent shahri + Qoraqalpog'iston Respublikasi = 14 birlik.
// `value` — barqaror kod (DB/API uchun), `label` — foydalanuvchiga ko'rinadigan nom.

export interface RegionOption {
  value: string;
  label: string;
}

export const REGIONS: RegionOption[] = [
  { value: "toshkent_shahri", label: "Toshkent shahri" },
  { value: "andijon", label: "Andijon viloyati" },
  { value: "buxoro", label: "Buxoro viloyati" },
  { value: "fargona", label: "Farg'ona viloyati" },
  { value: "jizzax", label: "Jizzax viloyati" },
  { value: "namangan", label: "Namangan viloyati" },
  { value: "navoiy", label: "Navoiy viloyati" },
  { value: "qashqadaryo", label: "Qashqadaryo viloyati" },
  { value: "samarqand", label: "Samarqand viloyati" },
  { value: "sirdaryo", label: "Sirdaryo viloyati" },
  { value: "surxondaryo", label: "Surxondaryo viloyati" },
  { value: "toshkent_viloyati", label: "Toshkent viloyati" },
  { value: "xorazm", label: "Xorazm viloyati" },
  { value: "qoraqalpogiston", label: "Qoraqalpog'iston Respublikasi" },
];
