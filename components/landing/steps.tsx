import { QuizEntryLink } from "@/components/quiz-entry-link";
import { buttonOnDark } from "@/lib/ui";

const steps = [
  {
    number: "01",
    title: "Jawab 8 pertanyaan",
    body: "Pilih jawaban yang paling mendekati kebiasaanmu. Tidak ada jawaban salah.",
    detail: "Pilihan ganda A, B, dan C",
  },
  {
    number: "02",
    title: "Isi nama dan email",
    body: "Dua kolom singkat supaya hasilnya bisa disapa dengan namamu.",
    detail: "Nama dan email",
  },
  {
    number: "03",
    title: "Baca hasil dan tips",
    body: "Lihat tipe dominan, sebaran jawaban, dan saran belajar yang sesuai.",
    detail: "Tipe dominan dan empat tips",
  },
];

export function Steps() {
  return (
    <section
      id="cara-kerja"
      className="on-dark scroll-mt-16 bg-brand-deep text-white"
    >
      <div className="mx-auto w-full max-w-6xl px-5 py-14 sm:px-8 sm:py-16 lg:py-20">
        <div className="max-w-2xl">
          <h2 className="text-3xl font-extrabold tracking-tight sm:text-4xl">
            Dari pertanyaan pertama sampai tips
          </h2>
          <p className="mt-4 text-base leading-relaxed text-slate-200">
            Alurnya lurus, tanpa lompatan. Semua langkah ada di satu halaman
            kuis.
          </p>
        </div>

        <ol className="mt-10 grid gap-8 sm:grid-cols-3 sm:gap-8">
          {steps.map((step) => (
            <li
              key={step.number}
              className="relative border-t border-white/25 pt-6"
            >
              <span
                aria-hidden="true"
                className="absolute -top-[5px] left-0 h-2.5 w-2.5 rounded-[2px] bg-accent-soft"
              />
              <p className="text-sm font-semibold text-accent-soft">
                {step.number}
              </p>
              <h3 className="mt-2 text-xl font-bold">{step.title}</h3>
              <p className="mt-2 text-base leading-relaxed text-slate-200">
                {step.body}
              </p>
              <p className="mt-3 text-sm text-slate-300">{step.detail}</p>
            </li>
          ))}
        </ol>

        <div className="mt-10">
          <QuizEntryLink className={buttonOnDark}>
            Mulai dari pertanyaan pertama
          </QuizEntryLink>
        </div>
      </div>
    </section>
  );
}
