
import Link from "next/link";
import { siteConfig, navLinks } from "@/lib/data";
import { Facebook, Instagram, Linkedin } from "lucide-react";
import Image from "next/image";

export function Footer() {
    return (
        <footer className="border-t border-gray-100 bg-gray-50 pt-16 pb-8">
            <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
                <div className="grid grid-cols-1 gap-12 md:grid-cols-4 lg:gap-8">
                    {/* Brand */}
                    <div className="col-span-1 md:col-span-1">
                        <Link href="/" className="flex items-center mb-4">
                            <Image
                                src="/logo.png"
                                alt={siteConfig.name}
                                width={180}
                                height={40}
                                className="h-10 w-auto object-contain"
                            />
                        </Link>
                        <p className="text-sm leading-relaxed text-gray-500 max-w-xs">
                            {siteConfig.description}
                        </p>
                        <div className="mt-6 flex gap-4">
                            <a href="#" className="text-gray-400 hover:text-primary transition-colors"><Instagram className="h-5 w-5" /></a>
                            <a href="#" className="text-gray-400 hover:text-primary transition-colors"><Facebook className="h-5 w-5" /></a>
                            <a href="#" className="text-gray-400 hover:text-primary transition-colors"><Linkedin className="h-5 w-5" /></a>
                        </div>
                    </div>

                    {/* Links */}
                    <div>
                        <h3 className="font-heading text-sm font-semibold text-gray-900 uppercase tracking-wider mb-4">
                            Produto
                        </h3>
                        <ul className="space-y-3">
                            {navLinks.map((link) => (
                                <li key={link.href}>
                                    <Link
                                        href={link.href}
                                        className="text-sm text-gray-600 hover:text-primary transition-colors"
                                    >
                                        {link.name}
                                    </Link>
                                </li>
                            ))}
                            <li><Link href="#" className="text-sm text-gray-600 hover:text-primary">Integrações</Link></li>
                            <li><Link href="#" className="text-sm text-gray-600 hover:text-primary">Novidades</Link></li>
                        </ul>
                    </div>

                    {/* Legal / Institutional */}
                    <div>
                        <h3 className="font-heading text-sm font-semibold text-gray-900 uppercase tracking-wider mb-4">
                            Institucional
                        </h3>
                        <ul className="space-y-3">
                            <li><Link href="#" className="text-sm text-gray-600 hover:text-primary">Sobre Nós</Link></li>
                            <li><Link href="#" className="text-sm text-gray-600 hover:text-primary">Carreiras</Link></li>
                            <li><Link href="#" className="text-sm text-gray-600 hover:text-primary">Blog</Link></li>
                            <li><Link href="#" className="text-sm text-gray-600 hover:text-primary">Termos de Uso</Link></li>
                            <li><Link href="#" className="text-sm text-gray-600 hover:text-primary">Política de Privacidade</Link></li>
                        </ul>
                    </div>

                    {/* Contact */}
                    <div>
                        <h3 className="font-heading text-sm font-semibold text-gray-900 uppercase tracking-wider mb-4">
                            Contato
                        </h3>
                        <ul className="space-y-3 text-sm text-gray-600">
                            <li>suporte@dentalvexio.com.br</li>
                            <li>+55 (11) 99999-9999</li>
                            <li>São Paulo, SP</li>
                        </ul>
                    </div>
                </div>

                <div className="mt-12 border-t border-gray-200 pt-8 text-center">
                    <p className="text-sm text-gray-500">
                        &copy; {new Date().getFullYear()} {siteConfig.name}. Todos os direitos reservados.
                    </p>
                </div>
            </div>
        </footer>
    );
}
