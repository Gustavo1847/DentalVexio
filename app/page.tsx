
import { Hero } from "@/components/home/Hero";
import { QuickProof } from "@/components/home/QuickProof";
import { FeaturesGrid } from "@/components/home/FeaturesGrid";
import { IntegrationsAddons } from "@/components/home/IntegrationsAddons";
import { HowItWorks } from "@/components/home/HowItWorks";
import { PricingTable } from "@/components/home/PricingTable";
import { Testimonials } from "@/components/home/Testimonials";
import { FAQ } from "@/components/home/FAQ";
import { CTA } from "@/components/home/CTA";

export default function Home() {
  return (
    <>
      <Hero />
      <QuickProof />
      <FeaturesGrid />
      <IntegrationsAddons />
      <HowItWorks />
      <Testimonials />
      <PricingTable />
      <FAQ />
      <CTA />
    </>
  );
}
