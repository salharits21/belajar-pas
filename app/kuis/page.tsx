import type { Metadata } from "next";
import { QuizFlow } from "@/components/quiz/quiz-flow";
import { SiteHeader } from "@/components/site-header";

export const metadata: Metadata = {
  title: "Kuis Gaya Belajar",
  description:
    "Jawab 8 pertanyaan singkat untuk menemukan gaya belajar dominanmu.",
};

export default function KuisPage() {
  return (
    <>
      <SiteHeader compact />
      <main id="konten" className="flex-1">
        <h1 className="sr-only">Kuis Gaya Belajar</h1>
        <QuizFlow />
      </main>
    </>
  );
}
