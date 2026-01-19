"use client";

import { useState } from "react";
import { Check, X, HelpCircle } from "lucide-react";
import { pricing } from "@/lib/data";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { Container } from "@/components/ui/container";
import { Section } from "@/components/ui/section";
import { Switch } from "@/components/ui/switch";
import { Label } from "@/components/ui/label";
import { Tooltip, TooltipContent, TooltipProvider, TooltipTrigger } from "../ui/tooltip";

export function PricingTable() {
    const [isAnnual, setIsAnnual] = useState(true);

    return (
        <Section id="planos" className="bg-gray-50/50">
            <Container>
                <div className="text-center max-w-3xl mx-auto mb-12">
                    <h2 className="font-heading text-3xl font-bold tracking-tight text-gray-900 sm:text-4xl">
                        Um único plano, <span className="text-primary">tudo incluso</span>
                    </h2>
                    <p className="mt-4 text-lg text-gray-600">
                        Sem taxas de adesão, sem limites de usuários. Simples assim.
                    </p>
                </div>

                {/* Toggle */}
                <div className="flex items-center justify-center gap-4 mb-12">
                    <Label htmlFor="billing-toggle" className={`text-sm font-medium ${!isAnnual ? 'text-gray-900' : 'text-gray-500'}`}>
                        Mensal
                    </Label>
                    <Switch
                        id="billing-toggle"
                        checked={isAnnual}
                        onCheckedChange={setIsAnnual}
                        className="data-[state=checked]:bg-primary"
                    />
                    <Label htmlFor="billing-toggle" className={`text-sm font-medium ${isAnnual ? 'text-gray-900' : 'text-gray-500'}`}>
                        Anual <span className="ml-1.5 inline-flex items-center rounded-full bg-green-100 px-2 py-0.5 text-xs font-medium text-green-800">Economize 17%</span>
                    </Label>
                </div>

                <div className="max-w-4xl mx-auto">
                    <Card className="border-primary shadow-2xl overflow-hidden relative">
                        <div className="absolute top-0 inset-x-0 h-2 bg-primary"></div>
                        <div className="grid md:grid-cols-5 gap-0">
                            {/* Pricing Info */}
                            <div className="md:col-span-2 p-8 bg-surface border-r border-gray-100 flex flex-col justify-center text-center md:text-left">
                                <h3 className="font-heading text-2xl font-bold text-gray-900">Dental Vexio Pro</h3>
                                <p className="text-sm text-gray-500 mt-2 mb-6">A solução definitiva para sua clínica.</p>

                                <div className="flex items-baseline justify-center md:justify-start gap-1">
                                    <span className="text-sm font-medium text-gray-500">R$</span>
                                    <span className="text-5xl font-bold text-gray-900 tracking-tight">
                                        {isAnnual ? pricing.annual : pricing.monthly}
                                    </span>
                                    <span className="text-sm font-medium text-gray-500">/mês</span>
                                </div>
                                <p className="text-xs text-gray-400 mt-2">
                                    {isAnnual ? "Cobrado anualmente (R$ 1.164/ano)" : "Cobrado mensalmente"}
                                </p>

                                <Button className="w-full mt-8" size="lg">
                                    Começar Teste Grátis
                                </Button>
                                <p className="text-xs text-center text-gray-400 mt-3">7 dias grátis • Sem cartão</p>
                            </div>

                            {/* Features List */}
                            <div className="md:col-span-3 p-8 bg-white">
                                <h4 className="font-semibold text-sm uppercase tracking-wide text-gray-900 mb-6">
                                    O que está incluso:
                                </h4>
                                <ul className="grid sm:grid-cols-2 gap-y-4 gap-x-8">
                                    {pricing.features.map((feature, i) => (
                                        <li key={i} className="flex items-start gap-3 text-sm text-gray-600">
                                            <div className="mt-0.5 rounded-full bg-green-100 p-1">
                                                <Check className="h-3 w-3 text-green-600" />
                                            </div>
                                            <span>{feature}</span>
                                        </li>
                                    ))}
                                </ul>

                                <div className="mt-8 pt-6 border-t border-dashed border-gray-200">
                                    <h4 className="font-semibold text-sm uppercase tracking-wide text-gray-400 mb-4 flex items-center gap-2">
                                        Não incluso (Contrate à parte):
                                        <TooltipProvider>
                                            <Tooltip>
                                                <TooltipTrigger><HelpCircle className="h-4 w-4 text-gray-300" /></TooltipTrigger>
                                                <TooltipContent>Estes são serviços premium prestados pela Vexio Studio</TooltipContent>
                                            </Tooltip>
                                        </TooltipProvider>
                                    </h4>
                                    <ul className="space-y-3">
                                        {pricing.notIncluded.map((item, i) => (
                                            <li key={i} className="flex items-center gap-3 text-sm text-gray-400">
                                                <X className="h-4 w-4 text-gray-300" />
                                                {item}
                                            </li>
                                        ))}
                                    </ul>
                                </div>
                            </div>
                        </div>
                    </Card>

                    <p className="text-center text-sm text-gray-500 mt-8">
                        Precisa de um plano customizado para franquias? <a href="#" className="text-primary hover:underline font-medium">Fale conosco.</a>
                    </p>
                </div>
            </Container>
        </Section>
    );
}
