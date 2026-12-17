"use client";

import { useEffect, useRef, useState, type FormEvent } from "react";
import { useRouter } from "next/navigation";
import {
  QUESTIONS,
  type LearningStyle,
} from "@/data/questions";
import {
  RESULT_STORAGE_KEY,
  isValidEmail,
  isValidName,
  type QuizResult,
} from "@/lib/quiz";
import {
  buttonPrimary,
  buttonSecondary,
  inputBase,
  inputError,
} from "@/lib/ui";

type Step = "quiz" | "form";

interface FieldErrors {
  name?: string;
  email?: string;
}

export function QuizFlow() {
  const router = useRouter();
  const [step, setStep] = useState<Step>("quiz");
  const [index, setIndex] = useState(0);
  const [answers, setAnswers] = useState<(LearningStyle | null)[]>(() =>
    QUESTIONS.map(() => null),
  );
  const [choiceError, setChoiceError] = useState(false);
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [errors, setErrors] = useState<FieldErrors>({});
  const [submitting, setSubmitting] = useState(false);
  const [submitError, setSubmitError] = useState<string | null>(null);

  const optionsRef = useRef<HTMLFieldSetElement>(null);
  const nameInputRef = useRef<HTMLInputElement>(null);
  const emailInputRef = useRef<HTMLInputElement>(null);
  const moveFocus = useRef(false);

  useEffect(() => {
    if (!moveFocus.current) return;
    moveFocus.current = false;

    if (step === "form") {
      nameInputRef.current?.focus();
      return;
    }

    const fieldset = optionsRef.current;
    const target =
      fieldset?.querySelector<HTMLInputElement>('input[type="radio"]:checked') ??
      fieldset?.querySelector<HTMLInputElement>('input[type="radio"]');
    target?.focus();
  }, [step, index]);

  const question = QUESTIONS[index];
  const selected = answers[index];
  const isLastQuestion = index === QUESTIONS.length - 1;
  const progressValue = step === "form" ? QUESTIONS.length : index + 1;
  const progressPercent = Math.round(
    (progressValue / QUESTIONS.length) * 100,
  );

  function choose(style: LearningStyle) {
    setAnswers((previous) =>
      previous.map((answer, position) => (position === index ? style : answer)),
    );
    setChoiceError(false);
  }

  function goNext() {
    if (!answers[index]) {
      setChoiceError(true);
      return;
    }

    moveFocus.current = true;
    if (isLastQuestion) {
      setStep("form");
    } else {
      setIndex((current) => current + 1);
    }
  }

  function goBack() {
    moveFocus.current = true;
    setSubmitError(null);

    if (step === "form") {
      setStep("quiz");
      return;
    }

    if (index > 0) {
      setIndex((current) => current - 1);
    }
  }

  function updateName(value: string) {
    setName(value);
    if (errors.name) setErrors((previous) => ({ ...previous, name: undefined }));
  }

  function updateEmail(value: string) {
    setEmail(value);
    if (errors.email)
      setErrors((previous) => ({ ...previous, email: undefined }));
  }

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setSubmitError(null);

    const nextErrors: FieldErrors = {};
    const trimmedName = name.trim();
    const trimmedEmail = email.trim();
    const nameIsValid = isValidName(name);
    const emailIsValid = isValidEmail(email);

    if (!nameIsValid) {
      nextErrors.name =
        trimmedName.length === 0
          ? "Isi nama kamu dulu, ya."
          : "Nama minimal 2 karakter.";
    }

    if (!emailIsValid) {
      nextErrors.email =
        trimmedEmail.length === 0
          ? "Isi alamat email kamu dulu."
          : "Format email belum benar. Contoh: nama@email.com";
    }

    setErrors(nextErrors);

    if (nextErrors.name) {
      nameInputRef.current?.focus();
      return;
    }

    if (nextErrors.email) {
      emailInputRef.current?.focus();
      return;
    }

    const finalAnswers = answers.filter(
      (answer): answer is LearningStyle => answer !== null,
    );

    if (finalAnswers.length !== QUESTIONS.length) {
      setStep("quiz");
      return;
    }

    setSubmitting(true);

    try {
      const response = await fetch("/api/submit-quiz", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name: name.trim(),
          email: email.trim(),
          answers: finalAnswers,
        }),
      });

      const data = (await response.json().catch(() => null)) as {
        result?: QuizResult;
        error?: string;
      } | null;

      if (!response.ok || !data?.result) {
        throw new Error(data?.error ?? "Hasil belum bisa dihitung.");
      }

      sessionStorage.setItem(RESULT_STORAGE_KEY, JSON.stringify(data.result));
      router.replace("/hasil");
    } catch {
      setSubmitError(
        "Hasil belum bisa dihitung. Periksa koneksimu, lalu coba lagi.",
      );
      setSubmitting(false);
    }
  }

  return (
    <div className="mx-auto w-full max-w-2xl px-5 py-8 sm:px-8 sm:py-12">
      <div className="flex items-center justify-between gap-4 text-sm font-semibold text-ink-soft">
        <span>
          {step === "form"
            ? "Langkah terakhir: data diri"
            : `Pertanyaan ${index + 1} dari ${QUESTIONS.length}`}
        </span>
        <span className="tabular-nums">{progressPercent}%</span>
      </div>
      <div
        role="progressbar"
        aria-label="Progres kuis"
        aria-valuemin={1}
        aria-valuemax={QUESTIONS.length}
        aria-valuenow={progressValue}
        className="mt-3 h-2 w-full overflow-hidden rounded-full bg-slate-200"
      >
        <div
          className="h-full rounded-full bg-brand transition-[width] duration-300"
          style={{ width: `${progressPercent}%` }}
        />
      </div>

      <div className="mt-8 rounded-3xl border border-line bg-white p-5 sm:p-8">
        {step === "quiz" ? (
          <div key={question.id} className="animate-question-in">
            <form
              onSubmit={(event) => {
                event.preventDefault();
                goNext();
              }}
            >
              <fieldset
                ref={optionsRef}
                aria-describedby={choiceError ? "pilihan-error" : undefined}
              >
                <legend className="text-xl font-extrabold leading-snug tracking-tight text-ink sm:text-2xl">
                  {question.prompt}
                </legend>

                <div className="mt-6 space-y-3">
                  {question.options.map((option) => {
                    const isSelected = selected === option.style;

                    return (
                      <label key={option.label} className="block cursor-pointer">
                        <input
                          type="radio"
                          name="jawaban"
                          value={option.style}
                          checked={isSelected}
                          onChange={() => choose(option.style)}
                          className="peer sr-only"
                        />
                        <span
                          className={`flex items-start gap-3 rounded-xl border p-4 transition-colors peer-focus-visible:[outline:2px_solid_#3346c4] peer-focus-visible:[outline-offset:2px] ${
                            isSelected
                              ? "border-brand bg-brand-soft"
                              : "border-line-strong bg-white hover:border-ink-soft hover:bg-paper"
                          }`}
                        >
                          <span
                            aria-hidden="true"
                            className={`inline-flex h-7 w-7 shrink-0 items-center justify-center rounded-lg text-xs font-bold ${
                              isSelected
                                ? "bg-brand text-white"
                                : "border border-line bg-paper text-ink-soft"
                            }`}
                          >
                            {option.label}
                          </span>
                          <span className="text-base leading-relaxed text-ink">
                            {option.text}
                          </span>
                          {isSelected && (
                            <span className="ml-auto shrink-0 text-xs font-semibold text-brand">
                              Dipilih
                            </span>
                          )}
                        </span>
                      </label>
                    );
                  })}
                </div>
              </fieldset>

              {choiceError && (
                <p
                  id="pilihan-error"
                  role="alert"
                  className="mt-4 text-sm font-medium text-danger"
                >
                  Pilih salah satu jawaban dulu, ya.
                </p>
              )}

              <div className="mt-8 flex flex-col-reverse gap-3 sm:flex-row sm:items-center sm:justify-between">
                {index > 0 ? (
                  <button
                    type="button"
                    onClick={goBack}
                    className={buttonSecondary}
                  >
                    Kembali
                  </button>
                ) : (
                  <span aria-hidden="true" />
                )}
                <button type="submit" className={buttonPrimary}>
                  {isLastQuestion ? "Lanjut ke data diri" : "Lanjut"}
                </button>
              </div>
            </form>
          </div>
        ) : (
          <div key="form" className="animate-question-in">
            <form onSubmit={handleSubmit} noValidate>
              <h2 className="text-2xl font-extrabold tracking-tight text-ink">
                Satu langkah lagi
              </h2>
              <p className="mt-2 text-base leading-relaxed text-ink-soft">
                Isi nama dan email supaya hasilnya bisa ditampilkan dengan
                namamu. Data tidak disimpan di database.
              </p>

              <div className="mt-6 space-y-5">
                <div>
                  <label
                    htmlFor="nama"
                    className="block text-sm font-semibold text-ink"
                  >
                    Nama lengkap
                  </label>
                  <input
                    ref={nameInputRef}
                    id="nama"
                    name="nama"
                    type="text"
                    autoComplete="name"
                    value={name}
                    onChange={(event) => updateName(event.target.value)}
                    aria-invalid={errors.name ? true : undefined}
                    aria-describedby={errors.name ? "nama-error" : undefined}
                    placeholder="Tulis nama kamu"
                    className={`${inputBase} ${errors.name ? inputError : ""}`}
                  />
                  {errors.name && (
                    <p
                      id="nama-error"
                      role="alert"
                      className="mt-2 text-sm font-medium text-danger"
                    >
                      {errors.name}
                    </p>
                  )}
                </div>

                <div>
                  <label
                    htmlFor="email"
                    className="block text-sm font-semibold text-ink"
                  >
                    Alamat email
                  </label>
                  <input
                    ref={emailInputRef}
                    id="email"
                    name="email"
                    type="email"
                    inputMode="email"
                    autoComplete="email"
                    value={email}
                    onChange={(event) => updateEmail(event.target.value)}
                    aria-invalid={errors.email ? true : undefined}
                    aria-describedby={errors.email ? "email-error" : undefined}
                    placeholder="nama@email.com"
                    className={`${inputBase} ${errors.email ? inputError : ""}`}
                  />
                  {errors.email && (
                    <p
                      id="email-error"
                      role="alert"
                      className="mt-2 text-sm font-medium text-danger"
                    >
                      {errors.email}
                    </p>
                  )}
                </div>
              </div>

              {submitError && (
                <p
                  role="alert"
                  className="mt-5 rounded-xl bg-danger-soft px-4 py-3 text-sm font-medium text-danger"
                >
                  {submitError}
                </p>
              )}

              <div className="mt-8 flex flex-col-reverse gap-3 sm:flex-row sm:items-center sm:justify-between">
                <button
                  type="button"
                  onClick={goBack}
                  className={buttonSecondary}
                  disabled={submitting}
                >
                  Kembali
                </button>
                <button
                  type="submit"
                  className={buttonPrimary}
                  disabled={submitting}
                >
                  {submitting
                    ? "Menghitung hasil..."
                    : "Lihat hasil gaya belajarku"}
                </button>
              </div>
            </form>
          </div>
        )}
      </div>
    </div>
  );
}
