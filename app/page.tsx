import { Benefits } from "@/components/landing/benefits";
import { Hero } from "@/components/landing/hero";
import { Steps } from "@/components/landing/steps";
import { StylePreview } from "@/components/landing/style-preview";
import { SiteFooter } from "@/components/site-footer";
import { SiteHeader } from "@/components/site-header";

export default function Home() {
  return (
    <>
      <SiteHeader />
      <main id="konten" className="flex-1">
        <Hero />
        <Benefits />
        <Steps />
        <StylePreview />
      </main>
      <SiteFooter />
    </>
  );
}
