"use client";

import { Container } from "@/components/ui/container";
import { pillars } from "@/lib/data";

export function QuickProof() {
    return (
        <section className="bg-white border-b border-gray-100">
            <Container>
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 py-12">
                    {pillars.map((pillar, index) => {
                        const Icon = pillar.icon;
                        return (
                            <div key={index} className="flex flex-col items-center text-center p-4 hover:bg-gray-50 rounded-xl transition-colors duration-200">
                                <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-full bg-primary/10 text-primary">
                                    <Icon className="h-6 w-6" />
                                </div>
                                <h3 className="text-lg font-bold text-gray-900 mb-2 font-heading">{pillar.title}</h3>
                                <p className="text-sm text-gray-600 leading-relaxed">{pillar.description}</p>
                            </div>
                        )
                    })}
                </div>
            </Container>
        </section>
    );
}
