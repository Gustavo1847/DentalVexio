"use client";

import { Container } from "@/components/ui/container";
import { Section } from "@/components/ui/section";
import { UserPlus, Settings, TrendingUp } from "lucide-react";

const steps = [
    {
        icon: UserPlus,
        title: "Crie sua conta",
        description: "Cadastro rápido em 2 minutos. Sem necessidade de cartão de crédito."
    },
    {
        icon: Settings,
        title: "Personalize",
        description: "Configure seus dentistas, horários de atendimento e logo da clínica."
    },
    {
        icon: TrendingUp,
        title: "Comece a usar",
        description: "Organize sua agenda e financeiro imediatamente com interface intuitiva."
    }
];

export function HowItWorks() {
    return (
        <Section id="como-funciona" className="bg-surface/30 border-y border-gray-100">
            <Container>
                <div className="text-center max-w-3xl mx-auto mb-16">
                    <h2 className="font-heading text-3xl font-bold tracking-tight text-gray-900 sm:text-4xl">
                        Simples de configurar, <span className="text-primary">fácil de usar</span>
                    </h2>
                </div>

                <div className="relative grid grid-cols-1 md:grid-cols-3 gap-8 max-w-5xl mx-auto">
                    {/* Connecting Line (Desktop) */}
                    <div className="hidden md:block absolute top-12 left-[16%] right-[16%] h-0.5 bg-gray-200 -z-10"></div>

                    {steps.map((step, index) => {
                        const Icon = step.icon;
                        return (
                            <div key={index} className="flex flex-col items-center text-center relative bg-white md:bg-transparent p-6 rounded-xl md:p-0 border md:border-0 border-gray-100 shadow-sm md:shadow-none">
                                <div className="mb-6 flex h-16 w-16 items-center justify-center rounded-full bg-white border-4 border-primary/10 text-primary shadow-sm z-10">
                                    <Icon className="h-7 w-7" />
                                </div>
                                <h3 className="text-xl font-bold text-gray-900 mb-2 font-heading">{step.title}</h3>
                                <p className="text-gray-600 leading-relaxed">{step.description}</p>
                            </div>
                        );
                    })}
                </div>
            </Container>
        </Section>
    );
}
