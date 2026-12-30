import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { 
  ArrowLeft, ChevronRight, ChevronDown, ChevronUp, Building2, Gavel, 
  FileText, HelpCircle, PhoneCall, MapPin, Calendar, ExternalLink,
  ShieldCheck, FileCheck, Landmark, CheckCircle2, Scale, Compass, BookOpen, Clock, Sparkles
} from 'lucide-react';
import SEO from './SEO';
import buildingImage from '../src/assets/images/optimized/regenerated_image_1792157458167.webp';
import { useLanguage } from '../context/LanguageContext';
import { editalCommon, editaisData } from '../translations/editais';

interface CateteAndradePertence28AuctionPageProps {
  onBack?: () => void;
}

const CateteAndradePertence28AuctionPage: React.FC<CateteAndradePertence28AuctionPageProps> = () => {
  const [openFaq, setOpenFaq] = useState<number | null>(0);
  const [showEditalModal, setShowEditalModal] = useState<boolean>(false);
  const { language } = useLanguage();

  const tC = editalCommon[language] || editalCommon.pt;
  const editalEntry = editaisData['catete-andrade-pertence-28-apto-704'] || editaisData['copacabana-decio-vilares-265-apto-304'];
  const item = (editalEntry && editalEntry[language]) ? editalEntry[language] : (editalEntry ? editalEntry.pt : {
    title: 'Leilão Judicial no Catete — Rua Andrade Pertence nº 28 — Apto 704 (67 m² com Suíte)',
    subtitle: 'Rua Andrade Pertence, nº 28, Apartamento 704 — Catete, Rio de Janeiro/RJ | 67 m² • 7º Andar • Posição de Fundos (Silencioso) • Sala, 2 Quartos (1 Suíte), Cozinha e Banheiro • Prédio de 8 Andares + Cobertura (4 por andar) • Portaria 7h às 20h, Playground e 2 Elevadores • 9º Ofício RGI Matrícula nº 47.723 • IPTU: 0.767.781-8 • Avaliação: R$ 627.790,00 • 1º Leilão: 09/12/2026 às 12:00h por R$ 627.790,00 • 2º Leilão: 11/12/2026 às 12:00h por R$ 313.895,00 (50% de Desconto)',
    address: 'Rua Andrade Pertence, nº 28, Apartamento 704 — Catete, Rio de Janeiro - RJ',
    p1Date: '09/12/2026 às 12:00h',
    p2Date: '11/12/2026 às 12:00h',
    process: 'Execução Judicial / TJRJ',
    court: 'Tribunal de Justiça do Estado do Rio de Janeiro / Comarca da Capital',
    iptu: '0.767.781-8',
    rgi: '9º Ofício de Registro de Imóveis (Matrícula nº 47.723)',
    val: 'R$ 627.790,00',
    p2Val: 'R$ 313.895,00 (Lance inicial 2ª Praça - 50%)',
    description: 'Apartamento de 67 m² na Rua Andrade Pertence nº 28, Apto 704, Catete, Rio de Janeiro - RJ.',
    checklist: [],
    modal: { title: 'Resumo Estruturado do Edital', sections: [] },
    faqs: []
  });

  const canonicalUrl = "https://soaresmartinsadv.com/assessoria-leiloes-judiciais-imoveis-rio-de-janeiro/catete/apartamento/rua-andrade-pertence-28-apto-704/";

  const pageSchema = [
    {
      "@context": "https://schema.org",
      "@type": "BreadcrumbList",
      "itemListElement": [
        {
          "@type": "ListItem",
          "position": 1,
          "name": tC.home,
          "item": "https://soaresmartinsadv.com/"
        },
        {
          "@type": "ListItem",
          "position": 2,
          "name": tC.practiceAreas,
          "item": "https://soaresmartinsadv.com/servicos/"
        },
        {
          "@type": "ListItem",
          "position": 3,
          "name": tC.auctionsTitle,
          "item": "https://soaresmartinsadv.com/assessoria-leiloes-judiciais-imoveis-rio-de-janeiro/"
        },
        {
          "@type": "ListItem",
          "position": 4,
          "name": item.title,
          "item": canonicalUrl
        }
      ]
    },
    {
      "@context": "https://schema.org",
      "@type": "LegalService",
      "@id": "https://soaresmartinsadv.com/#legalservice",
      "name": "Soares Martins Advogados",
      "url": "https://soaresmartinsadv.com/",
      "logo": "https://soaresmartinsadv.com/favicon.svg",
      "image": "https://soaresmartinsadv.com/favicon.svg",
      "telephone": "+55-21-97954-9241",
      "email": "soaresmartinsadv@hotmail.com",
      "address": {
        "@type": "PostalAddress",
        "streetAddress": "Rua Visconde de Pirajá, 414 - Sala 718",
        "addressLocality": "Ipanema, Rio de Janeiro",
        "addressRegion": "RJ",
        "postalCode": "22410-002",
        "addressCountry": "BR"
      },
      "geo": {
        "@type": "GeoCoordinates",
        "latitude": -22.9838,
        "longitude": -43.2036
      },
      "areaServed": "Rio de Janeiro/RJ"
    },
    {
      "@context": "https://schema.org",
      "@type": "RealEstateListing",
      "name": item.title,
      "description": item.subtitle,
      "url": canonicalUrl,
      "image": (buildingImage.startsWith('http') ? buildingImage : `https://soaresmartinsadv.com${buildingImage}`),
      "address": {
        "@type": "PostalAddress",
        "streetAddress": "Rua Andrade Pertence, 28, Apartamento 704",
        "addressLocality": "Catete, Rio de Janeiro",
        "addressRegion": "RJ",
        "postalCode": "22221-010",
        "addressCountry": "BR"
      },
      "offers": {
        "@type": "AggregateOffer",
        "priceCurrency": "BRL",
        "lowPrice": "313895.00",
        "highPrice": "627790.00",
        "offerCount": "2"
      }
    }
  ];

  const toggleFaq = (index: number) => {
    setOpenFaq(openFaq === index ? null : index);
  };

  return (
    <div className="min-h-screen bg-midnight text-white text-left font-sans">
      <SEO 
        title={`${item.title} | Soares Martins Advogados`}
        description={item.subtitle}
        image={buildingImage}
        canonical={canonicalUrl}
        schema={pageSchema}
      />

      {/* Header Container */}
      <div className="max-w-7xl mx-auto px-6 pt-28 pb-6">
        {/* Breadcrumb Navigation */}
        <nav aria-label="Breadcrumb" className="mb-6 flex flex-wrap items-center gap-2 text-xs text-text-muted">
          <Link to="/" className="hover:text-bronze transition-colors">{tC.home}</Link>
          <ChevronRight size={12} className="text-bronze shrink-0" />
          <Link to="/servicos/" className="hover:text-bronze transition-colors">{tC.practiceAreas}</Link>
          <ChevronRight size={12} className="text-bronze shrink-0" />
          <Link to="/assessoria-leiloes-judiciais-imoveis-rio-de-janeiro/" className="hover:text-bronze transition-colors">{tC.auctionsTitle}</Link>
          <ChevronRight size={12} className="text-bronze shrink-0" />
          <span className="text-white font-medium">{item.title}</span>
        </nav>

        {/* Back Link */}
        <Link 
          to="/assessoria-leiloes-judiciais-imoveis-rio-de-janeiro/" 
          className="inline-flex items-center gap-2 text-bronze text-xs uppercase tracking-widest font-bold hover:text-white transition-colors mb-6"
        >
          <ArrowLeft size={14} /> {tC.backToAuctions}
        </Link>
      </div>

      {/* Hero Section */}
      <section className="max-w-7xl mx-auto px-6 pb-12 sm:pb-16">
        <div className="bg-midnight-light/40 backdrop-blur-sm rounded-3xl p-6 sm:p-10 border border-white/10 shadow-2xl">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-bronze/10 border border-bronze/30 text-bronze text-xs font-semibold uppercase tracking-wider mb-6">
            <Gavel size={14} /> {tC.badgeTag}
          </div>

          <h1 className="text-3xl sm:text-4xl md:text-5xl font-serif text-white font-bold leading-tight mb-4 text-left">
            {item.title}
          </h1>

          <p className="text-bronze text-base sm:text-lg font-serif mb-8 text-left">
            {item.subtitle}
          </p>

          {/* Grid Layout: Photo & Auction Info Box */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            {/* Foto do Edifício */}
            <div className="lg:col-span-7 space-y-3">
              <div className="relative rounded-2xl overflow-hidden border border-white/10 shadow-2xl group aspect-[16/10]">
                <img 
                  src={buildingImage} 
                  alt={item.title} 
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-midnight/80 via-transparent to-transparent"></div>
                <div className="absolute bottom-4 left-4 right-4 flex items-center justify-between text-xs text-white/90 font-medium">
                  <span className="flex items-center gap-1.5 bg-midnight/80 px-3 py-1.5 rounded-lg border border-white/10">
                    <MapPin size={13} className="text-bronze" /> Catete • Rio de Janeiro/RJ
                  </span>
                  <span className="flex items-center gap-1.5 bg-midnight/80 px-3 py-1.5 rounded-lg border border-white/10 text-emerald-400 font-bold">
                    <Clock size={13} /> 7º Andar (Fundos) • 2 Quartos (1 Suíte) • 2 Elevadores
                  </span>
                </div>
              </div>
              <p className="text-[11px] text-text-muted italic text-left">
                {tC.imageIllustrative}
              </p>
            </div>

            {/* Box de Informações Financeiras e Praças */}
            <div className="lg:col-span-5 bg-midnight/80 rounded-2xl p-6 sm:p-8 border border-bronze/30 space-y-6 shadow-xl text-left">
              <div>
                <div className="flex items-center justify-between pb-4 border-b border-white/10">
                  <span className="text-xs uppercase tracking-widest text-text-muted font-bold">{tC.valuationLabel}</span>
                  <span className="text-2xl sm:text-3xl font-serif font-bold text-bronze">{item.val}</span>
                </div>

                {/* Praças Grid */}
                <div className="grid grid-cols-2 gap-4 mt-6">
                  {/* 1ª Praça */}
                  <div className="bg-midnight-light/50 p-4 rounded-xl border border-white/10">
                    <div className="text-[10px] uppercase font-bold text-bronze tracking-wider mb-1 flex items-center gap-1">
                      <Calendar size={12} /> {tC.p1Title}
                    </div>
                    <div className="text-sm font-semibold text-white mb-2">{tC.p1Desc}</div>
                    <div className="text-xs text-text-muted mb-1">{tC.minBidLabel}</div>
                    <div className="text-base sm:text-lg font-serif font-bold text-white">{item.val}</div>
                    <div className="text-[11px] text-white/60 mt-2 font-mono">{item.p1Date}</div>
                  </div>

                  {/* 2ª Praça */}
                  <div className="bg-midnight-light/50 p-4 rounded-xl border border-emerald-500/30">
                    <div className="text-[10px] uppercase font-bold text-emerald-400 tracking-wider mb-1 flex items-center gap-1">
                      <Calendar size={12} /> {tC.p2Title}
                    </div>
                    <div className="text-sm font-semibold text-emerald-300 mb-2">{tC.p2Desc}</div>
                    <div className="text-xs text-text-muted mb-1">{tC.minBidLabel}</div>
                    <div className="text-base sm:text-lg font-serif font-bold text-emerald-400">{item.p2Val}</div>
                    <div className="text-[11px] text-white/60 mt-2 font-mono">{item.p2Date}</div>
                  </div>
                </div>

                <div className="mt-6 pt-4 border-t border-white/10 space-y-3 text-xs text-text-muted">
                  <div className="flex items-center justify-between">
                    <span>{tC.specsRgi}:</span>
                    <span className="text-white font-medium">{item.rgi}</span>
                  </div>
                  <div className="flex items-center justify-between">
                    <span>{tC.specsIptu}:</span>
                    <span className="text-white font-medium font-mono">{item.iptu}</span>
                  </div>
                  <div className="flex items-center justify-between">
                    <span>Configuração:</span>
                    <span className="text-white font-medium">Sala, 2 Quartos (1 Suíte), Cozinha, Banheiro</span>
                  </div>
                  <div className="flex items-center justify-between">
                    <span>Posição & Andar:</span>
                    <span className="text-emerald-400 font-medium">7º Andar • Posição de Fundos (Silencioso)</span>
                  </div>
                  <div className="flex items-center justify-between">
                    <span>Condomínio:</span>
                    <span className="text-white font-medium">Portaria 7h às 20h, Playground, 2 Elevadores</span>
                  </div>
                  <div className="flex items-center justify-between">
                    <span>Garagem:</span>
                    <span className="text-white/70 font-medium">Edifício possui garagem (sem vaga para o apto 704)</span>
                  </div>
                  <div className="flex items-center justify-between">
                    <span>{tC.specsProcess}:</span>
                    <span className="text-white font-medium">{item.process}</span>
                  </div>
                  <div className="flex items-center justify-between">
                    <span>{tC.specsCourt}:</span>
                    <span className="text-white font-medium">{item.court}</span>
                  </div>
                </div>

                <div className="mt-6 pt-4 border-t border-white/10 space-y-3">
                  <button 
                    onClick={() => setShowEditalModal(true)}
                    className="w-full bg-white/10 hover:bg-white/20 text-white font-bold text-xs uppercase tracking-wider py-3 rounded-xl transition-all border border-white/10 flex items-center justify-center gap-2 cursor-pointer"
                  >
                    <FileText size={15} /> {tC.btnViewDetails}
                  </button>

                  <a 
                    href="https://wa.me/5521979549241?text=Ol%C3%A1,%20gostaria%20de%20informa%C3%A7%C3%B5es%20sobre%20o%20leil%C3%A3o%20do%20apartamento%20704%20na%20Rua%20Andrade%20Pertence%2028%20no%20Catete%20-%20RJ."
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-full bg-bronze text-midnight hover:bg-white font-bold text-xs uppercase tracking-wider py-3.5 rounded-xl transition-all shadow-lg flex items-center justify-center gap-2"
                  >
                    <PhoneCall size={15} /> {tC.btnWhatsApp}
                  </a>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Main Content Sections */}
      <section className="max-w-7xl mx-auto px-6 pb-16 space-y-12">
        {/* Resumo do Imóvel — Ficha Técnica e Diligência */}
        <article className="bg-midnight-light/30 rounded-3xl p-8 sm:p-12 border border-white/10 text-left space-y-6">
          <div className="flex items-center gap-3 text-bronze">
            <Building2 size={24} className="shrink-0" />
            <h2 className="text-2xl sm:text-3xl font-serif text-white font-bold">
              {tC.specsTitle} — Ficha Técnica e Características Oficiais
            </h2>
          </div>

          <p className="text-text-muted text-sm sm:text-base leading-relaxed">
            {item.description}
          </p>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 pt-4">
            <div className="bg-midnight/60 p-6 rounded-2xl border border-white/10 space-y-3">
              <h3 className="text-bronze font-serif font-bold text-base flex items-center gap-2">
                <FileCheck size={18} /> Identificação Imobiliária e Registral
              </h3>
              <ul className="text-xs sm:text-sm text-text-muted space-y-2">
                <li><strong className="text-white">Endereço Oficial:</strong> Rua Andrade Pertence, nº 28, Apartamento 704 — Catete, Rio de Janeiro/RJ</li>
                <li><strong className="text-white">Bairro e Zona:</strong> Catete — Zona Sul do Rio de Janeiro</li>
                <li><strong className="text-white">Cartório de Registro:</strong> Matrícula nº 47.723 do 9º Ofício de Registro de Imóveis do Rio de Janeiro (9º RGI)</li>
                <li><strong className="text-white">Inscrição Municipal (IPTU):</strong> 0.767.781-8</li>
                <li><strong className="text-white">Área Privativa:</strong> 67 metros quadrados (67 m²)</li>
                <li><strong className="text-white">Andar e Posição:</strong> 7º pavimento, posição de fundos (silêncio absoluto e privacidade)</li>
                <li><strong className="text-white">Distribuição Interna:</strong> Sala de estar, 2 quartos (sendo 1 suíte), cozinha e banheiro social</li>
                <li><strong className="text-white">Infraestrutura do Edifício:</strong> 8 andares e cobertura (4 por andar), portaria das 7h às 20h, playground e 2 elevadores (sem vaga para o apto 704)</li>
              </ul>
            </div>

            <div className="bg-midnight/60 p-6 rounded-2xl border border-white/10 space-y-3">
              <h3 className="text-bronze font-serif font-bold text-base flex items-center gap-2">
                <Landmark size={18} /> Dados da Execução e Valoração Oficial
              </h3>
              <ul className="text-xs sm:text-sm text-text-muted space-y-2">
                <li><strong className="text-white">Processo de Origem:</strong> Execução Judicial / TJRJ</li>
                <li><strong className="text-white">Foro Competente:</strong> Tribunal de Justiça do Estado do Rio de Janeiro / Comarca da Capital</li>
                <li><strong className="text-white">Valor da Avaliação Homologada:</strong> R$ 627.790,00</li>
                <li><strong className="text-white">Lance Inicial 1ª Praça (100%):</strong> R$ 627.790,00 (09/12/2026 às 12:00h)</li>
                <li><strong className="text-white">Lance Inicial 2ª Praça (50%):</strong> R$ 313.895,00 (11/12/2026 às 12:00h)</li>
                <li><strong className="text-white">Parcelamento Judicial:</strong> Admissível pelo Art. 895 do CPC (25% de sinal + até 30 parcelas mensais)</li>
                <li><strong className="text-white">Sub-rogação Fiscal:</strong> Débitos de IPTU anteriores sub-rogam-se no preço (Art. 130 do CTN)</li>
              </ul>
            </div>
          </div>
        </article>

        {/* Detalhamento da Unidade Residencial */}
        <article className="bg-midnight-light/30 rounded-3xl p-8 sm:p-12 border border-white/10 text-left space-y-6">
          <div className="flex items-center gap-3 text-bronze">
            <Sparkles size={24} className="shrink-0" />
            <h2 className="text-2xl sm:text-3xl font-serif text-white font-bold">
              Detalhamento da Unidade Residencial — 67 m² com Suíte no 7º Andar
            </h2>
          </div>

          <p className="text-text-muted text-sm sm:text-base leading-relaxed">
            Localizado no 7º pavimento do edifício, o apartamento 704 conjuga excelente aproveitamento de planta com a conveniência de estar no coração da Zona Sul:
          </p>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 pt-2">
            <div className="bg-midnight/60 p-6 rounded-2xl border border-white/10 space-y-3">
              <div className="text-bronze font-bold text-sm flex items-center gap-2">
                <span className="w-6 h-6 rounded-full bg-bronze/20 text-bronze flex items-center justify-center text-xs">1</span>
                Posição de Fundos: Silêncio e Conforto
              </div>
              <p className="text-xs text-text-muted leading-relaxed">
                Por estar voltado para os fundos no 7º andar, o imóvel oferece isolamento acústico natural contra o burburinho da rua, garantindo tranquilidade superior para o descanso da família.
              </p>
            </div>

            <div className="bg-midnight/60 p-6 rounded-2xl border border-white/10 space-y-3">
              <div className="text-bronze font-bold text-sm flex items-center gap-2">
                <span className="w-6 h-6 rounded-full bg-bronze/20 text-bronze flex items-center justify-center text-xs">2</span>
                Planta Inteligente com Suíte
              </div>
              <p className="text-xs text-text-muted leading-relaxed">
                São 67 m² distribuídos com precisão em sala de estar, 2 dormitórios aconchegantes — com destaque para a suíte privativa —, banheiro social e cozinha com área funcional.
              </p>
            </div>

            <div className="bg-midnight/60 p-6 rounded-2xl border border-white/10 space-y-3">
              <div className="text-bronze font-bold text-sm flex items-center gap-2">
                <span className="w-6 h-6 rounded-full bg-bronze/20 text-bronze flex items-center justify-center text-xs">3</span>
                Condomínio com Lazer e Portaria
              </div>
              <p className="text-xs text-text-muted leading-relaxed">
                Edifício com portaria presencial em horário estendido (7h às 20h), playground para crianças, 2 elevadores modernos e apenas 4 apartamentos por andar, garantindo ambiente familiar.
              </p>
            </div>
          </div>
        </article>

        {/* Contexto de Mercado — Catete */}
        <article className="bg-midnight-light/30 rounded-3xl p-8 sm:p-12 border border-white/10 text-left space-y-6">
          <div className="flex items-center gap-3 text-bronze">
            <Compass size={24} className="shrink-0" />
            <h2 className="text-2xl sm:text-3xl font-serif text-white font-bold">
              Contexto de Mercado: Centralidade no Catete e Excepcional Margem de Avaliação
            </h2>
          </div>

          <p className="text-text-muted text-sm sm:text-base leading-relaxed">
            O Catete é um dos bairros mais tradicionais e funcionais da Zona Sul do Rio de Janeiro. Faz divisa imediata com o Flamengo e a Glória, concentrando rica herança histórica como o Museu da República (antigo Palácio Presidencial do Catete) e seus aprazíveis jardins imperiais tombados.
          </p>

          <p className="text-text-muted text-sm sm:text-base leading-relaxed">
            A Rua Andrade Pertence goza de localização privilegiada: estritamente residencial, a breves passos da estação de Metrô Catete, permitindo mobilidade instantânea para o Centro financeiro, Lapa, Botafogo, Copacabana e Ipanema, além da facilidade de acesso a pé ao Aterro do Flamengo.
          </p>

          <div className="p-6 bg-bronze/10 border border-bronze/30 rounded-2xl space-y-2">
            <div className="text-bronze font-serif font-bold text-base flex items-center gap-2">
              <ShieldCheck size={18} /> Avaliação Financeira e Preço por Metro Quadrado
            </div>
            <p className="text-xs sm:text-sm text-text-muted leading-relaxed">
              Enquanto o metro quadrado de apartamentos residenciais no Catete varia tipicamente entre R$ 8.500,00 e R$ 12.000,00/m², na 2ª Praça deste leilão judicial (R$ 313.895,00) este imóvel de 67 m² com 2 quartos e suíte pode ser arrematado por apenas <strong>~R$ 4.685,00/m²</strong>. Trata-se de um desconto integral de 50% sobre o laudo oficial de R$ 627.790,00, gerando enorme margem de segurança patrimonial tanto para quem busca moradia própria quitada quanto para investidores focados em locação tradicional ou de temporada.
            </p>
          </div>
        </article>

        {/* Como Participar do Leilão Judicial */}
        <article className="bg-midnight-light/30 rounded-3xl p-8 sm:p-12 border border-white/10 text-left space-y-6">
          <div className="flex items-center gap-3 text-bronze">
            <BookOpen size={24} className="shrink-0" />
            <h2 className="text-2xl sm:text-3xl font-serif text-white font-bold">
              Como Participar do Leilão da Rua Andrade Pertence nº 28
            </h2>
          </div>

          <p className="text-text-muted text-sm sm:text-base leading-relaxed">
            Para assegurar a participação com conformidade técnica e jurídica perante o Tribunal de Justiça do Rio de Janeiro, o arrematante deve cumprir as etapas fundamentais:
          </p>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 pt-2">
            <div className="bg-midnight/60 p-6 rounded-2xl border border-white/10 space-y-3">
              <div className="text-bronze font-bold text-sm flex items-center gap-2">
                <span className="w-6 h-6 rounded-full bg-bronze/20 text-bronze flex items-center justify-center text-xs">1</span>
                Habilitação e Credenciamento
              </div>
              <p className="text-xs text-text-muted leading-relaxed">
                Cadastro e envio de documentação perante o portal oficial do leiloeiro público designado pelo juízo com antecedência de 24 a 48 horas da 1ª Praça.
              </p>
            </div>

            <div className="bg-midnight/60 p-6 rounded-2xl border border-white/10 space-y-3">
              <div className="text-bronze font-bold text-sm flex items-center gap-2">
                <span className="w-6 h-6 rounded-full bg-bronze/20 text-bronze flex items-center justify-center text-xs">2</span>
                Auditoria e Análise Processual
              </div>
              <p className="text-xs text-text-muted leading-relaxed">
                Exame detalhado da Matrícula 47.723 do 9º RGI, certidões fiscais de IPTU nº 0.767.781-8, regularidade condominial e certificação das intimações judiciais.
              </p>
            </div>

            <div className="bg-midnight/60 p-6 rounded-2xl border border-white/10 space-y-3">
              <div className="text-bronze font-bold text-sm flex items-center gap-2">
                <span className="w-6 h-6 rounded-full bg-bronze/20 text-bronze flex items-center justify-center text-xs">3</span>
                Lance à Vista ou Parcelado (CPC Art. 895)
              </div>
              <p className="text-xs text-text-muted leading-relaxed">
                Elaboração de proposta escrita de parcelamento judicial com entrada mínima de 25% (R$ 78.473,75 na 2ª praça) e saldo dividido em até 30 parcelas mensais corrigidas.
              </p>
            </div>
          </div>
        </article>

        {/* Importância da Assessoria Jurídica Especializada e Fases do Acompanhamento */}
        <article className="bg-midnight-light/30 rounded-3xl p-8 sm:p-12 border border-white/10 text-left space-y-8">
          <div className="flex items-center gap-3 text-bronze">
            <Scale size={24} className="shrink-0" />
            <h2 className="text-2xl sm:text-3xl font-serif text-white font-bold">
              Importância da Assessoria Jurídica Especializada e Fases do Acompanhamento
            </h2>
          </div>

          <p className="text-text-muted text-sm sm:text-base leading-relaxed">
            A arrematação judicial constitui aquisição originária de propriedade, o que extingue gravames anteriores. No entanto, o assessoramento por advogados especialistas é indispensável para conduzir as 4 fases críticas:
          </p>

          <div className="grid grid-cols-1 md:grid-cols-4 gap-4 pt-2">
            <div className="bg-midnight/60 p-5 rounded-2xl border border-white/10 space-y-2">
              <div className="text-bronze font-bold text-sm flex items-center gap-1.5">
                <CheckCircle2 size={16} /> 1. Due Diligence
              </div>
              <p className="text-xs text-text-muted">
                Auditoria minuciosa da Matrícula 47.723 (9º RGI), certidões fiscais e verificação de débitos de IPTU e condomínio.
              </p>
            </div>

            <div className="bg-midnight/60 p-5 rounded-2xl border border-white/10 space-y-2">
              <div className="text-bronze font-bold text-sm flex items-center gap-1.5">
                <CheckCircle2 size={16} /> 2. Estratégia de Lance
              </div>
              <p className="text-xs text-text-muted">
                Credenciamento perante o leiloeiro, cálculo do teto de lance e formalização da proposta de parcelamento judicial (Art. 895 CPC).
              </p>
            </div>

            <div className="bg-midnight/60 p-5 rounded-2xl border border-white/10 space-y-2">
              <div className="text-bronze font-bold text-sm flex items-center gap-1.5">
                <CheckCircle2 size={16} /> 3. Homologação & Custas
              </div>
              <p className="text-xs text-text-muted">
                Acompanhamento da assinatura do Auto de Arrematação, recolhimento seguro do ITBI e custas de baixa de gravames.
              </p>
            </div>

            <div className="bg-midnight/60 p-5 rounded-2xl border border-white/10 space-y-2">
              <div className="text-bronze font-bold text-sm flex items-center gap-1.5">
                <CheckCircle2 size={16} /> 4. Carta, RGI & Posse
              </div>
              <p className="text-xs text-text-muted">
                Expedição e registro da Carta de Arrematação no 9º RGI e cumprimento rápido do Mandado de Imissão na Posse com entrega das chaves.
              </p>
            </div>
          </div>
        </article>

        {/* Conteúdos e Serviços Relacionados */}
        <section className="bg-midnight-light/30 rounded-3xl p-8 sm:p-12 border border-white/10 space-y-8 text-left">
          <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-6 border-b border-white/10 pb-6">
            <div className="space-y-2">
              <h3 className="text-white font-serif text-xl sm:text-2xl font-bold">{tC.relatedTitle}</h3>
              <p className="text-xs sm:text-sm text-text-muted">
                Conheça nossos artigos, guias jurídicos e serviços especializados em leilões imobiliários no Rio de Janeiro.
              </p>
            </div>
            <div className="flex flex-wrap items-center gap-4 shrink-0">
              <Link 
                to="/assessoria-leiloes-judiciais-imoveis-rio-de-janeiro/"
                className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-widest text-bronze hover:text-white border border-bronze/30 hover:border-white px-4 py-3 rounded-xl transition-all"
              >
                {tC.auctionsTitle} <ChevronRight size={14} />
              </Link>
              <Link 
                to="/servicos/"
                className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-widest text-white/80 hover:text-white border border-white/10 hover:border-white px-4 py-3 rounded-xl transition-all"
              >
                {tC.practiceAreas} <ChevronRight size={14} />
              </Link>
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
            {[
              {
                title: 'Como Analisar um Imóvel em Leilão Antes de Dar um Lance',
                desc: 'Guia prático com checklist de análise de edital, vistoria, ônus e viabilidade jurídica.',
                path: '/blog/como-analisar-imovel-em-leilao-antes-de-dar-um-lance-guia-completo/'
              },
              {
                title: 'Quais Dívidas Acompanham o Imóvel em Leilão?',
                desc: 'Entenda a responsabilidade por dívidas de condomínio, IPTU e penhoras anteriores à arrematação.',
                path: '/blog/quais-dividas-acompanham-imovel-adquirido-em-leilao/'
              },
              {
                title: 'Due Diligence Imobiliária e Auditoria Jurídica',
                desc: 'Auditoria completa de certidões, ônus processuais e verificação de riscos contratuais.',
                path: '/blog/direito-imobiliario-due-diligence-compra/'
              },
              {
                title: 'Guia de Compra e Venda Segura de Imóveis no RJ',
                desc: 'Passo a passo jurídico para aquisições imobiliárias seguras no Rio de Janeiro.',
                path: '/blog/guia-compra-venda-segura-imoveis-rj/'
              },
              {
                title: 'Apartamento em Leilão por Débito de Condomínio',
                desc: 'Entenda como funciona o leilão judicial de dívida de cota condominial e como se resguardar.',
                path: '/blog/apartamento-leilao-debito-condominial/'
              },
              {
                title: 'Qual Bairro do Rio de Janeiro Vale Mais a Pena Comprar em Leilão?',
                desc: 'Comparativo de rentabilidade, liquidez e valor do metro quadrado na Zona Sul carioca.',
                path: '/blog/qual-bairro-rio-de-janeiro-vale-mais-a-pena-comprar-em-leilao/'
              }
            ].map((link, idx) => (
              <Link 
                key={idx}
                to={link.path} 
                className="p-5 bg-white/5 hover:bg-white/10 rounded-2xl border border-white/5 hover:border-bronze/40 transition-all flex items-center justify-between group text-left shadow-sm"
              >
                <div className="space-y-1">
                  <h4 className="text-sm font-semibold text-white group-hover:text-bronze transition-colors">{link.title}</h4>
                  <p className="text-xs text-text-muted">{link.desc}</p>
                </div>
                <ChevronRight size={18} className="text-bronze group-hover:translate-x-1 transition-transform shrink-0 ml-2" />
              </Link>
            ))}
          </div>
        </section>

        {/* FAQ Específica */}
        <article className="bg-midnight-light/30 rounded-3xl p-8 sm:p-12 border border-white/10 text-left space-y-6">
          <div className="flex items-center gap-3 text-bronze">
            <HelpCircle size={24} className="shrink-0" />
            <h2 className="text-2xl sm:text-3xl font-serif text-white font-bold">
              {tC.faqTitle}
            </h2>
          </div>

          <div className="space-y-4 pt-2">
            {item.faqs.map((faq, idx) => (
              <div 
                key={idx}
                className="rounded-2xl border border-white/5 bg-midnight/40 overflow-hidden transition-all hover:border-bronze/20"
              >
                <button
                  onClick={() => toggleFaq(idx)}
                  className="w-full p-6 text-left flex items-center justify-between gap-4 font-serif text-base sm:text-lg text-white hover:text-bronze transition-colors cursor-pointer"
                >
                  <span className="flex items-center gap-3">
                    <span className="text-bronze font-bold text-sm font-sans">P.</span>
                    {faq.q}
                  </span>
                  {openFaq === idx ? (
                    <ChevronUp size={18} className="text-bronze shrink-0" />
                  ) : (
                    <ChevronDown size={18} className="text-bronze shrink-0" />
                  )}
                </button>
                {openFaq === idx && (
                  <div className="px-6 pb-6 text-xs sm:text-sm text-text-muted leading-relaxed font-sans border-t border-white/5 pt-4">
                    {faq.a}
                  </div>
                )}
              </div>
            ))}
          </div>
        </article>

        {/* CTA Sóbrio Final com conformidade OAB */}
        <section className="bg-bronze p-8 sm:p-12 md:p-14 rounded-3xl text-midnight text-center shadow-2xl border border-bronze/30">
          <div className="max-w-3xl mx-auto text-center space-y-4">
            <h2 className="text-2xl sm:text-3xl font-serif font-bold text-midnight text-center">
              {tC.ctaTitle}
            </h2>
            <p className="text-sm sm:text-base opacity-90 leading-relaxed font-medium text-center">
              {tC.ctaDesc}
            </p>

            <div className="flex flex-col sm:flex-row gap-4 items-center justify-center pt-4">
              <a 
                href="https://wa.me/5521979549241?text=Ol%C3%A1,%20gostaria%20de%20informa%C3%A7%C3%B5es%20sobre%20a%20assessoria%20jur%C3%ADdica%20para%20o%20leil%C3%A3o%20do%20apartamento%20704%20na%20Rua%20Andrade%20Pertence%2028%20no%20Catete%20-%20RJ."
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2.5 bg-midnight text-white px-8 py-4 rounded-xl font-bold uppercase tracking-widest text-xs hover:bg-white hover:text-midnight transition-all shadow-lg"
              >
                <PhoneCall size={16} />
                {tC.ctaWA}
              </a>

              <a 
                href="mailto:Juniorsadv@hotmail.com" 
                className="inline-flex items-center justify-center gap-2 border-2 border-midnight text-midnight px-8 py-4 rounded-xl font-bold uppercase tracking-widest text-xs hover:bg-midnight hover:text-white transition-all"
              >
                {tC.ctaEmail}
              </a>
            </div>

            <p className="pt-4 text-[11px] uppercase tracking-wider opacity-80 font-semibold text-center">
              {tC.ctaFooterNote} • Soares Martins Advogados — Advocacia em estrita conformidade com o Provimento 205/2021 da OAB
            </p>
          </div>
        </section>
      </section>

      {/* Modal Resumo Didático do Edital */}
      {showEditalModal && (
        <div className="fixed inset-0 z-[1000] bg-midnight/90 backdrop-blur-md flex items-center justify-center p-4">
          <div className="bg-midnight-light border border-bronze/30 rounded-3xl p-6 sm:p-8 max-w-2xl w-full text-left space-y-6 max-h-[90vh] overflow-y-auto">
            <div className="flex items-center justify-between border-b border-white/10 pb-4">
              <h3 className="text-xl font-serif text-white font-bold flex items-center gap-2">
                <FileText size={20} className="text-bronze" /> {tC.modalTitle}
              </h3>
              <button 
                onClick={() => setShowEditalModal(false)}
                className="text-text-muted hover:text-white p-1 rounded-lg text-sm cursor-pointer"
              >
                ✕ {tC.modalClose}
              </button>
            </div>

            <div className="space-y-4 text-xs sm:text-sm text-text-muted leading-relaxed">
              <div className="p-4 bg-midnight rounded-xl border border-white/5 space-y-1">
                <div className="text-white font-semibold">Localização Oficial:</div>
                <div>{item.address} (Catete)</div>
              </div>

              <div className="p-4 bg-midnight rounded-xl border border-white/5 space-y-1">
                <div className="text-white font-semibold">{tC.specsValuation}:</div>
                <div className="text-bronze font-bold">{item.val}</div>
              </div>

              <div className="p-4 bg-midnight rounded-xl border border-white/5 space-y-1">
                <div className="text-white font-semibold">Praças Judiciais e Lances Mínimos:</div>
                <div>1ª Praça: {item.p1Date} ({item.val} — 100% da Avaliação)</div>
                <div>2ª Praça: {item.p2Date} ({item.p2Val})</div>
              </div>

              <div className="p-4 bg-midnight rounded-xl border border-white/5 space-y-1">
                <div className="text-white font-semibold">Registro e IPTU:</div>
                <div>{item.rgi} | Inscrição Municipal: {item.iptu}</div>
              </div>

              {item.modal.sections.map((sec, i) => (
                <div key={i} className="p-4 bg-midnight rounded-xl border border-white/5 space-y-1">
                  <div className="text-white font-semibold">{sec.title}</div>
                  <div>{sec.text}</div>
                </div>
              ))}
            </div>

            <div className="pt-4 border-t border-white/10 flex justify-end gap-3">
              <button 
                onClick={() => setShowEditalModal(false)}
                className="px-5 py-2.5 bg-white/10 text-white rounded-xl text-xs font-bold uppercase tracking-wider hover:bg-white/20 transition-all cursor-pointer"
              >
                {tC.modalClose}
              </button>
              <a 
                href="https://wa.me/5521979549241?text=Ol%C3%A1,%20gostaria%20de%20solicitar%20o%20parecer%20completo%20do%20edital%20da%20Rua%20Andrade%20Pertence%2028%20no%20Catete%20-%20RJ."
                target="_blank"
                rel="noopener noreferrer"
                className="px-5 py-2.5 bg-bronze text-midnight font-bold rounded-xl text-xs uppercase tracking-wider hover:bg-white transition-all inline-flex items-center gap-1.5"
              >
                {tC.btnWhatsApp} <ExternalLink size={12} />
              </a>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default CateteAndradePertence28AuctionPage;
