import type { Metadata } from "next";
import { ResultView } from "@/components/result/result-view";
import { SiteFooter } from "@/components/site-footer";
import { SiteHeader } from "@/components/site-header";

export const metadata: Metadata = {
  title: "Hasil Gaya Belajar",
  description:
    "Hasil kuis gaya belajar BelajarPas beserta tips belajar yang bisa langsung dicoba.",
};

export default function HasilPage() {
  return (
    <>
      <SiteHeader compact />
      <main id="konten" className="flex-1">
        <ResultView />
      </main>
      <SiteFooter />
    </>
  );
}
