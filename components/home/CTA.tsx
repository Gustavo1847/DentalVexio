
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Container } from "@/components/ui/container";
import { Section } from "@/components/ui/section";

export function CTA() {
    return (
        <Section className="bg-primary text-white py-20">
            <Container size="md">
                <div className="flex flex-col items-center text-center space-y-8">
                    <h2 className="font-heading text-3xl font-bold tracking-tight sm:text-4xl md:text-5xl">
                        Pronto para profissionalizar sua gestão?
                    </h2>
                    <p className="max-w-2xl text-lg text-primary-100 opacity-90">
                        Faça como as clínicas que mais crescem no Brasil. Organize, controle e escale com o Dental Vexio.
                    </p>
                    <div className="flex flex-col sm:flex-row gap-4 w-full justify-center">
                        <Link href="/cadastro">
                            <Button
                                size="lg"
                                variant="secondary"
                                className="w-full sm:w-auto text-primary font-bold shadow-lg h-14"
                            >
                                Testar Gratuitamente
                                <ArrowRight className="ml-2 h-5 w-5" />
                            </Button>
                        </Link>
                        <Link href="https://wa.me/5511999999999">
                            <Button
                                size="lg"
                                className="w-full sm:w-auto border-2 border-white/30 bg-white/10 text-white hover:bg-white/20 h-14"
                            >
                                Falar com Consultor
                            </Button>
                        </Link>
                    </div>
                    <p className="text-sm text-white/60 pt-4">
                        Não pedimos cartão de crédito para iniciar.
                    </p>
                </div>
            </Container>
        </Section>
    );
}
