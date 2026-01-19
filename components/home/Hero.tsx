
import Link from "next/link";
import { ArrowRight, CheckCircle2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Container } from "@/components/ui/container";

export function Hero() {
    return (
        <section className="relative overflow-hidden pt-32 pb-20 md:pt-40 md:pb-24">
            {/* Background Gradients */}
            <div className="absolute top-0 left-1/2 -z-10 h-[600px] w-full -translate-x-1/2 bg-[radial-gradient(ellipse_at_top,_var(--tw-gradient-stops))] from-primary/10 via-background to-background opacity-70" />

            <Container>
                <div className="flex flex-col items-center text-center">

                    <h1 className="max-w-4xl font-heading text-4xl font-bold tracking-tight text-gray-900 sm:text-5xl md:text-6xl lg:text-7xl animate-fade-in">
                        A gestão profissional que <br className="hidden sm:block" />
                        <span className="text-primary relative inline-block">
                            sua clínica merece
                        </span>
                    </h1>

                    <p className="mt-6 max-w-2xl text-lg text-gray-600 sm:text-xl animate-fade-in delay-100 leading-relaxed">
                        Centralize agenda, financeiro e pacientes em uma única plataforma segura e fácil de usar. Comece agora e organize sua clínica em minutos.
                    </p>

                    <div className="mt-10 flex flex-col w-full sm:w-auto sm:flex-row gap-4 animate-slide-up delay-200">
                        <Link href="/cadastro">
                            <Button size="lg" className="w-full sm:w-auto text-lg h-14 shadow-xl shadow-primary/20 font-semibold px-8">
                                Testar grátis por 7 dias
                                <ArrowRight className="ml-2 h-5 w-5" />
                            </Button>
                        </Link>
                        <Link href="/contato">
                            <Button variant="outline" size="lg" className="w-full sm:w-auto h-14 border-gray-300 text-gray-700 hover:bg-gray-50 hover:text-primary px-8">
                                Falar com consultor
                            </Button>
                        </Link>
                    </div>

                    <div className="mt-10 flex flex-wrap items-center justify-center gap-x-8 gap-y-3 text-sm font-medium text-gray-500 animate-fade-in delay-300">
                        <div className="flex items-center gap-2">
                            <CheckCircle2 className="h-4 w-4 text-primary" />
                            <span>Instalação imediata (Nuvem)</span>
                        </div>
                        <div className="flex items-center gap-2">
                            <CheckCircle2 className="h-4 w-4 text-primary" />
                            <span>Sem cartão de crédito</span>
                        </div>
                        <div className="flex items-center gap-2">
                            <CheckCircle2 className="h-4 w-4 text-primary" />
                            <span>Suporte humanizado</span>
                        </div>
                    </div>
                </div>

                {/* Dashboard Mockup */}
                <div className="mt-16 sm:mt-20 relative rounded-2xl border border-gray-200 bg-gray-50/50 p-2 sm:p-4 shadow-2xl backdrop-blur-sm animate-slide-up delay-500 max-w-5xl mx-auto">
                    <div className="aspect-[16/9] w-full rounded-xl bg-slate-100 shadow-inner overflow-hidden flex items-center justify-center relative border border-gray-200/50">
                        {/* Placeholder for actual dashboard screenshot */}
                        <div className="absolute inset-0 bg-[linear-gradient(to_right,#80808008_1px,transparent_1px),linear-gradient(to_bottom,#80808008_1px,transparent_1px)] bg-[size:32px_32px]"></div>
                        <div className="text-gray-400 font-medium z-10 flex flex-col items-center gap-2">
                            <span className="text-4xl text-gray-300">🖥️</span>
                            <span>Dashboard Dental Vexio</span>
                        </div>
                    </div>
                </div>
            </Container>
        </section>
    );
}
