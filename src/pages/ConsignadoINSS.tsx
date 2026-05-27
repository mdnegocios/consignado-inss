import { Shield, TrendingDown, Clock, Users, CheckCircle, HeadphonesIcon } from "lucide-react";
import { Helmet } from "react-helmet-async";
import LPHeader from "@/components/lp/LPHeader";
import LPHero from "@/components/lp/LPHero";
import LPBenefits from "@/components/lp/LPBenefits";
import LPSteps from "@/components/lp/LPSteps";
import LPTestimonials from "@/components/lp/LPTestimonials";
import LPCTA from "@/components/lp/LPCTA";
import LPFooter from "@/components/lp/LPFooter";
import WhatsAppFloat from "@/components/lp/WhatsAppFloat";
import heroImage from "@/assets/hero-people.jpg";

const ConsignadoINSS = () => {
  const orgJsonLd = {
    "@context": "https://schema.org",
    "@type": "Organization",
    name: "MD Consultoria & Negócios",
    url: "https://consignado-inss.lovable.app/",
    contactPoint: [
      {
        "@type": "ContactPoint",
        telephone: "+55-21-2221-1707",
        contactType: "customer service",
        areaServed: "BR",
        availableLanguage: ["Portuguese"],
      },
    ],
  };

  const serviceJsonLd = {
    "@context": "https://schema.org",
    "@type": "FinancialProduct",
    name: "Empréstimo Consignado INSS",
    description:
      "Empréstimo consignado para aposentados e pensionistas do INSS, com taxas a partir de 1,66% ao mês, liberação em até 24 horas e desconto direto no benefício.",
    provider: {
      "@type": "Organization",
      name: "MD Consultoria & Negócios",
    },
    areaServed: "BR",
  };

  return (
    <>
      <Helmet>
        <link rel="canonical" href="https://consignado-inss.lovable.app/" />
        <meta property="og:url" content="https://consignado-inss.lovable.app/" />
        <script type="application/ld+json">{JSON.stringify(orgJsonLd)}</script>
        <script type="application/ld+json">{JSON.stringify(serviceJsonLd)}</script>
      </Helmet>
      <LPHeader />
      <LPHero
        badge="Aposentados e Pensionistas"
        title="Empréstimo Consignado INSS com as Menores Taxas"
        subtitle="Crédito rápido e sem burocracia para aposentados e pensionistas do INSS. Parcelas descontadas diretamente do benefício com as melhores condições do mercado."
        ctaText="Simular Meu Consignado"
        whatsappMessage="Olá! Gostaria de simular meu empréstimo consignado INSS."
        heroImage={heroImage}
      />
      <LPBenefits
        sectionTitle="Por que escolher o Consignado INSS?"
        sectionSubtitle="Vantagens exclusivas para aposentados e pensionistas"
        benefits={[
          { icon: TrendingDown, title: "Juros Mais Baixos", description: "Taxas a partir de 1,66% ao mês, muito menores que cartões de crédito e empréstimos pessoais." },
          { icon: Clock, title: "Liberação Rápida", description: "Dinheiro na conta em até 24 horas após a aprovação. Sem complicações." },
          { icon: Shield, title: "Sem Consulta ao SPC/Serasa", description: "Mesmo com nome negativado, você pode contratar. O desconto é direto no benefício." },
          { icon: Users, title: "Atendimento Personalizado", description: "Consultores especializados para encontrar a melhor opção para o seu perfil." },
          { icon: CheckCircle, title: "Pagamento Facilitado", description: "Parcelas descontadas automaticamente do seu benefício INSS, sem preocupações." },
          { icon: HeadphonesIcon, title: "Suporte Completo", description: "Acompanhamento do início ao fim, com total transparência em cada etapa." },
        ]}
      />
      <LPSteps
        title="Como Funciona?"
        steps={[
          { number: "1", title: "Entre em Contato", description: "Fale conosco pelo WhatsApp ou telefone." },
          { number: "2", title: "Envie Seus Dados", description: "Informações básicas para simular seu crédito." },
          { number: "3", title: "Receba Sua Proposta", description: "Analisamos e enviamos a melhor oferta para você." },
          { number: "4", title: "Dinheiro na Conta", description: "Após aprovação, o valor é liberado rapidamente." },
        ]}
      />
      <LPTestimonials
        title="O que nossos clientes dizem"
        testimonials={[
          { name: "Maria S.", role: "Aposentada INSS", text: "Consegui meu empréstimo em menos de 24 horas. Atendimento excelente e taxas muito boas!" },
          { name: "José C.", role: "Pensionista INSS", text: "A equipe da MD me ajudou a encontrar a melhor opção. Recomendo muito!" },
          { name: "Ana R.", role: "Aposentada INSS", text: "Processo simples e transparente. Já é a terceira vez que faço com a MD." },
        ]}
      />
      <LPCTA
        title="Pronto para conseguir seu crédito?"
        subtitle="Simule agora mesmo e descubra quanto você pode receber com as menores taxas do mercado."
        whatsappMessage="Olá! Gostaria de simular meu consignado INSS."
      />
      <LPFooter />
      <WhatsAppFloat message="Olá! Gostaria de simular meu consignado INSS." />
    </>
  );
};

export default ConsignadoINSS;
