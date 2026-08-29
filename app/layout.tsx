// app/layout.tsx
import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Yer Yaroqliligi va Ekin Tavsiyasi Tizimi",
  description:
    "Qishloq xo'jaligi yer maydonlarining yaroqliligini baholash va sho'rlanish darajasiga mos ekin tavsiyalarini olish uchun rasmiy portal.",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="uz">
      <body className="flex min-h-screen flex-col bg-neutral-50">
        <SkipLink />
        <TopBar />
        <SiteHeader />
        <div className="flex-1">{children}</div>
        <SiteFooter />
      </body>
    </html>
  );
}

function SkipLink() {
  return (
    <a
      href="#main-content"
      className="sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-4 focus:z-50 focus:rounded focus:bg-white focus:px-4 focus:py-2 focus:text-sm focus:font-semibold focus:text-primary-800 focus:shadow-raised"
    >
      Asosiy tarkibga o&apos;tish
    </a>
  );
}

function TopBar() {
  return (
    <div className="h-[var(--portal-topbar-height)] w-full bg-primary-950 text-neutral-300">
      <div className="mx-auto flex h-full max-w-portal items-center justify-between px-4 text-xs">
        <span>Qishloq Xo&apos;jaligi Raqamlashtirish Boshqarmasi</span>
        <span className="hidden sm:inline">
          Rasmiy elektron xizmatlar portali
        </span>
      </div>
    </div>
  );
}

function SiteHeader() {
  return (
    <header className="w-full border-b border-primary-900 bg-primary-900">
      <div className="mx-auto flex h-[var(--portal-header-height)] max-w-portal items-center gap-4 px-4">
        <EmblemMark />
        <div className="flex flex-col justify-center">
          <span className="font-serif text-lg font-bold leading-tight text-white sm:text-xl">
            Yer Yaroqliligi va Ekin Tavsiyasi Tizimi
          </span>
          <span className="portal-eyebrow text-accent-300">
            Land Suitability &amp; Crop Recommendation System
          </span>
        </div>
        <nav className="ml-auto hidden items-center gap-6 text-sm font-medium text-primary-100 md:flex">
          <a href="/parcels/new" className="hover:text-white">
            Yangi murojaat
          </a>
          <a href="/parcels/result" className="hover:text-white">
            Natijalar
          </a>
          <a href="#" className="hover:text-white">
            Yordam
          </a>
        </nav>
      </div>
    </header>
  );
}

function EmblemMark() {
  // Simple geometric seal placeholder — square rosette, no external image assets.
  return (
    <div
      aria-hidden
      className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full border-2 border-accent-400 bg-primary-800"
    >
      <span className="font-serif text-lg font-bold text-accent-300">YY</span>
    </div>
  );
}

function SiteFooter() {
  return (
    <footer className="mt-auto border-t border-neutral-200 bg-white">
      <div className="mx-auto max-w-portal px-4 py-6 text-xs text-neutral-500">
        <div className="flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between">
          <p>
            © {new Date().getFullYear()} Qishloq Xo&apos;jaligi Raqamlashtirish
            Boshqarmasi. Barcha huquqlar himoyalangan.
          </p>
          <p className="text-neutral-400">
            Ushbu tizim MVP bosqichida — natijalar faqat maslahat xarakteriga
            ega.
          </p>
        </div>
      </div>
    </footer>
  );
}
