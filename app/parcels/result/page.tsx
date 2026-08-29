// app/parcels/result/page.tsx
"use client";

import { useEffect, useMemo, useState } from "react";
import { useRouter } from "next/navigation";
import type {
  CropRecommendation,
  CropRecommendationResponse,
  SuitabilityClass,
} from "@/lib/types";
import { PageHeader } from "@/components/page-header";

const RESULT_STORAGE_KEY = "cropRecommendationResult";

type SortKey = keyof Pick<
  CropRecommendation,
  | "expectedYieldPercent"
  | "expectedYieldTHa"
  | "revenuePerHaUzs"
  | "netProfitPerHaUzs"
  | "suitabilityAdjustedScore"
>;

const CLASS_BADGE_STYLES: Record<SuitabilityClass, string> = {
  S1: "bg-status-s1-bg text-status-s1-fg border-status-s1-border",
  S2: "bg-status-s2-bg text-status-s2-fg border-status-s2-border",
  S3: "bg-status-s3-bg text-status-s3-fg border-status-s3-border",
  N1: "bg-status-n1-bg text-status-n1-fg border-status-n1-border",
  N2: "bg-status-n2-bg text-status-n2-fg border-status-n2-border",
};

const CLASS_LABELS: Record<SuitabilityClass, string> = {
  S1: "S1 — Juda yaxshi",
  S2: "S2 — Yaxshi",
  S3: "S3 — O'rtacha",
  N1: "N1 — Yaroqsiz (tadbir talab qiladi)",
  N2: "N2 — Yaroqsiz",
};

function formatUzs(value: number): string {
  return (
    new Intl.NumberFormat("uz-UZ", { maximumFractionDigits: 0 }).format(value) +
    " so'm"
  );
}

function SuitabilityBadge({
  suitabilityClass,
}: {
  suitabilityClass: SuitabilityClass;
}) {
  return (
    <span
      className={`inline-flex items-center rounded border px-3 py-1 text-sm font-semibold ${CLASS_BADGE_STYLES[suitabilityClass]}`}
    >
      {CLASS_LABELS[suitabilityClass]}
    </span>
  );
}

function SortHeader({
  label,
  sortKey,
  activeKey,
  direction,
  onSort,
}: {
  label: string;
  sortKey: SortKey;
  activeKey: SortKey;
  direction: "asc" | "desc";
  onSort: (key: SortKey) => void;
}) {
  const isActive = activeKey === sortKey;
  return (
    <th
      scope="col"
      className="portal-table-head-cell cursor-pointer select-none hover:text-primary-700"
      onClick={() => onSort(sortKey)}
    >
      {label} {isActive ? (direction === "asc" ? "▲" : "▼") : ""}
    </th>
  );
}

