
import { Container } from "@/components/ui/container";
import { Section } from "@/components/ui/section";
import { features } from "@/lib/data";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { CTA } from "@/components/home/CTA";

export const metadata = {
    title: "Funcionalidades",
    description: "Conheça todas as ferramentas do Dental Vexio.",
};

export default function FeaturesPage() {
    return (
        <>
            <Section className="bg-primary/5 pt-32 pb-20">
                <Container>
                    <div className="text-center max-w-3xl mx-auto">
                        <h1 className="font-heading text-4xl font-bold text-gray-900 mb-6">
                            Recursos Poderosos para sua Clínica
                        </h1>
                        <p className="text-xl text-gray-600">
                            Explore cada detalhe do sistema que vai transformar sua gestão.
                        </p>
                    </div>
                </Container>
            </Section>

            <Section>
                <Container>
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                        {features.map((feature) => (
                            <Card key={feature.id} className="hover:shadow-lg transition-shadow border-gray-100">
                                <CardHeader>
                                    <div className="w-12 h-12 bg-primary/10 rounded-lg flex items-center justify-center text-primary mb-4">
                                        <feature.icon className="h-6 w-6" />
                                    </div>
                                    <CardTitle className="text-xl">{feature.name}</CardTitle>
                                </CardHeader>
                                <CardContent>
                                    <p className="text-gray-600 leading-relaxed">
                                        {feature.description}
                                    </p>
                                    <ul className="mt-4 space-y-2 text-sm text-gray-500">
                                        <li className="flex items-center gap-2">
                                            <span className="w-1.5 h-1.5 rounded-full bg-primary" />
                                            Disponível no App Mobile
                                        </li>
                                        <li className="flex items-center gap-2">
                                            <span className="w-1.5 h-1.5 rounded-full bg-primary" />
                                            Relatórios em tempo real
                                        </li>
                                    </ul>
                                </CardContent>
                            </Card>
                        ))}
                    </div>
                </Container>
            </Section>
            <CTA />
        </>
    );
}
