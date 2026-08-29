// lib/types.ts

export type MeliorativeStatus =
  | "yaxshi" // good
  | "qoniqarli" // satisfactory
  | "tadbir_talab_etiladi" // needs measures
  | "qayta_tiklash_zarur"; // needs restoration

export type SoilTexture = "qumloq" | "qumoq" | "soz"; // sandy / loamy / clayey

export type SalinityCategory = "kuchsiz" | "ortacha" | "kuchli"; // weak/moderate/strong

export interface ParcelInput {
  parcelName: string;
  areaHectares: number;
  region: string; // viloyat
  district: string; // tuman

  // Salinity — already known, both units supported
  salinityEcDsPerM?: number; // electrical conductivity, dS/m
  salinityPercentWeight?: number; // % toxic salt by soil weight
  salinityCategory?: SalinityCategory; // optional manual override

  soilBonitet: number; // 0-100 fertility score
  soilPh: number;
  soilTexture: SoilTexture;

  groundwaterDepthM: number;
  groundwaterMineralizationGL: number; // g/l

  meliorativeStatus: MeliorativeStatus;
  drainageNetworkOk: boolean;

  currentCropType?: string;
  currentYieldTHa?: number;
}

export interface CriteriaBreakdownEntry {
  criterion: string;
  rawValue: number | string;
  normalizedScore: number; // 0-1
  weight: number;
}

export type SuitabilityClass = "S1" | "S2" | "S3" | "N1" | "N2";

export interface SuitabilityResult {
  parcelId: string;
  suitabilityScore: number; // 0-100
  suitabilityClass: SuitabilityClass;
  criteriaBreakdown: CriteriaBreakdownEntry[];
}

export interface CropRecord {
  cropId: string;
  nameUz: string; // e.g. "paxta", "bug'doy", "arpa", "beda"
  nameEn: string;
  salinityThresholdEc: number; // dS/m, "A" in USDA yield equation
  yieldDeclinePerUnit: number; // percent per dS/m beyond threshold, "B"
  baselineYieldTHa: number;
  pricePerTonUzs: number;
  variableCostPerHaUzs: number;
}

export interface CropRecommendation {
  cropId: string;
  nameUz: string;
  expectedYieldPercent: number; // from USDA equation, capped 0-100
  expectedYieldTHa: number;
  revenuePerHaUzs: number;
  netProfitPerHaUzs: number;
  suitabilityAdjustedScore: number; // combines land suitability + crop fit
}

export interface CropRecommendationResponse {
  parcelId: string;
  suitability: SuitabilityResult;
  recommendations: CropRecommendation[]; // sorted by netProfitPerHaUzs desc
}
