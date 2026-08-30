// app/parcels/new/page.tsx
"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import {
  ParcelInputSchema,
  type ParcelInputFieldValues,
  type ParcelInputFormValues,
} from "@/lib/schemas";
import { REGIONS } from "@/lib/data/regions";
import type { CropRecommendationResponse } from "@/lib/types";
import { PageHeader } from "@/components/page-header";

const RESULT_STORAGE_KEY = "cropRecommendationResult";

// --- Reusable field primitives -------------------------------------------

function FieldError({ message }: { message?: string }) {
  if (!message) return null;
  return (
    <p className="mt-1 flex items-center gap-1 text-sm text-status-n2-fg">
      <span aria-hidden>⚠</span> {message}
    </p>
  );
}

function Label({
  htmlFor,
  children,
  helper,
  required,
}: {
  htmlFor: string;
  children: React.ReactNode;
  helper?: string;
  required?: boolean;
}) {
  return (
    <label htmlFor={htmlFor} className="portal-label">
      {children}
      {required && <span className="ml-0.5 text-status-n2-fg">*</span>}
      {helper && (
        <span className="ml-1 text-xs font-normal text-neutral-400">
          ({helper})
        </span>
      )}
    </label>
  );
}

function Section({
  index,
  title,
  defaultOpen = false,
  children,
}: {
  index: number;
  title: string;
  defaultOpen?: boolean;
  children: React.ReactNode;
}) {
  return (
    <details open={defaultOpen} className="group portal-card overflow-hidden">
      <summary className="portal-card-header cursor-pointer list-none select-none">
        <span className="flex items-center gap-3">
          <span className="flex h-6 w-6 items-center justify-center rounded-full border border-primary-300 bg-primary-50 text-xs font-bold text-primary-700">
            {index}
          </span>
          <span className="text-sm font-semibold uppercase tracking-wide text-neutral-800">
            {title}
          </span>
        </span>
        <span className="text-neutral-400 transition-transform group-open:rotate-180">
          ▾
        </span>
      </summary>
      <div className="grid grid-cols-1 gap-5 border-t border-neutral-200 bg-white p-5 sm:grid-cols-2">
        {children}
      </div>
    </details>
  );
}

// --- Page ------------------------------------------------------------------

