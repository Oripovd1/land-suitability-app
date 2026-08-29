import type {
  CropRecommendation,
  CropRecommendationResponse,
  ParcelInput,
} from "../types";
import { computeSuitability } from "../suitability/score";
import { resolveEffectiveEc } from "../suitability/normalize";
import { CROPS } from "../data/crops";

/**
 * Pure function: computes ranked crop recommendations for a parcel by
 * combining the land suitability score with per-crop USDA/Maas-Hoffman
 * salinity yield response. No I/O — safe to unit test and to import
 * directly into the route handler.
 */
export function computeCropRecommendations(
  input: ParcelInput,
  limit?: number,
): CropRecommendationResponse {
  const suitability = computeSuitability(input);
  const effectiveEc = resolveEffectiveEc(input);

  const recommendations: CropRecommendation[] = CROPS.map((crop) => {
    const expectedYieldPercent = Math.max(
      0,
      Math.min(
        100,
        effectiveEc <= crop.salinityThresholdEc
          ? 100
          : 100 -
              crop.yieldDeclinePerUnit *
                (effectiveEc - crop.salinityThresholdEc),
      ),
    );

    const expectedYieldTHa =
      crop.baselineYieldTHa * (expectedYieldPercent / 100);
    const revenuePerHaUzs = expectedYieldTHa * crop.pricePerTonUzs;
    const netProfitPerHaUzs = revenuePerHaUzs - crop.variableCostPerHaUzs;
    const suitabilityAdjustedScore =
      (suitability.suitabilityScore / 100) * expectedYieldPercent;

    return {
      cropId: crop.cropId,
      nameUz: crop.nameUz,
      expectedYieldPercent,
      expectedYieldTHa,
      revenuePerHaUzs,
      netProfitPerHaUzs,
      suitabilityAdjustedScore,
    };
  }).sort((a, b) => b.netProfitPerHaUzs - a.netProfitPerHaUzs);

  const limited =
    limit !== undefined && limit > 0
      ? recommendations.slice(0, limit)
      : recommendations;

  return {
    parcelId: suitability.parcelId,
    suitability,
    recommendations: limited,
  };
}
