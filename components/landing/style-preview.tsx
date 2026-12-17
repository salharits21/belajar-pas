import { QuizEntryLink } from "@/components/quiz-entry-link";
import { STYLE_ORDER, STYLE_PROFILES } from "@/data/questions";
import { buttonPrimary } from "@/lib/ui";

export function StylePreview() {
  return (
    <section id="tipe-belajar" className="scroll-mt-16">
      <div className="mx-auto w-full max-w-6xl px-5 py-14 sm:px-8 sm:py-16 lg:py-20">
        <div className="max-w-2xl">
          <h2 className="text-3xl font-extrabold tracking-tight text-ink sm:text-4xl">
            Tiga tipe, satu tujuan: materi nempel
          </h2>
          <p className="mt-4 text-base leading-relaxed text-ink-soft">
            Sebagian orang memakai campuran ketiganya. Kuis ini menunjukkan mana
            yang paling dominan buat kamu.
          </p>
        </div>

        <dl className="mt-10 border-t border-line">
          {STYLE_ORDER.map((style) => {
            const profile = STYLE_PROFILES[style];

            return (
              <div
                key={style}
                className="grid gap-3 border-b border-line py-7 md:grid-cols-[12rem_1fr] md:gap-10"
              >
                <dt className="text-2xl font-extrabold tracking-tight text-ink">
                  {profile.name}
                </dt>
                <dd className="text-base leading-relaxed text-ink-soft">
                  {profile.description}
                </dd>
              </div>
            );
          })}
        </dl>

        <div className="mt-10 flex flex-col gap-4 border-t-2 border-ink pt-6 sm:flex-row sm:items-center sm:justify-between">
          <p className="max-w-xl text-lg font-bold text-ink">
            Belum yakin yang mana kamu? Delapan pertanyaan sudah cukup untuk
            melihat polanya.
          </p>
          <QuizEntryLink className={buttonPrimary}>
            Mulai kuis gratis
          </QuizEntryLink>
        </div>
      </div>
    </section>
  );
}
