"use client";

import { Container } from "@/components/ui/container";
import { Section } from "@/components/ui/section";
import { MessageSquare, Bot, ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";

export function IntegrationsAddons() {
    return (
        <Section className="bg-white">
            <Container>
                <div className="text-center max-w-3xl mx-auto mb-16">
                    <div className="inline-flex items-center rounded-full border border-primary/20 bg-primary/5 px-3 py-1 text-sm font-medium text-primary mb-4">
                        Exclusivo Vexio Studio
                    </div>
                    <h2 className="font-heading text-3xl font-bold tracking-tight text-gray-900 sm:text-4xl">
                        Potencialize sua gestão com <span className="text-primary">Inteligência Artificial</span>
                    </h2>
                    <p className="mt-4 text-lg text-gray-600">
                        Vá além do software de gestão tradicional. Adicione serviços de automação premium para escalar sua clínica.
                    </p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-5xl mx-auto">
                    {/* WhatsApp Automation */}
                    <div className="relative overflow-hidden rounded-2xl border border-gray-100 bg-white p-8 shadow-lg hover:shadow-xl transition-all duration-300 group">
                        <div className="absolute top-0 right-0 p-4 opacity-10 group-hover:opacity-20 transition-opacity">
                            <MessageSquare className="h-32 w-32 text-primary" />
                        </div>
                        <div className="relative z-10">
                            <div className="mb-6 inline-flex h-14 w-14 items-center justify-center rounded-xl bg-green-50 text-green-600">
                                <MessageSquare className="h-8 w-8" />
                            </div>
                            <h3 className="text-2xl font-bold text-gray-900 mb-2">Automação WhatsApp</h3>
                            <p className="text-sm font-semibold text-primary mb-4 uppercase tracking-wide">Add-on</p>
                            <p className="text-gray-600 mb-6 leading-relaxed">
                                Confirme consultas, envie lembretes e mensagens de aniversário automaticamente. Reduza o absenteísmo em até 40% sem esforço manual.
                            </p>
                            <Button variant="outline" className="w-full group-hover:bg-primary group-hover:text-white transition-colors">
                                Saiba mais <ArrowRight className="ml-2 h-4 w-4" />
                            </Button>
                        </div>
                    </div>

                    {/* AI Service */}
                    <div className="relative overflow-hidden rounded-2xl border border-primary/20 bg-gradient-to-br from-primary/5 to-transparent p-8 shadow-lg hover:shadow-xl transition-all duration-300 group">
                        <div className="absolute top-0 right-0 p-4 opacity-10 group-hover:opacity-20 transition-opacity">
                            <Bot className="h-32 w-32 text-primary" />
                        </div>
                        <div className="relative z-10">
                            <div className="mb-6 inline-flex h-14 w-14 items-center justify-center rounded-xl bg-primary/10 text-primary">
                                <Bot className="h-8 w-8" />
                            </div>
                            <h3 className="text-2xl font-bold text-gray-900 mb-2">Inteligência Artificial</h3>
                            <p className="text-sm font-semibold text-primary mb-4 uppercase tracking-wide">Serviço Gerenciado</p>
                            <p className="text-gray-600 mb-6 leading-relaxed">
                                Atendimento 24/7 com IA que agenda, tria e tira dúvidas dos pacientes como um humano. Sua recepção rodando no piloto automático.
                            </p>
                            <Button className="w-full shadow-lg shadow-primary/20">
                                Ver planos de IA <ArrowRight className="ml-2 h-4 w-4" />
                            </Button>
                        </div>
                    </div>
                </div>
            </Container>
        </Section>
    );
}
