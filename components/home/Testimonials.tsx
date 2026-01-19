
import { testimonials } from "@/lib/data";
import { Container } from "@/components/ui/container";
import { Section } from "@/components/ui/section";
import { Card, CardContent, CardFooter } from "@/components/ui/card";
import { Quote, Star } from "lucide-react";

export function Testimonials() {
    return (
        <Section variant="alternate" className="bg-primary/5">
            <Container>
                <div className="text-center max-w-3xl mx-auto mb-16">
                    <h2 className="font-heading text-3xl font-bold tracking-tight text-gray-900 sm:text-4xl">
                        A escolha de quem exige <span className="text-primary">excelência</span>
                    </h2>
                    <p className="mt-4 text-lg text-gray-600">
                        Junte-se a centenas de clínicas que transformaram sua gestão com o Dental Vexio.
                    </p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                    {testimonials.map((t) => (
                        <Card key={t.id} className="border-none shadow-md bg-white">
                            <CardContent className="pt-6">
                                <div className="mb-4 flex text-yellow-400">
                                    {[...Array(5)].map((_, i) => (
                                        <Star key={i} className="h-4 w-4 fill-current" />
                                    ))}
                                </div>
                                <Quote className="h-8 w-8 text-primary/20 mb-2" />
                                <p className="text-gray-600 italic leading-relaxed">&quot;{t.text}&quot;</p>
                            </CardContent>
                            <CardFooter className="border-t border-gray-50 pt-4 mt-auto">
                                <div className="flex items-center gap-4">
                                    <div className="h-10 w-10 rounded-full bg-gray-200 flex items-center justify-center text-gray-400 font-bold text-sm">
                                        {t.name[0]}
                                    </div>
                                    <div>
                                        <p className="font-semibold text-sm text-gray-900">{t.name}</p>
                                        <p className="text-xs text-gray-500">{t.role}</p>
                                    </div>
                                </div>
                            </CardFooter>
                        </Card>
                    ))}
                </div>
            </Container>
        </Section>
    );
}
