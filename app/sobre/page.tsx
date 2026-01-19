
import { Container } from "@/components/ui/container";
import { Section } from "@/components/ui/section";
import { CTA } from "@/components/home/CTA";

export const metadata = {
    title: "Sobre a Dental Vexio",
    description: "Nossa missão é transformar a odontologia através da tecnologia.",
};

export default function AboutPage() {
    return (
        <>
            <Section className="pt-32 pb-20 bg-white">
                <Container>
                    <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
                        <div>
                            <h1 className="font-heading text-4xl font-bold text-gray-900 mb-6">
                                A Vexio Studio e a Revolução Odonto
                            </h1>
                            <div className="space-y-4 text-lg text-gray-600 leading-relaxed">
                                <p>
                                    A <strong>Dental Vexio</strong> nasceu da necessidade de simplificar. Observamos dentistas perdendo horas preciosas com burocracia, agendas de papel e sistemas complexos demais para o dia a dia.
                                </p>
                                <p>
                                    Nossa missão é clara: entregar uma tecnologia invisível. Aquela que funciona tão bem que você nem percebe que está lá, mas sente o resultado no final do mês, com mais lucro e menos estresse.
                                </p>
                                <p>
                                    Somos parte da <strong>Vexio Studio</strong>, uma fábrica de soluções digitais focada em eficiência, design e resultados reais.
                                </p>
                            </div>
                        </div>
                        <div className="relative h-[400px] w-full rounded-2xl bg-gray-100 overflow-hidden shadow-xl">
                            {/* Placeholder for About Image with gradient */}
                            <div className="absolute inset-0 bg-gradient-to-tr from-primary to-primary-dark opacity-90 flex items-center justify-center">
                                <span className="text-white font-heading text-3xl font-bold opacity-50">Vexio Studio</span>
                            </div>
                        </div>
                    </div>
                </Container>
            </Section>

            <Section className="bg-surface">
                <Container size="md">
                    <div className="text-center mb-12">
                        <h2 className="font-heading text-3xl font-bold mb-4">Nossos Valores</h2>
                    </div>
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-8 text-center bg-white p-8 rounded-2xl shadow-sm border border-gray-100">
                        <div>
                            <h3 className="text-xl font-bold text-primary mb-2">Simplicidade</h3>
                            <p className="text-gray-600">Menos cliques e mais ação. Desenhamos para humanos, não robôs.</p>
                        </div>
                        <div>
                            <h3 className="text-xl font-bold text-primary mb-2">Transparência</h3>
                            <p className="text-gray-600">Sem letras miúdas. Você sabe exatamente o que contrata.</p>
                        </div>
                        <div>
                            <h3 className="text-xl font-bold text-primary mb-2">Inovação</h3>
                            <p className="text-gray-600">Atualizações constantes baseadas no feedback real dos dentistas.</p>
                        </div>
                    </div>
                </Container>
            </Section>
            <CTA />
        </>
    );
}
