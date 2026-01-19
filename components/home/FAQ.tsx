
"use client";

import { useState } from "react";
import { Plus, Minus } from "lucide-react";
import { faqs } from "@/lib/data";
import { Container } from "@/components/ui/container";
import { Section } from "@/components/ui/section";
import { cn } from "@/lib/utils";

export function FAQ() {
    const [openIndex, setOpenIndex] = useState<string | null>(null);

    const toggle = (id: string) => {
        setOpenIndex(openIndex === id ? null : id);
    };

    return (
        <Section id="faq" className="bg-white">
            <Container size="md">
                <div className="text-center mb-12">
                    <h2 className="font-heading text-3xl font-bold text-gray-900 sm:text-4xl">
                        Ainda tem dúvidas?
                    </h2>
                    <p className="mt-4 text-lg text-gray-600">
                        Confira as perguntas mais comuns sobre o Dental Vexio.
                    </p>
                </div>

                <div className="space-y-4">
                    {faqs.map((faq) => (
                        <div
                            key={faq.id}
                            className="rounded-lg border border-gray-200 bg-white overflow-hidden transition-all duration-200"
                        >
                            <button
                                onClick={() => toggle(faq.id)}
                                className="flex w-full items-center justify-between p-4 sm:p-6 text-left"
                            >
                                <span className="text-lg font-medium text-gray-900">{faq.question}</span>
                                {openIndex === faq.id ? (
                                    <Minus className="h-5 w-5 text-primary shrink-0 ml-4" />
                                ) : (
                                    <Plus className="h-5 w-5 text-gray-400 shrink-0 ml-4" />
                                )}
                            </button>

                            <div
                                className={cn(
                                    "px-4 sm:px-6 text-gray-600 overflow-hidden transition-all duration-300 ease-in-out",
                                    openIndex === faq.id ? "max-h-48 pb-6 opacity-100" : "max-h-0 opacity-0"
                                )}
                            >
                                {faq.answer}
                            </div>
                        </div>
                    ))}
                </div>
            </Container>
        </Section>
    );
}
