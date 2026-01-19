
import { features } from "@/lib/data";
import { Container } from "@/components/ui/container";
import { Section } from "@/components/ui/section";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";

export function FeaturesGrid() {
    return (
        <Section id="recursos" className="relative bg-surface/50">
            <Container>
                <div className="text-center max-w-3xl mx-auto mb-16">
                    <h2 className="font-heading text-3xl font-bold tracking-tight text-gray-900 sm:text-4xl">
                        Uma plataforma completa de <span className="text-primary">gestão integrada</span>
                    </h2>
                    <p className="mt-4 text-lg text-gray-600">
                        Ferramentas poderosas projetadas para simplificar o dia a dia da sua clínica, do agendamento ao financeiro.
                    </p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                    {features.map((feature) => (
                        <Card key={feature.id} className="group hover:-translate-y-1 transition-all duration-300 border-gray-100/50 shadow-sm hover:shadow-xl hover:border-primary/20">
                            <CardHeader>
                                <div className="mb-4 inline-flex h-12 w-12 items-center justify-center rounded-xl bg-primary/10 text-primary group-hover:bg-primary group-hover:text-white transition-colors duration-300">
                                    <feature.icon className="h-6 w-6" />
                                </div>
                                <CardTitle>{feature.name}</CardTitle>
                            </CardHeader>
                            <CardContent>
                                <CardDescription className="text-gray-500 leading-relaxed group-hover:text-gray-600">
                                    {feature.description}
                                </CardDescription>
                            </CardContent>
                        </Card>
                    ))}
                </div>
            </Container>
        </Section>
    );
}
