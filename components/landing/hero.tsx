import { QuizEntryLink } from "@/components/quiz-entry-link";
import { buttonPrimary } from "@/lib/ui";

const previewOptions = [
  {
    label: "A",
    text: "Menulisnya besar-besar lalu memberi warna pada bagian penting.",
    selected: false,
  },
  {
    label: "B",
    text: "Mengulanginya dengan suara keras seperti menyanyi.",
    selected: true,
  },
  {
    label: "C",
    text: "Memakai rumus itu di beberapa soal sampai hafal sendiri.",
    selected: false,
  },
];

export function Hero() {
  return (
    <section className="overflow-hidden">
      <div className="mx-auto grid w-full max-w-6xl gap-12 px-5 pb-14 pt-10 sm:px-8 sm:pt-14 lg:grid-cols-[minmax(0,1.1fr)_minmax(0,0.9fr)] lg:items-center lg:gap-14 lg:pb-20 lg:pt-20">
        <div>
          <h1 className="text-4xl font-extrabold leading-[1.08] tracking-tight text-ink sm:text-5xl lg:text-6xl">
            Hafalan susah nempel? Mungkin cara belajarnya{" "}
            <span className="rounded-sm bg-accent-soft px-1.5 [box-decoration-break:clone]">
              belum pas
            </span>
          </h1>

          <p className="mt-6 max-w-xl text-lg leading-relaxed text-ink-soft">
            Jawab 8 pertanyaan singkat untuk tahu apakah kamu lebih mudah
            menyerap materi lewat melihat, mendengar, atau mencoba. Hasilnya
            langsung muncul dengan tips yang bisa kamu pakai di sesi belajar
            berikutnya.
          </p>

          <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:items-center">
            <QuizEntryLink className={`${buttonPrimary} px-6`}>
              Mulai kuis gratis
            </QuizEntryLink>
            <a
              href="#cara-kerja"
              className="inline-flex min-h-11 items-center justify-center rounded-xl px-4 text-sm font-semibold text-brand underline-offset-4 hover:underline"
            >
              Lihat cara kerjanya
            </a>
          </div>

          <p className="mt-4 text-sm text-ink-soft">
            8 pertanyaan, sekitar 2 menit. Tanpa login dan tanpa biaya.
          </p>
        </div>

        <div className="relative mx-auto w-full max-w-md lg:mx-0 lg:justify-self-end">
          <div
            aria-hidden="true"
            className="rounded-3xl border border-line bg-white p-5 shadow-lift sm:p-6 lg:rotate-[1.5deg]"
          >
            <p className="text-sm font-semibold text-ink-soft">
              Pertanyaan 3 dari 8
            </p>
            <div className="mt-3 h-2 w-full rounded-full bg-slate-100">
              <div className="h-2 w-[37.5%] rounded-full bg-brand" />
            </div>

            <p className="mt-6 text-lg font-bold leading-snug text-ink">
              Kalau harus menghafal rumus, kamu biasanya...
            </p>

            <ul className="mt-4 space-y-2.5">
              {previewOptions.map((option) => (
                <li
                  key={option.label}
                  className={`flex items-start gap-3 rounded-xl border p-3.5 ${
                    option.selected
                      ? "border-brand bg-brand-soft"
                      : "border-line bg-white"
                  }`}
                >
                  <span
                    className={`inline-flex h-7 w-7 shrink-0 items-center justify-center rounded-lg text-xs font-bold ${
                      option.selected
                        ? "bg-brand text-white"
                        : "border border-line bg-paper text-ink-soft"
                    }`}
                  >
                    {option.label}
                  </span>
                  <span className="text-sm leading-relaxed text-ink">
                    {option.text}
                  </span>
                  {option.selected && (
                    <span className="ml-auto shrink-0 text-xs font-semibold text-brand">
                      Dipilih
                    </span>
                  )}
                </li>
              ))}
            </ul>
          </div>
          <p className="mt-4 text-center text-xs leading-relaxed text-ink-soft lg:rotate-[1.5deg]">
            Contoh tampilan kuis. Pilihan di kartu ini hanya ilustrasi.
          </p>
        </div>
      </div>
    </section>
  );
}
