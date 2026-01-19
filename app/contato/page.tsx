
"use client";

import { Container } from "@/components/ui/container";
import { Section } from "@/components/ui/section";
import { Button } from "@/components/ui/button";
import { Mail, Phone, MapPin } from "lucide-react";

export default function ContactPage() {
    return (
        <Section className="pt-32 pb-20 bg-gray-50">
            <Container size="lg">
                <div className="text-center max-w-3xl mx-auto mb-16">
                    <h1 className="font-heading text-4xl font-bold text-gray-900 mb-6">
                        Fale conosco
                    </h1>
                    <p className="text-xl text-gray-600">
                        Dúvidas sobre os planos? Quer agendar uma demonstração? Estamos aqui.
                    </p>
                </div>

                <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 bg-white rounded-3xl shadow-xl overflow-hidden">
                    {/* Info Side */}
                    <div className="bg-primary p-12 text-white flex flex-col justify-between">
                        <div>
                            <h2 className="font-heading text-2xl font-bold mb-6">Informações de Contato</h2>
                            <p className="text-primary-100 mb-12">
                                Nossa equipe de suporte atende de segunda a sexta, das 8h às 18h.
                            </p>

                            <div className="space-y-6">
                                <div className="flex items-center gap-4">
                                    <div className="h-10 w-10 bg-white/10 rounded-full flex items-center justify-center">
                                        <Phone className="h-5 w-5" />
                                    </div>
                                    <div>
                                        <p className="text-sm text-primary-200">Telefone / WhatsApp</p>
                                        <p className="font-semibold">+55 (11) 99999-9999</p>
                                    </div>
                                </div>

                                <div className="flex items-center gap-4">
                                    <div className="h-10 w-10 bg-white/10 rounded-full flex items-center justify-center">
                                        <Mail className="h-5 w-5" />
                                    </div>
                                    <div>
                                        <p className="text-sm text-primary-200">Email</p>
                                        <p className="font-semibold">contato@dentalvexio.com.br</p>
                                    </div>
                                </div>

                                <div className="flex items-center gap-4">
                                    <div className="h-10 w-10 bg-white/10 rounded-full flex items-center justify-center">
                                        <MapPin className="h-5 w-5" />
                                    </div>
                                    <div>
                                        <p className="text-sm text-primary-200">Sede</p>
                                        <p className="font-semibold">Av. Paulista, 1000 - São Paulo, SP</p>
                                    </div>
                                </div>
                            </div>
                        </div>

                        <div className="mt-12">
                            <div className="w-full h-32 bg-white/10 rounded-xl overflow-hidden relative">
                                {/* Fake Map */}
                                <div className="absolute inset-0 bg-[url('https://maps.googleapis.com/maps/api/staticmap?center=-23.561684,-46.655981&zoom=15&size=400x200&sensor=false')] bg-cover opacity-50 contrast-50 grayscale hover:grayscale-0 transition-all duration-500"></div>
                            </div>
                        </div>
                    </div>

                    {/* Form Side */}
                    <div className="p-12">
                        <form className="space-y-6">
                            <div>
                                <label htmlFor="name" className="block text-sm font-medium text-gray-700 mb-2">Nome Completo</label>
                                <input type="text" id="name" className="w-full rounded-lg border-gray-300 border p-3 focus:ring-2 focus:ring-primary focus:border-primary outline-none transition-all" placeholder="Dr. Nome Sobrenome" />
                            </div>

                            <div>
                                <label htmlFor="email" className="block text-sm font-medium text-gray-700 mb-2">Email Profissional</label>
                                <input type="email" id="email" className="w-full rounded-lg border-gray-300 border p-3 focus:ring-2 focus:ring-primary focus:border-primary outline-none transition-all" placeholder="seu@email.com" />
                            </div>

                            <div>
                                <label htmlFor="clinic" className="block text-sm font-medium text-gray-700 mb-2">Nome da Clínica</label>
                                <input type="text" id="clinic" className="w-full rounded-lg border-gray-300 border p-3 focus:ring-2 focus:ring-primary focus:border-primary outline-none transition-all" placeholder="Clínica Exemplo" />
                            </div>

                            <div>
                                <label htmlFor="message" className="block text-sm font-medium text-gray-700 mb-2">Mensagem</label>
                                <textarea id="message" rows={4} className="w-full rounded-lg border-gray-300 border p-3 focus:ring-2 focus:ring-primary focus:border-primary outline-none transition-all" placeholder="Como podemos ajudar?"></textarea>
                            </div>

                            <Button fullWidth size="lg">Enviar Mensagem</Button>
                        </form>
                    </div>
                </div>
            </Container>
        </Section>
    );
}
