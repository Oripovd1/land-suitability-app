import type {
  CriteriaBreakdownEntry,
  ParcelInput,
  SuitabilityResult,
} from "../types";
import {
  SUITABILITY_WEIGHTS,
  resolveEffectiveEc,
  normalizeSalinity,
  normalizeSoilBonitet,
  normalizeGroundwaterDepth,
  normalizeGroundwaterMineralization,
  normalizeSoilPh,
  normalizeMeliorativeStatus,
  normalizeDrainage,
} from "./normalize";

function classifyScore(score: number): SuitabilityResult["suitabilityClass"] {
  if (score >= 80) return "S1";
  if (score >= 60) return "S2";
  if (score >= 40) return "S3";
  if (score >= 20) return "N1";
  return "N2";
}

function generateParcelId(): string {
  // Simple unique-enough id for a stateless MVP (no DB round-trip required).
  return `parcel_${Date.now().toString(36)}_${Math.random().toString(36).slice(2, 10)}`;
}

/**
 * Pure function: computes the suitability score, class, and full
 * criteria breakdown for a given parcel input.
 * Contains no I/O — safe to unit test and to import directly from
 * other route handlers (e.g. crop-recommendation) without an HTTP hop.
 */
export function computeSuitability(input: ParcelInput): SuitabilityResult {
  const effectiveEc = resolveEffectiveEc(input);

  const salinityNorm = normalizeSalinity(effectiveEc);
  const soilBonitetNorm = normalizeSoilBonitet(input.soilBonitet);
  const groundwaterDepthNorm = normalizeGroundwaterDepth(
    input.groundwaterDepthM,
  );
  const groundwaterMineralizationNorm = normalizeGroundwaterMineralization(
    input.groundwaterMineralizationGL,
  );
  const soilPhNorm = normalizeSoilPh(input.soilPh);
  const meliorativeStatusNorm = normalizeMeliorativeStatus(
    input.meliorativeStatus,
  );
  const drainageNorm = normalizeDrainage(input.drainageNetworkOk);

  const criteriaBreakdown: CriteriaBreakdownEntry[] = [
    {
      criterion: "salinity",
      rawValue: effectiveEc,
      normalizedScore: salinityNorm,
      weight: SUITABILITY_WEIGHTS.salinity,
    },
    {
      criterion: "soilBonitet",
      rawValue: input.soilBonitet,
      normalizedScore: soilBonitetNorm,
      weight: SUITABILITY_WEIGHTS.soilBonitet,
    },
    {
      criterion: "groundwaterDepth",
      rawValue: input.groundwaterDepthM,
      normalizedScore: groundwaterDepthNorm,
      weight: SUITABILITY_WEIGHTS.groundwaterDepth,
    },
    {
      criterion: "groundwaterMineralization",
      rawValue: input.groundwaterMineralizationGL,
      normalizedScore: groundwaterMineralizationNorm,
      weight: SUITABILITY_WEIGHTS.groundwaterMineralization,
    },
    {
      criterion: "soilPh",
      rawValue: input.soilPh,
      normalizedScore: soilPhNorm,
      weight: SUITABILITY_WEIGHTS.soilPh,
    },
    {
      criterion: "meliorativeStatus",
      rawValue: input.meliorativeStatus,
      normalizedScore: meliorativeStatusNorm,
      weight: SUITABILITY_WEIGHTS.meliorativeStatus,
    },
    {
      criterion: "drainage",
      rawValue: String(input.drainageNetworkOk),
      normalizedScore: drainageNorm,
      weight: SUITABILITY_WEIGHTS.drainage,
    },
  ];

  const weightedSum = criteriaBreakdown.reduce(
    (sum, entry) => sum + entry.normalizedScore * entry.weight,
    0,
  );

  const suitabilityScore = Math.round(100 * weightedSum);

  return {
    parcelId: generateParcelId(),
    suitabilityScore,
    suitabilityClass: classifyScore(suitabilityScore),
    criteriaBreakdown,
  };
}
