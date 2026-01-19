
import {
  CalendarCheck,
  Users,
  FileText,
  DollarSign,
  MessageCircle,
  ShieldCheck,
  Activity,
  Lock,
  Smartphone
} from "lucide-react";

export const siteConfig = {
  name: "Dental Vexio",
  description: "Sistema de gestão inteligente para clínicas odontológicas. Simplifique, organize e cresça com segurança.",
  url: "https://dentalvexio.com.br", // Mock
};

export const navLinks = [
  { name: "Home", href: "/" },
  { name: "Recursos", href: "#recursos" },
  { name: "Como Funciona", href: "#como-funciona" },
  { name: "Planos", href: "#planos" },
  { name: "FAQ", href: "#faq" },
  { name: "Contato", href: "#contato" },
];

export const features = [
  {
    id: "agenda-inteligente",
    name: "Agenda Inteligente",
    description: "Gestão multisalas e multidentistas com status em tempo real. Elimine conflitos de horário e ociosidade.",
    icon: CalendarCheck,
    highlight: true,
  },
  {
    id: "prontuario-eletronico",
    name: "Prontuário Digital",
    description: "Anamnese, odontograma e evolução clínica completa. Em total conformidade com as normas do CFO e LGPD.",
    icon: FileText,
    highlight: true,
  },
  {
    id: "financeiro-completo",
    name: "Gestão Financeira",
    description: "Controle rigoroso de fluxo de caixa, DRE gerencial, repasse automático de comissões e emissão de boletos.",
    icon: DollarSign,
    highlight: false,
  },
  {
    id: "crm-pacientes",
    name: "CRM de Pacientes",
    description: "Histórico detalhado de tratamentos, campanhas de recall automáticas e controle de retornos para fidelização.",
    icon: Users,
    highlight: false,
  },
  {
    id: "telemonitoramento",
    name: "Telemonitoramento",
    description: "Ferramenta nativa para acompanhamento remoto de pós-operatório e triagem, aproximando você do paciente.",
    icon: Activity, // Using Activity as proxy for Telemonitoring/Health status
    highlight: false,
  },
  {
    id: "seguranca-acessos",
    name: "Segurança e Auditoria",
    description: "Controle granular de permissões por perfil (recepção, dentista, gestor) e auditoria completa de ações.",
    icon: Lock,
    highlight: true,
  },
];

export const pillars = [
    {
        icon: Lock,
        title: "Segurança Bancária",
        description: "Criptografia de ponta a ponta e backups diários automáticos."
    },
    {
        icon: Smartphone,
        title: "Acesso Remoto",
        description: "Gestão total pelo computador, tablet ou celular."
    },
     {
        icon: ShieldCheck,
        title: "Conformidade",
        description: "100% adequado à LGPD e normas vigentes do CFO."
    },
    {
        icon: MessageCircle, // Using MessageCircle for support
        title: "Suporte Premium",
        description: "Time de especialistas pronto para atender sua clínica."
    }
]

export const pricing = {
    monthly: "117",
    annual: "97",
    features: [
        "Usuários Ilimitados",
        "Agenda Multisalas",
        "Prontuário Digital Completo",
        "Gestão Financeira & Comissões",
        "Emissão de Boletos e NFe",
        "CRM e Marketing",
        "Telemonitoramento",
        "Suporte Técnico Premium",
        "Backup Diário Automático"
    ],
    notIncluded: [
         "Automação de WhatsApp (Add-on)",
         "Inteligência Artificial (Serviço)"
    ]
}

export const services = [
    {
        title: "Automação WhatsApp",
        type: "Add-on",
        description: "Confirmações de consulta, lembretes e mensagens de aniversário automáticas.",
        price: "Sob consulta"
    },
    {
        title: "Inteligência Artificial",
        type: "Serviço Gerenciado",
        description: "Agendamento autônomo e triagem inteligente para sua clínica rodar no piloto automático.",
        price: "A partir de R$ 450/mês"
    }
]

export const testimonials = [
  {
    id: "t1",
    name: "Dra. Camila M.",
    role: "Ortodontista",
    text: "A organização do meu consultório mudou da água para o vinho. O controle de retornos reduziu drasticamente nossa ociosidade.",
    image: null, 
  },
  {
    id: "t2",
    name: "Dr. Roberto F.",
    role: "Gestor de Clínica",
    text: "O módulo financeiro é impecável. Consigo fechar o comissionamento de 5 dentistas em minutos, sem erros de cálculo.",
    image: null,
  },
  {
    id: "t3",
    name: "Clínica OdontoLife",
    role: "Equipe Administrativa",
    text: "Já passamos por três sistemas diferentes. O Dental Vexio é, sem dúvida, o mais estável e o suporte realmente resolve.",
    image: null,
  },
];

export const faqs = [
  {
    id: "f1",
    question: "Como funciona o teste gratuito de 7 dias?",
    answer: "Você tem acesso total a todas as funcionalidades do plano Dental Vexio. Não pedimos cartão de crédito para iniciar. Se gostar, você contrata ao final do período.",
  },
  {
    id: "f2",
    question: "Consigo migrar dados do meu sistema antigo?",
    answer: "Sim. Nossa equipe de onboarding oferece suporte completo para importação dos seus cadastros de pacientes e históricos, garantindo uma transição suave.",
  },
  {
    id: "f3",
    question: "Meus dados estão seguros (LGPD)?",
    answer: "Absolutamente. Utilizamos criptografia de nível bancário e servidores seguros com backups diários. Estamos 100% em conformidade com a Lei Geral de Proteção de Dados.",
  },
  {
    id: "f4",
    question: "Existe fidelidade ou multa de cancelamento?",
    answer: "Não. Acreditamos na qualidade do nosso produto. Você pode cancelar sua assinatura a qualquer momento, sem multas ou letras miúdas.",
  },
  {
    id: "f5",
    question: "O sistema precisa ser instalado no computador?",
    answer: "Não, o Dental Vexio é 100% em nuvem. Você acessa através do navegador de qualquer dispositivo (PC, Tablet, Celular) conectado à internet.",
  },
    {
    id: "f6",
    question: "Qual a diferença entre o Plano e os Add-ons Vexio?",
    answer: "O plano cobre todo o software de gestão. Os Add-ons (como Automação de WhatsApp e IA) são serviços extras da Vexio Studio que potencializam sua clínica, contratados à parte.",
  },
];
