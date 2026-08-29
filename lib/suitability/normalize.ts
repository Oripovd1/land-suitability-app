import type { MeliorativeStatus, ParcelInput, SoilTexture } from "../types";

/**
 * Approximate EC midpoints (dS/m) for categorical salinity levels,
 * used only when a numeric EC value is not supplied.
 * kuchsiz = weak, ortacha = moderate, kuchli = strong.
 */
export const SALINITY_CATEGORY_TO_EC: Record<
  NonNullable<ParcelInput["salinityCategory"]>,
  number
> = {
  kuchsiz: 1.0,
  ortacha: 3.0,
  kuchli: 6.0,
};

/**
 * Fixed weights for the weighted linear combination.
 * Must sum to 1.0.
 */
export const SUITABILITY_WEIGHTS = {
  salinity: 0.3,
  soilBonitet: 0.2,
  groundwaterDepth: 0.1,
  groundwaterMineralization: 0.1,
  soilPh: 0.1,
  meliorativeStatus: 0.15,
  drainage: 0.05,
} as const;

export type SuitabilityCriterionKey = keyof typeof SUITABILITY_WEIGHTS;

const MELIORATIVE_STATUS_SCORE: Record<MeliorativeStatus, number> = {
  yaxshi: 1.0,
  qoniqarli: 0.7,
  tadbir_talab_etiladi: 0.4,
  qayta_tiklash_zarur: 0.1,
};

// Salinity thresholds used to derive a bounded 0-1 "lower is better" score.
// EC of 0 dS/m -> 1.0 (best), EC >= SALINITY_EC_CEILING -> 0.0 (worst).
const SALINITY_EC_CEILING = 8.0;

// Groundwater mineralization ceiling (g/l) beyond which score bottoms out.
const GROUNDWATER_MINERALIZATION_CEILING = 5.0;

// Groundwater depth saturation point (meters): benefit caps above this depth.
const GROUNDWATER_DEPTH_SATURATION_M = 2.0;
// Depth at/below which the score is at its minimum (waterlogged risk).
const GROUNDWATER_DEPTH_FLOOR_M = 0.5;

// Soil pH "ideal" band.
const SOIL_PH_IDEAL_MIN = 6.5;
const SOIL_PH_IDEAL_MAX = 7.5;
// pH distance from the ideal band at which score bottoms out at 0.
const SOIL_PH_TOLERANCE = 2.5;

function clamp01(value: number): number {
  return Math.min(1, Math.max(0, value));
}

/** Resolve the effective EC (dS/m) from whichever salinity field is present. */
export function resolveEffectiveEc(input: ParcelInput): number {
  if (input.salinityEcDsPerM !== undefined) {
    return input.salinityEcDsPerM;
  }
  if (input.salinityCategory !== undefined) {
    return SALINITY_CATEGORY_TO_EC[input.salinityCategory];
  }
  if (input.salinityPercentWeight !== undefined) {
    // Rough fallback conversion: %weight * 2 ≈ dS/m (order-of-magnitude only).
    return input.salinityPercentWeight * 2;
  }
  throw new Error(
    "No salinity value available: expected salinityEcDsPerM, salinityCategory, or salinityPercentWeight",
  );
}

export function normalizeSalinity(effectiveEc: number): number {
  return clamp01(1 - effectiveEc / SALINITY_EC_CEILING);
}

export function normalizeSoilBonitet(soilBonitet: number): number {
  return clamp01(soilBonitet / 100);
}

export function normalizeGroundwaterDepth(depthM: number): number {
  if (depthM <= GROUNDWATER_DEPTH_FLOOR_M) return 0;
  if (depthM >= GROUNDWATER_DEPTH_SATURATION_M) return 1;
  return clamp01(
    (depthM - GROUNDWATER_DEPTH_FLOOR_M) /
      (GROUNDWATER_DEPTH_SATURATION_M - GROUNDWATER_DEPTH_FLOOR_M),
  );
}

export function normalizeGroundwaterMineralization(
  mineralizationGL: number,
): number {
  return clamp01(1 - mineralizationGL / GROUNDWATER_MINERALIZATION_CEILING);
}

export function normalizeSoilPh(soilPh: number): number {
  if (soilPh >= SOIL_PH_IDEAL_MIN && soilPh <= SOIL_PH_IDEAL_MAX) {
    return 1;
  }
  const distance =
    soilPh < SOIL_PH_IDEAL_MIN
      ? SOIL_PH_IDEAL_MIN - soilPh
      : soilPh - SOIL_PH_IDEAL_MAX;
  return clamp01(1 - distance / SOIL_PH_TOLERANCE);
}

export function normalizeMeliorativeStatus(status: MeliorativeStatus): number {
  return MELIORATIVE_STATUS_SCORE[status];
}

export function normalizeDrainage(drainageNetworkOk: boolean): number {
  return drainageNetworkOk ? 1.0 : 0.5;
}

// Re-exported for consumers that want texture-aware extensions later;
// not currently weighted per spec (soilTexture is captured but unscored in MVP).
export type { SoilTexture };
