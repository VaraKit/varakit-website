import { Hero } from "@/components/home/hero-component";
import { Demo } from "@/components/home/demo-component";
import { FAQ } from "@/components/home/faq-component";
import { HowItWorks } from "@/components/home/how-it-works";
import { PlatformOverview } from "@/components/home/platform-overview-component";
import { WebBuilderSection } from "@/components/home/web-builder-component";


export default function Home() {
  return (
    <>
      <Hero />
      <PlatformOverview />
      <WebBuilderSection />
      <HowItWorks />
      <Demo />
      <FAQ />
    </>
  );
}
