"use client";

import { useSyncExternalStore } from "react";
import Link from "next/link";
import { QuizEntryLink } from "@/components/quiz-entry-link";
import {
  STYLE_ORDER,
  STYLE_PROFILES,
  type LearningStyle,
} from "@/data/questions";
import { RESULT_STORAGE_KEY, parseStoredResult } from "@/lib/quiz";
import { buttonPrimary, buttonSecondary } from "@/lib/ui";

type Status = "loading" | "empty" | "ready";

const SERVER_SNAPSHOT = "server";

const BAR_COLORS: Record<LearningStyle, string> = {
  visual: "#3346c4",
  auditori: "#b45309",
  kinestetik: "#101828",
};

function subscribeToResult() {
  return () => {};
}

function getResultSnapshot() {
  try {
    return sessionStorage.getItem(RESULT_STORAGE_KEY);
  } catch {
    return null;
  }
}

function getServerResultSnapshot() {
  return SERVER_SNAPSHOT;
}

function joinNames(names: string[]) {
  if (names.length <= 1) return names[0] ?? "";
  if (names.length === 2) return `${names[0]} dan ${names[1]}`;
  return `${names.slice(0, -1).join(", ")}, dan ${names[names.length - 1]}`;
}

export function ResultView() {
  const rawResult = useSyncExternalStore(
    subscribeToResult,
    getResultSnapshot,
    getServerResultSnapshot,
  );

  const isHydrating = rawResult === SERVER_SNAPSHOT;
  const result = isHydrating ? null : parseStoredResult(rawResult);
  const status: Status = isHydrating ? "loading" : result ? "ready" : "empty";

  return (
    <div className="mx-auto w-full max-w-3xl px-5 py-8 sm:px-8 sm:py-12">
      {status === "loading" && (
        <div
          role="status"
          aria-live="polite"
          className="rounded-3xl border border-line bg-white p-6 sm:p-10"
        >
          <h1 className="sr-only">Hasil Gaya Belajar</h1>
          <p className="text-base font-semibold text-ink-soft">
            Memuat hasil...
          </p>
        </div>
      )}

      {status === "empty" && (
        <div className="rounded-3xl border border-line bg-white p-6 sm:p-10">
          <h1 className="text-3xl font-extrabold tracking-tight text-ink">
            Hasilmu belum ada di sini
          </h1>
          <p className="mt-3 max-w-xl text-base leading-relaxed text-ink-soft">
            Selesaikan kuis 8 pertanyaan dulu, nanti hasil dan tipsnya muncul
            di halaman ini. Kalau kamu baru membuka tab atau browser lain, data
            dari sesi sebelumnya tidak ikut terbawa.
          </p>
          <div className="mt-8">
            <QuizEntryLink className={buttonPrimary}>
              Mulai kuis
            </QuizEntryLink>
          </div>
        </div>
      )}

      {status === "ready" && result && (
        <div className="rounded-3xl border border-line bg-white p-6 sm:p-10">
          <p className="break-words text-base font-semibold text-ink-soft">
            Halo, {result.name}!
          </p>
          <h1 className="mt-2 text-3xl font-extrabold leading-tight tracking-tight text-ink sm:text-4xl">
            Gaya belajar dominanmu:{" "}
            <span className="rounded-sm bg-accent-soft px-1.5 [box-decoration-break:clone]">
              {STYLE_PROFILES[result.dominant].name}
            </span>
          </h1>
          <p className="mt-4 text-base leading-relaxed text-ink-soft">
            {STYLE_PROFILES[result.dominant].description}
          </p>

          {result.tied.length > 1 && (
            <p className="mt-4 rounded-xl bg-brand-soft px-4 py-3 text-sm leading-relaxed text-ink">
              Skor{" "}
              {joinNames(result.tied.map((style) => STYLE_PROFILES[style].name))}{" "}
              kamu sama. Hasil ini memakai {STYLE_PROFILES[result.dominant].name}{" "}
              mengikuti urutan Visual, Auditori, Kinestetik. Tips untuk tipe lain
              tetap bisa kamu coba.
            </p>
          )}

          <section aria-labelledby="sebaran-heading" className="mt-10">
            <div className="flex items-baseline justify-between gap-4">
              <h2
                id="sebaran-heading"
                className="text-xl font-bold text-ink"
              >
                Sebaran jawabanmu
              </h2>
              <span className="text-sm text-ink-soft">Dari 8 jawaban</span>
            </div>

            <ul className="mt-4 space-y-4">
              {STYLE_ORDER.map((style) => {
                const percentage = result.percentages[style];
                const isDominant = style === result.dominant;

                return (
                  <li key={style}>
                    <div className="flex items-center justify-between gap-4 text-sm font-semibold text-ink">
                      <span className="flex items-center gap-2">
                        {STYLE_PROFILES[style].name}
                        {isDominant && (
                          <span className="rounded-md bg-brand-soft px-2 py-0.5 text-xs font-semibold text-brand">
                            Dominan
                          </span>
                        )}
                      </span>
                      <span className="tabular-nums">{percentage}%</span>
                    </div>
                    <div
                      aria-hidden="true"
                      className="mt-2 h-2.5 w-full overflow-hidden rounded-full bg-slate-100"
                    >
                      <div
                        className="h-full rounded-full"
                        style={{
                          width: `${percentage}%`,
                          backgroundColor: BAR_COLORS[style],
                        }}
                      />
                    </div>
                  </li>
                );
              })}
            </ul>

            <p className="mt-3 text-sm text-ink-soft">
              Persentase dibulatkan dari jumlah jawaban untuk setiap tipe.
            </p>
          </section>

          <section
            aria-labelledby="tips-heading"
            className="mt-10 border-t border-line pt-8"
          >
            <h2 id="tips-heading" className="text-xl font-bold text-ink">
              Tips belajar untuk tipe {STYLE_PROFILES[result.dominant].name}
            </h2>
            <ol className="mt-4 space-y-4">
              {STYLE_PROFILES[result.dominant].tips.map((tip, position) => (
                <li key={tip} className="flex gap-4">
                  <span
                    aria-hidden="true"
                    className="mt-0.5 flex h-7 w-7 shrink-0 items-center justify-center rounded-lg bg-brand-soft text-sm font-bold tabular-nums text-brand"
                  >
                    {position + 1}
                  </span>
                  <p className="text-base leading-relaxed text-ink">{tip}</p>
                </li>
              ))}
            </ol>
          </section>

          <div className="mt-10 flex flex-col gap-3 border-t border-line pt-8 sm:flex-row">
            <QuizEntryLink className={buttonPrimary}>
              Ulangi kuis
            </QuizEntryLink>
            <Link href="/" className={buttonSecondary}>
              Kembali ke beranda
            </Link>
          </div>
        </div>
      )}
    </div>
  );
}
