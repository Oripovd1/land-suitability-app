import type { CropRecord } from "../types";

/**
 * Static crop reference dataset for the MVP.
 *
 * salinityThresholdEc ("A") and yieldDeclinePerUnit ("B") are Maas-Hoffman
 * salt-tolerance parameters (ECe basis, dS/m) as compiled by USDA-ARS /
 * FAO Irrigation & Drainage Paper 29 salt tolerance tables:
 *   Y_r = 100 - B * (ECe - A)   for ECe > A, else Y_r = 100
 *
 * baselineYieldTHa, pricePerTonUzs, and variableCostPerHaUzs are
 * illustrative placeholder figures for Uzbekistan agronomic/market
 * conditions and should be reviewed/replaced with locally sourced data
 * before production use.
 */
export const CROPS: CropRecord[] = [
  {
    cropId: "cotton",
    nameUz: "paxta",
    nameEn: "cotton",
    salinityThresholdEc: 7.7,
    yieldDeclinePerUnit: 5.2,
    baselineYieldTHa: 2.8,
    pricePerTonUzs: 7_500_000,
    variableCostPerHaUzs: 9_000_000,
  },
  {
    cropId: "wheat",
    nameUz: "bug'doy",
    nameEn: "wheat",
    salinityThresholdEc: 6.0,
    yieldDeclinePerUnit: 7.1,
    baselineYieldTHa: 4.5,
    pricePerTonUzs: 3_200_000,
    variableCostPerHaUzs: 6_500_000,
  },
  {
    cropId: "barley",
    nameUz: "arpa",
    nameEn: "barley",
    salinityThresholdEc: 8.0,
    yieldDeclinePerUnit: 5.0,
    baselineYieldTHa: 3.8,
    pricePerTonUzs: 2_800_000,
    variableCostPerHaUzs: 5_200_000,
  },
  {
    cropId: "alfalfa",
    nameUz: "beda",
    nameEn: "alfalfa",
    salinityThresholdEc: 2.0,
    yieldDeclinePerUnit: 7.3,
    baselineYieldTHa: 12.0,
    pricePerTonUzs: 900_000,
    variableCostPerHaUzs: 5_800_000,
  },
  {
    cropId: "rice",
    nameUz: "sholi",
    nameEn: "rice",
    salinityThresholdEc: 3.0,
    yieldDeclinePerUnit: 12.0,
    baselineYieldTHa: 5.5,
    pricePerTonUzs: 4_500_000,
    variableCostPerHaUzs: 11_000_000,
  },
  {
    cropId: "corn",
    nameUz: "makkajo'xori",
    nameEn: "corn",
    salinityThresholdEc: 1.7,
    yieldDeclinePerUnit: 12.0,
    baselineYieldTHa: 6.0,
    pricePerTonUzs: 2_600_000,
    variableCostPerHaUzs: 7_200_000,
  },
];
