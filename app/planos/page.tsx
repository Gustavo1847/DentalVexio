
import { PricingTable } from "@/components/home/PricingTable";
import { FAQ } from "@/components/home/FAQ";
import { CTA } from "@/components/home/CTA";

export const metadata = {
    title: "Planos e Preços",
    description: "Escolha o plano ideal para sua clínica odontológica.",
};

export default function PlansPage() {
    return (
        <>
            <div className="pt-24">
                <PricingTable />
            </div>
            <FAQ />
            <CTA />
        </>
    );
}
