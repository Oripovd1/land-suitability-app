// lib/schemas.ts
// Shared Zod schema — imported by BOTH the frontend form (zodResolver) and the
// API routes, so client and server validation never drift apart.

import { z } from "zod";
import { REGIONS } from "./data/regions";

export const MeliorativeStatusEnum = z.enum([
  "yaxshi",
  "qoniqarli",
  "tadbir_talab_etiladi",
  "qayta_tiklash_zarur",
]);

export const SoilTextureEnum = z.enum(["qumloq", "qumoq", "soz"]);

export const SalinityCategoryEnum = z.enum(["kuchsiz", "ortacha", "kuchli"]);

// Derived from the same REGIONS list rendered in the dropdown, so the
// allowed values in validation and the UI can never drift apart.
const REGION_VALUES = REGIONS.map((r) => r.value) as [string, ...string[]];
export const RegionEnum = z.enum(REGION_VALUES);

export const ParcelInputSchema = z
  .object({
    parcelName: z.string().min(1, "Uchastka nomini kiriting"),
    areaHectares: z.coerce
      .number({ error: "Raqam kiriting" })
      .positive("Maydon musbat bo'lishi kerak"),
    region: z.string().min(1, "Viloyatni kiriting"),
    district: z.string().min(1, "Tumanni kiriting"),

    salinityEcDsPerM: z.coerce
      .number()
      .min(0, "0 dan katta yoki teng bo'lishi kerak")
      .optional(),
    salinityPercentWeight: z.coerce
      .number()
      .min(0, "0 dan katta yoki teng bo'lishi kerak")
      .optional(),
    salinityCategory: SalinityCategoryEnum.optional(),

    soilBonitet: z.coerce
      .number()
      .min(0, "0-100 oralig'ida bo'lishi kerak")
      .max(100, "0-100 oralig'ida bo'lishi kerak"),
    soilPh: z.coerce
      .number()
      .min(0, "0-14 oralig'ida bo'lishi kerak")
      .max(14, "0-14 oralig'ida bo'lishi kerak"),
    soilTexture: SoilTextureEnum,

    groundwaterDepthM: z.coerce
      .number()
      .min(0, "0 dan katta yoki teng bo'lishi kerak"),
    groundwaterMineralizationGL: z.coerce
      .number()
      .min(0, "0 dan katta yoki teng bo'lishi kerak"),

    meliorativeStatus: MeliorativeStatusEnum,
    drainageNetworkOk: z.boolean(),

    currentCropType: z.string().optional(),
    currentYieldTHa: z.coerce.number().min(0).optional(),
  })
  .refine(
    (data) =>
      data.salinityEcDsPerM !== undefined ||
      data.salinityPercentWeight !== undefined ||
      data.salinityCategory !== undefined,
    {
      message:
        "Kamida bitta sho'rlanish ko'rsatkichini kiriting (EC, % yoki daraja)",
      path: ["salinityCategory"],
    },
  );

export type ParcelInputFormValues = z.output<typeof ParcelInputSchema>;
export type ParcelInputFieldValues = z.input<typeof ParcelInputSchema>;
