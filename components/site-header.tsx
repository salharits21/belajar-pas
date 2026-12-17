import Link from "next/link";
import { QuizEntryLink } from "@/components/quiz-entry-link";
import { buttonPrimary } from "@/lib/ui";

interface SiteHeaderProps {
  compact?: boolean;
}

export function SiteHeader({ compact = false }: SiteHeaderProps) {
  return (
    <header className="border-b border-line bg-paper">
      <a
        href="#konten"
        className="sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-4 focus:z-10 focus:inline-flex focus:min-h-11 focus:items-center focus:rounded-xl focus:border focus:border-line-strong focus:bg-white focus:px-4 focus:py-2 focus:text-sm focus:font-semibold focus:text-brand"
      >
        Langsung ke konten
      </a>
      <div className="mx-auto flex min-h-16 w-full max-w-6xl items-center justify-between gap-4 px-5 py-3 sm:px-8">
        <Link
          href="/"
          className="inline-flex min-h-11 items-center text-lg font-extrabold tracking-tight"
        >
          Belajar<span className="text-brand">Pas</span>
        </Link>

        {compact ? (
          <Link
            href="/"
            className="inline-flex min-h-11 items-center rounded-xl px-2 text-sm font-semibold text-ink-soft underline-offset-4 hover:text-ink hover:underline"
          >
            Kembali ke beranda
          </Link>
        ) : (
          <div className="flex items-center gap-2">
            <nav
              aria-label="Navigasi utama"
              className="hidden items-center gap-1 md:flex"
            >
              <a
                href="#cara-kerja"
                className="inline-flex min-h-11 items-center rounded-xl px-3 text-sm font-medium text-ink-soft transition-colors hover:bg-white hover:text-ink"
              >
                Cara kerja
              </a>
              <a
                href="#tipe-belajar"
                className="inline-flex min-h-11 items-center rounded-xl px-3 text-sm font-medium text-ink-soft transition-colors hover:bg-white hover:text-ink"
              >
                Tipe belajar
              </a>
            </nav>
            <QuizEntryLink className={`${buttonPrimary} px-4`}>
              Mulai kuis
            </QuizEntryLink>
          </div>
        )}
      </div>
    </header>
  );
}