export default function ResultPage() {
  const router = useRouter();
  const [data, setData] = useState<CropRecommendationResponse | null>(null);
  const [notFound, setNotFound] = useState(false);
  const [sortKey, setSortKey] = useState<SortKey>("netProfitPerHaUzs");
  const [sortDir, setSortDir] = useState<"asc" | "desc">("desc");

  useEffect(() => {
    const raw = sessionStorage.getItem(RESULT_STORAGE_KEY);
    if (!raw) {
      setNotFound(true);
      return;
    }
    try {
      setData(JSON.parse(raw) as CropRecommendationResponse);
    } catch {
      setNotFound(true);
    }
  }, []);

  const sortedRecommendations = useMemo(() => {
    if (!data) return [];
    const list = [...data.recommendations];
    list.sort((a, b) => {
      const diff = a[sortKey] - b[sortKey];
      return sortDir === "asc" ? diff : -diff;
    });
    return list;
  }, [data, sortKey, sortDir]);

  const topCropId = data?.recommendations[0]?.cropId;

  const handleSort = (key: SortKey) => {
    if (key === sortKey) {
      setSortDir((prev) => (prev === "asc" ? "desc" : "asc"));
    } else {
      setSortKey(key);
      setSortDir("desc");
    }
  };

  if (notFound) {
    return (
      <main id="main-content">
        <PageHeader
          eyebrow="Natijalar"
          title="Hisobot topilmadi"
          trail={[
            { label: "Bosh sahifa", href: "/" },
            { label: "Uchastkalar", href: "/parcels/new" },
            { label: "Natijalar" },
          ]}
        />
        <div className="mx-auto max-w-portal px-4 py-8">
          <div className="flex items-start gap-2 rounded border border-status-n1-border bg-status-n1-bg px-4 py-3 text-sm text-status-n1-fg">
            <span aria-hidden>⚠</span>
            <span>
              Natijalar topilmadi. Iltimos, avval formani to&apos;ldiring.
            </span>
          </div>
          <button
            onClick={() => router.push("/parcels/new")}
            className="portal-button-primary mt-4"
          >
            Formaga qaytish
          </button>
        </div>
      </main>
    );
  }

  if (!data) {
    return (
      <main
        id="main-content"
        className="mx-auto max-w-portal px-4 py-8 text-sm text-neutral-500"
      >
        Yuklanmoqda...
      </main>
    );
  }

  return (
    <main id="main-content">
      <PageHeader
        eyebrow="Rasmiy hisobot"
        title="Yer yaroqliligi va ekin tavsiyasi natijalari"
        description="Quyida taqdim etilgan ma'lumotlar asosida hisoblangan yer yaroqliligi sinfi va ekinlar bo'yicha daromadlilik tahlili keltirilgan."
        trail={[
          { label: "Bosh sahifa", href: "/" },
          { label: "Uchastkalar", href: "/parcels/new" },
          { label: "Natijalar" },
        ]}
      />

      <div className="mx-auto max-w-portal px-4 py-8">
        {/* Suitability summary */}
        <section className="portal-card">
          <div className="portal-card-header">
            <span className="text-sm font-semibold uppercase tracking-wide text-neutral-800">
              Yer yaroqliligi bahosi
            </span>
          </div>
          <div className="flex flex-wrap items-center justify-between gap-4 p-5">
            <div>
              <p className="text-xs font-medium uppercase tracking-wide text-neutral-500">
                Yaroqlilik sinfi
              </p>
              <div className="mt-2">
                <SuitabilityBadge
                  suitabilityClass={data.suitability.suitabilityClass}
                />
              </div>
            </div>
            <div className="text-right">
              <p className="text-xs font-medium uppercase tracking-wide text-neutral-500">
                Umumiy ball
              </p>
              <p className="mt-1 font-serif text-4xl font-bold text-primary-800">
                {data.suitability.suitabilityScore}
                <span className="text-lg font-normal text-neutral-400">
                  /100
                </span>
              </p>
            </div>
          </div>

          <details className="border-t border-neutral-200">
            <summary className="cursor-pointer px-5 py-3 text-sm font-medium text-primary-700 hover:bg-neutral-50">
              Batafsil hisob-kitob
            </summary>
            <div className="overflow-x-auto border-t border-neutral-100 p-5">
              <table className="min-w-full text-sm">
                <thead>
                  <tr className="border-b border-neutral-200">
                    <th className="portal-table-head-cell">Mezon</th>
                    <th className="portal-table-head-cell">Qiymat</th>
                    <th className="portal-table-head-cell">
                      Normallashtirilgan ball
                    </th>
                    <th className="portal-table-head-cell">Vazn</th>
                  </tr>
                </thead>
                <tbody>
                  {data.suitability.criteriaBreakdown.map((item) => (
                    <tr
                      key={item.criterion}
                      className="border-b border-neutral-100"
                    >
                      <td className="px-3 py-2 text-neutral-700">
                        {item.criterion}
                      </td>
                      <td className="px-3 py-2 text-neutral-600">
                        {item.rawValue}
                      </td>
                      <td className="px-3 py-2 text-neutral-600">
                        {item.normalizedScore.toFixed(2)}
                      </td>
                      <td className="px-3 py-2 text-neutral-600">
                        {item.weight.toFixed(2)}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </details>
        </section>

        {/* Crop recommendations */}
        <section className="portal-card mt-6">
          <div className="portal-card-header">
            <span className="text-sm font-semibold uppercase tracking-wide text-neutral-800">
              Tavsiya etilgan ekinlar
            </span>
            <span className="text-xs text-neutral-500">
              Ustun sarlavhasini bosib saralang
            </span>
          </div>

          <div className="overflow-x-auto p-5">
            <table className="min-w-full divide-y divide-neutral-200 text-sm">
              <thead>
                <tr>
                  <th className="portal-table-head-cell">Ekin</th>
                  <SortHeader
                    label="Kutilgan hosil %"
                    sortKey="expectedYieldPercent"
                    activeKey={sortKey}
                    direction={sortDir}
                    onSort={handleSort}
                  />
                  <SortHeader
                    label="Hosildorlik, t/ga"
                    sortKey="expectedYieldTHa"
                    activeKey={sortKey}
                    direction={sortDir}
                    onSort={handleSort}
                  />
                  <SortHeader
                    label="Daromad/ga"
                    sortKey="revenuePerHaUzs"
                    activeKey={sortKey}
                    direction={sortDir}
                    onSort={handleSort}
                  />
                  <SortHeader
                    label="Sof foyda/ga"
                    sortKey="netProfitPerHaUzs"
                    activeKey={sortKey}
                    direction={sortDir}
                    onSort={handleSort}
                  />
                  <SortHeader
                    label="Umumiy ball"
                    sortKey="suitabilityAdjustedScore"
                    activeKey={sortKey}
                    direction={sortDir}
                    onSort={handleSort}
                  />
                </tr>
              </thead>
              <tbody className="divide-y divide-neutral-100">
                {sortedRecommendations.map((rec) => {
                  const isTop = rec.cropId === topCropId;
                  return (
                    <tr
                      key={rec.cropId}
                      className={isTop ? "bg-status-s1-bg" : undefined}
                    >
                      <td className="px-3 py-2 font-medium text-neutral-900">
                        {rec.nameUz}
                        {isTop && (
                          <span className="ml-2 rounded border border-status-s1-border bg-white px-2 py-0.5 text-xs font-semibold text-status-s1-fg">
                            Tavsiya etiladi
                          </span>
                        )}
                      </td>
                      <td className="px-3 py-2 text-neutral-700">
                        {rec.expectedYieldPercent.toFixed(1)}%
                      </td>
                      <td className="px-3 py-2 text-neutral-700">
                        {rec.expectedYieldTHa.toFixed(2)}
                      </td>
                      <td className="px-3 py-2 text-neutral-700">
                        {formatUzs(rec.revenuePerHaUzs)}
                      </td>
                      <td className="px-3 py-2 font-semibold text-neutral-900">
                        {formatUzs(rec.netProfitPerHaUzs)}
                      </td>
                      <td className="px-3 py-2 text-neutral-700">
                        {rec.suitabilityAdjustedScore.toFixed(1)}
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        </section>

        <div className="mt-6 flex justify-end">
          <button
            onClick={() => router.push("/parcels/new")}
            className="portal-button-secondary"
          >
            Yangi uchastka qo&apos;shish
          </button>
        </div>
      </div>
    </main>
  );
}