export default function NewParcelPage() {
  const router = useRouter();
  const [submitError, setSubmitError] = useState<string | null>(null);
  const [isSubmitting, setIsSubmitting] = useState(false);

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<ParcelInputFieldValues>({
    resolver: zodResolver(ParcelInputSchema),
    defaultValues: {
      drainageNetworkOk: true,
    },
  });

  const onSubmit = async (values: ParcelInputFieldValues) => {
    setSubmitError(null);
    setIsSubmitting(true);
    try {
      const parsedValues = ParcelInputSchema.parse(
        values,
      ) as ParcelInputFormValues;

      const res = await fetch("/api/crop-recommendation", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(parsedValues),
      });

      if (!res.ok) {
        const body = await res.json().catch(() => null);
        throw new Error(
          body?.error ?? "Server xatoligi yuz berdi. Qaytadan urinib ko'ring.",
        );
      }

      const data: CropRecommendationResponse = await res.json();
      sessionStorage.setItem(RESULT_STORAGE_KEY, JSON.stringify(data));
      router.push("/parcels/result");
    } catch (err) {
      setSubmitError(
        err instanceof Error ? err.message : "Kutilmagan xatolik yuz berdi.",
      );
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <main id="main-content">
      <PageHeader
        eyebrow="Elektron ariza"
        title="Yer uchastkasi ma'lumotlari"
        description="Quyidagi rasmiy formani to'liq va aniq to'ldiring. Tuproq, sho'rlanish va sizot suvlari ma'lumotlari asosida yer yaroqliligi bahosi va ekin bo'yicha tavsiyalar tayyorlanadi."
        trail={[
          { label: "Bosh sahifa", href: "/" },
          { label: "Uchastkalar", href: "/parcels/new" },
          { label: "Yangi ariza" },
        ]}
      />

      <div className="mx-auto max-w-portal px-4 py-8">
        <form onSubmit={handleSubmit(onSubmit)} className="flex flex-col gap-5">
          <Section index={1} title="Uchastka ma'lumotlari" defaultOpen>
            <div>
              <Label htmlFor="parcelName" required>
                Uchastka nomi
              </Label>
              <input
                id="parcelName"
                type="text"
                className="portal-input"
                {...register("parcelName")}
              />
              <FieldError message={errors.parcelName?.message} />
            </div>

            <div>
              <Label htmlFor="areaHectares" helper="gektar" required>
                Maydon
              </Label>
              <input
                id="areaHectares"
                type="number"
                step="0.01"
                className="portal-input"
                {...register("areaHectares")}
              />
              <FieldError message={errors.areaHectares?.message} />
            </div>

            <div>
              <Label htmlFor="region" required>
                Viloyat
              </Label>
              <select
                id="region"
                className="portal-select"
                defaultValue=""
                {...register("region")}
              >
                <option value="" disabled>
                  — Tanlang —
                </option>
                {REGIONS.map((r) => (
                  <option key={r.value} value={r.value}>
                    {r.label}
                  </option>
                ))}
              </select>
              <FieldError message={errors.region?.message} />
            </div>

            <div>
              <Label htmlFor="district" required>
                Tuman
              </Label>
              <input
                id="district"
                type="text"
                className="portal-input"
                {...register("district")}
              />
              <FieldError message={errors.district?.message} />
            </div>
          </Section>

          <Section index={2} title="Tuproq va sho'rlanish" defaultOpen>
            <div>
              <Label htmlFor="salinityEcDsPerM" helper="EC, dS/m">
                Sho&apos;rlanish darajasi
              </Label>
              <input
                id="salinityEcDsPerM"
                type="number"
                step="0.01"
                className="portal-input"
                {...register("salinityEcDsPerM")}
              />
              <FieldError message={errors.salinityEcDsPerM?.message} />
            </div>

            <div>
              <Label
                htmlFor="salinityPercentWeight"
                helper="% og'irlik bo'yicha"
              >
                Toksik tuz miqdori
              </Label>
              <input
                id="salinityPercentWeight"
                type="number"
                step="0.01"
                className="portal-input"
                {...register("salinityPercentWeight")}
              />
              <FieldError message={errors.salinityPercentWeight?.message} />
            </div>

            <div>
              <Label htmlFor="salinityCategory">
                Sho&apos;rlanish toifasi (ixtiyoriy)
              </Label>
              <select
                id="salinityCategory"
                className="portal-select"
                defaultValue=""
                {...register("salinityCategory")}
              >
                <option value="">— Tanlanmagan —</option>
                <option value="kuchsiz">Kuchsiz</option>
                <option value="ortacha">O&apos;rtacha</option>
                <option value="kuchli">Kuchli</option>
              </select>
              <FieldError message={errors.salinityCategory?.message} />
            </div>

            <div>
              <Label htmlFor="soilBonitet" helper="0-100" required>
                Bonitet ball
              </Label>
              <input
                id="soilBonitet"
                type="number"
                step="1"
                className="portal-input"
                {...register("soilBonitet")}
              />
              <FieldError message={errors.soilBonitet?.message} />
            </div>

            <div>
              <Label htmlFor="soilPh" required>
                Tuproq pH
              </Label>
              <input
                id="soilPh"
                type="number"
                step="0.1"
                className="portal-input"
                {...register("soilPh")}
              />
              <FieldError message={errors.soilPh?.message} />
            </div>

            <div>
              <Label htmlFor="soilTexture" required>
                Tuproq mexanik tarkibi
              </Label>
              <select
                id="soilTexture"
                className="portal-select"
                {...register("soilTexture")}
              >
                <option value="qumloq">Qumloq</option>
                <option value="qumoq">Qumoq</option>
                <option value="soz">Soz</option>
              </select>
              <FieldError message={errors.soilTexture?.message} />
            </div>
          </Section>

          <Section index={3} title="Sizot suvlari">
            <div>
              <Label htmlFor="groundwaterDepthM" helper="metr" required>
                Sizot suvlari chuqurligi
              </Label>
              <input
                id="groundwaterDepthM"
                type="number"
                step="0.1"
                className="portal-input"
                {...register("groundwaterDepthM")}
              />
              <FieldError message={errors.groundwaterDepthM?.message} />
            </div>

            <div>
              <Label
                htmlFor="groundwaterMineralizationGL"
                helper="g/l"
                required
              >
                Sizot suvlari minerallashuvi
              </Label>
              <input
                id="groundwaterMineralizationGL"
                type="number"
                step="0.1"
                className="portal-input"
                {...register("groundwaterMineralizationGL")}
              />
              <FieldError
                message={errors.groundwaterMineralizationGL?.message}
              />
            </div>
          </Section>

          <Section index={4} title="Meliorativ holat">
            <div>
              <Label htmlFor="meliorativeStatus" required>
                Meliorativ holati
              </Label>
              <select
                id="meliorativeStatus"
                className="portal-select"
                {...register("meliorativeStatus")}
              >
                <option value="yaxshi">Yaxshi</option>
                <option value="qoniqarli">Qoniqarli</option>
                <option value="tadbir_talab_etiladi">
                  Tadbir talab etiladi
                </option>
                <option value="qayta_tiklash_zarur">Qayta tiklash zarur</option>
              </select>
              <FieldError message={errors.meliorativeStatus?.message} />
            </div>

            <div className="flex items-center gap-2 pt-6">
              <input
                id="drainageNetworkOk"
                type="checkbox"
                className="h-4 w-4 rounded-sm border-neutral-300 text-primary-700 focus:ring-primary-600"
                {...register("drainageNetworkOk")}
              />
              <Label htmlFor="drainageNetworkOk">
                Zovur tarmog&apos;i ishlaydi
              </Label>
            </div>
          </Section>

          <Section index={5} title="Joriy ekin (ixtiyoriy)">
            <div>
              <Label htmlFor="currentCropType">Hozirgi ekin turi</Label>
              <input
                id="currentCropType"
                type="text"
                className="portal-input"
                {...register("currentCropType")}
              />
              <FieldError message={errors.currentCropType?.message} />
            </div>

            <div>
              <Label htmlFor="currentYieldTHa" helper="t/ga">
                Hozirgi hosildorlik
              </Label>
              <input
                id="currentYieldTHa"
                type="number"
                step="0.1"
                className="portal-input"
                {...register("currentYieldTHa")}
              />
              <FieldError message={errors.currentYieldTHa?.message} />
            </div>
          </Section>

          {submitError && (
            <div className="flex items-start gap-2 rounded border border-status-n2-border bg-status-n2-bg px-4 py-3 text-sm text-status-n2-fg">
              <span aria-hidden>⚠</span>
              <span>{submitError}</span>
            </div>
          )}

          <div className="flex flex-col-reverse items-stretch gap-3 border-t border-neutral-200 pt-5 sm:flex-row sm:items-center sm:justify-end">
            <p className="mr-auto text-xs text-neutral-500 sm:text-sm">
              <span className="text-status-n2-fg">*</span> — majburiy maydonlar
            </p>
            <button
              type="button"
              onClick={() => router.push("/")}
              className="portal-button-secondary"
            >
              Bekor qilish
            </button>
            <button
              type="submit"
              disabled={isSubmitting}
              className="portal-button-primary"
            >
              {isSubmitting ? "Hisoblanmoqda..." : "Natijalarni hisoblash"}
            </button>
          </div>
        </form>
      </div>
    </main>
  );
}
