// app/page.tsx
import Link from "next/link";

const STEPS = [
  {
    number: "1",
    title: "Ma'lumotlarni kiritish",
    description:
      "Uchastka, tuproq, sho'rlanish, sizot suvlari va meliorativ holat bo'yicha ma'lumotlarni formaga kiritasiz.",
  },
  {
    number: "2",
    title: "Tizim tahlili",
    description:
      "Tizim vaznli chiziqli model asosida yer yaroqliligi ballini hisoblab, har bir mezon bo'yicha batafsil tahlil beradi.",
  },
  {
    number: "3",
    title: "Natija va tavsiyalar",
    description:
      "Yaroqlilik sinfi va sho'rlanishga chidamlilik bo'yicha saralangan ekinlar ro'yxati, kutilgan hosil va foyda ko'rsatkichlari bilan taqdim etiladi.",
  },
];

const REQUIRED_INPUTS = [
  "Sho'rlanish darajasi (EC, dS/m) yoki sho'rlanish toifasi",
  "Tuproq bonitet balli (0-100)",
  "Tuproq pH ko'rsatkichi va mexanik tarkibi",
  "Sizot suvlari chuqurligi va minerallashuvi (g/l)",
  "Meliorativ holat va zovur tarmog'i mavjudligi",
];

const SUITABILITY_CLASSES: {
  code: "S1" | "S2" | "S3" | "N1" | "N2";
  label: string;
  description: string;
  badge: string;
}[] = [
  {
    code: "S1",
    label: "Juda yaxshi",
    description: "Deyarli barcha ekinlar uchun yuqori unumdorlik kutiladi.",
    badge: "bg-status-s1-bg text-status-s1-fg border-status-s1-border",
  },
  {
    code: "S2",
    label: "Yaxshi",
    description: "Yaxshi hosildorlik, ba'zi cheklovlar bilan.",
    badge: "bg-status-s2-bg text-status-s2-fg border-status-s2-border",
  },
  {
    code: "S3",
    label: "O'rtacha",
    description:
      "O'rtacha hosildorlik, tanlab ekin joylashtirish tavsiya etiladi.",
    badge: "bg-status-s3-bg text-status-s3-fg border-status-s3-border",
  },
  {
    code: "N1",
    label: "Yaroqsiz — tadbir talab qiladi",
    description: "Meliorativ tadbirlarsiz ekin unumdorligi past bo'ladi.",
    badge: "bg-status-n1-bg text-status-n1-fg border-status-n1-border",
  },
  {
    code: "N2",
    label: "Yaroqsiz",
    description: "Joriy holatda qishloq xo'jaligi uchun tavsiya etilmaydi.",
    badge: "bg-status-n2-bg text-status-n2-fg border-status-n2-border",
  },
];

export default function HomePage() {
  return (
    <main id="main-content">
      {/* Hero */}
      <section className="border-b border-neutral-200 bg-white">
        <div className="mx-auto max-w-portal px-4 py-14 sm:py-20">
          <p className="portal-eyebrow">Rasmiy elektron xizmat</p>
          <h1 className="mt-3 max-w-2xl font-serif text-3xl font-bold leading-tight text-neutral-900 sm:text-4xl">
            Yer yaroqliligini baholash va ekin tanlash xizmati
          </h1>
          <p className="mt-4 max-w-xl text-base text-neutral-600">
            Tuproq, sho&apos;rlanish va sizot suvlari ma&apos;lumotlari asosida
            yer uchastkangiz uchun yaroqlilik sinfini aniqlang va
            sho&apos;rlanishga chidamlilik bo&apos;yicha eng foydali ekinlarni
            tanlang.
          </p>
          <div className="mt-8 flex flex-col gap-3 sm:flex-row">
            <Link href="/parcels/new" className="portal-button-primary">
              Murojaat topshirish
            </Link>
            <a href="#qanday-ishlaydi" className="portal-button-secondary">
              Xizmat qanday ishlaydi
            </a>
          </div>
        </div>
      </section>

      <div className="mx-auto max-w-portal px-4 py-12">
        {/* How it works */}
        <section id="qanday-ishlaydi">
          <p className="portal-eyebrow">Jarayon</p>
          <h2 className="mt-1 font-serif text-2xl font-bold text-neutral-900">
            Xizmat qanday ishlaydi
          </h2>
          <div className="mt-6 grid grid-cols-1 gap-5 sm:grid-cols-3">
            {STEPS.map((step) => (
              <div key={step.number} className="portal-card p-5">
                <span className="flex h-9 w-9 items-center justify-center rounded-full border border-primary-300 bg-primary-50 font-serif text-base font-bold text-primary-700">
                  {step.number}
                </span>
                <h3 className="mt-4 text-sm font-semibold uppercase tracking-wide text-neutral-800">
                  {step.title}
                </h3>
                <p className="mt-2 text-sm text-neutral-600">
                  {step.description}
                </p>
              </div>
            ))}
          </div>
        </section>

        {/* What you'll need + Suitability classes */}
        <section className="mt-12 grid grid-cols-1 gap-6 lg:grid-cols-5">
          <div className="portal-card lg:col-span-2">
            <div className="portal-card-header">
              <span className="text-sm font-semibold uppercase tracking-wide text-neutral-800">
                Boshlashdan oldin kerak bo&apos;ladi
              </span>
            </div>
            <ul className="flex flex-col gap-3 p-5">
              {REQUIRED_INPUTS.map((item) => (
                <li
                  key={item}
                  className="flex items-start gap-2 text-sm text-neutral-700"
                >
                  <span
                    aria-hidden
                    className="mt-0.5 flex h-4 w-4 shrink-0 items-center justify-center rounded-sm border border-primary-300 bg-primary-50 text-[10px] font-bold text-primary-700"
                  >
                    ✓
                  </span>
                  {item}
                </li>
              ))}
            </ul>
          </div>

          <div className="portal-card lg:col-span-3">
            <div className="portal-card-header">
              <span className="text-sm font-semibold uppercase tracking-wide text-neutral-800">
                Yaroqlilik sinflari
              </span>
            </div>
            <div className="flex flex-col divide-y divide-neutral-100 p-5">
              {SUITABILITY_CLASSES.map((item) => (
                <div
                  key={item.code}
                  className="flex items-center gap-4 py-3 first:pt-0 last:pb-0"
                >
                  <span
                    className={`inline-flex w-14 shrink-0 items-center justify-center rounded border px-2 py-1 text-xs font-semibold ${item.badge}`}
                  >
                    {item.code}
                  </span>
                  <div>
                    <p className="text-sm font-semibold text-neutral-800">
                      {item.label}
                    </p>
                    <p className="text-xs text-neutral-500">
                      {item.description}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Disclaimer / CTA repeat */}
        <section className="mt-12 flex flex-col items-start gap-4 rounded border border-neutral-200 bg-white p-6 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <p className="text-sm font-semibold text-neutral-800">
              Tayyor bo&apos;lganingizda murojaatni boshlang
            </p>
            <p className="mt-1 text-xs text-neutral-500">
              Bu MVP xizmat — natijalar faqat maslahat xarakteriga ega va rasmiy
              agronomik xulosa o&apos;rnini bosmaydi.
            </p>
          </div>
          <Link href="/parcels/new" className="portal-button-primary shrink-0">
            Murojaat topshirish
          </Link>
        </section>
      </div>
    </main>
  );
}
