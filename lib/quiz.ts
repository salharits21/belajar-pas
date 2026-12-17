import {
  QUESTIONS,
  STYLE_ORDER,
  type LearningStyle,
} from "@/data/questions";

export const RESULT_STORAGE_KEY = "belajar-pas:hasil";

export interface QuizResult {
  name: string;
  scores: Record<LearningStyle, number>;
  percentages: Record<LearningStyle, number>;
  dominant: LearningStyle;
  tied: LearningStyle[];
}

export function isValidName(value: unknown): value is string {
  return typeof value === "string" && value.trim().length >= 2;
}

export function isValidEmail(value: unknown): value is string {
  return (
    typeof value === "string" &&
    /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value.trim())
  );
}

export function isValidAnswers(value: unknown): value is LearningStyle[] {
  if (!Array.isArray(value) || value.length !== QUESTIONS.length) return false;

  return value.every((answer, index) => {
    if (typeof answer !== "string") return false;
    if (!STYLE_ORDER.includes(answer as LearningStyle)) return false;
    return QUESTIONS[index].options.some((option) => option.style === answer);
  });
}

export function calculateResult(
  name: string,
  answers: LearningStyle[],
): QuizResult {
  const scores: Record<LearningStyle, number> = {
    visual: 0,
    auditori: 0,
    kinestetik: 0,
  };

  for (const answer of answers) {
    scores[answer] += 1;
  }

  const total = answers.length || 1;
  const percentages = Object.fromEntries(
    STYLE_ORDER.map((style) => [
      style,
      Math.round((scores[style] / total) * 100),
    ]),
  ) as Record<LearningStyle, number>;

  const topScore = Math.max(...STYLE_ORDER.map((style) => scores[style]));
  const tied = STYLE_ORDER.filter((style) => scores[style] === topScore);

  return {
    name: name.trim(),
    scores,
    percentages,
    dominant: tied[0],
    tied,
  };
}

export function parseStoredResult(raw: string | null): QuizResult | null {
  if (!raw) return null;

  try {
    const data = JSON.parse(raw) as Partial<QuizResult>;
    if (!isValidName(data.name)) return null;
    if (!data.scores || !data.percentages || !data.dominant) return null;
    if (!STYLE_ORDER.includes(data.dominant)) return null;

    for (const style of STYLE_ORDER) {
      if (typeof data.scores[style] !== "number") return null;
      if (typeof data.percentages[style] !== "number") return null;
    }

    const tied = Array.isArray(data.tied)
      ? data.tied.filter((style) => STYLE_ORDER.includes(style))
      : [];

    return {
      name: data.name,
      scores: data.scores,
      percentages: data.percentages,
      dominant: data.dominant,
      tied: tied.length > 0 ? tied : [data.dominant],
    };
  } catch {
    return null;
  }
}
