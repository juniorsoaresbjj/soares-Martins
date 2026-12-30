
import React, { useState, useEffect } from 'react';
import { Routes, Route, Navigate, useLocation, useNavigate } from 'react-router-dom';
import { LanguageProvider, useLanguage } from './context/LanguageContext';
import { trackWhatsAppClick, trackPhoneClick } from './services/analytics';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import AboutSection from './components/AboutSection';
import QuoteSection from './components/QuoteSection';
import DataSection from './components/DataSection';
import Services from './components/Services';
import ContactSection from './components/ContactSection';
import FAQSection from './components/FAQSection';
import Footer from './components/Footer';
import SEO from './components/SEO';
import ScrollReveal from './components/ScrollReveal';
import { AsyncRoute } from './routes/routeComponents';

type ViewType = 'home' | 'history' | 'services' | 'team' | 'contact' | 'blog';

const homeSchema = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "WebSite",
      "@id": "https://soaresmartinsadv.com/#website",
      "url": "https://soaresmartinsadv.com",
      "name": "Soares Martins Advogados",
      "description": "Advogado Condominial e Imobiliário no Rio de Janeiro. Assessoria jurídica para condomínios, síndicos, proprietários e locadores."
    },
    {
      "@type": "Organization",
      "@id": "https://soaresmartinsadv.com/#organization",
      "name": "Soares Martins Advogados",
      "url": "https://soaresmartinsadv.com",
      "logo": {
        "@type": "ImageObject",
        "@id": "https://soaresmartinsadv.com/#logo",
        "url": "https://soaresmartinsadv.com/favicon.svg",
        "caption": "Soares Martins Advogados Logo"
      },
      "image": {
        "@id": "https://soaresmartinsadv.com/#logo"
      },
      "sameAs": [
        "https://www.instagram.com/soaresmartinsadvogados/"
      ]
    },
    {
      "@type": "LegalService",
      "@id": "https://soaresmartinsadv.com/#legalservice",
      "name": "Soares Martins Advogados",
      "url": "https://soaresmartinsadv.com",
      "logo": "https://soaresmartinsadv.com/favicon.svg",
      "image": "https://images.unsplash.com/photo-1497366216548-37526070297c?auto=format&fit=crop&w=1200&q=80",
      "telephone": ["+55-21-97954-9241", "+55-21-98352-5872"],
      "email": "soaresmartinsadv@hotmail.com",
      "priceRange": "$$",
      "address": {
        "@type": "PostalAddress",
        "streetAddress": "Rua Visconde de Pirajá, 414 - Sala 718 - Ipanema",
        "addressLocality": "Rio de Janeiro",
        "addressRegion": "RJ",
        "postalCode": "22410-002",
        "addressCountry": "BR"
      },
      "geo": {
        "@type": "GeoCoordinates",
        "latitude": -22.9836,
        "longitude": -43.2031
      },
      "openingHoursSpecification": {
        "@type": "OpeningHoursSpecification",
        "dayOfWeek": [
          "Monday",
          "Tuesday",
          "Wednesday",
          "Thursday",
          "Friday"
        ],
        "opens": "09:00",
        "closes": "18:00"
      },
      "areaServed": {
        "@type": "AdministrativeArea",
        "name": "Rio de Janeiro"
      }
    }
  ]
};

const AppContent: React.FC = () => {
  const { language } = useLanguage();
  const [isAIModalOpen, setIsAIModalOpen] = useState(false);
  const [initialAIInput, setInitialAIInput] = useState('');
  const location = useLocation();
  const navigate = useNavigate();
  const [view, setView] = useState<ViewType>('home');

  const getWhatsAppMessage = () => {
    switch (language) {
      case 'es':
        return '¡Hola! Me gustaría hablar con un abogado de Soares %26 Martins Advogados.';
      case 'en':
        return 'Hello! I would like to speak with an attorney from Soares %26 Martins Advogados.';
      default:
        return 'Olá! Gostaria de falar com um advogado da Soares %26 Martins Advogados.';
    }
  };

  const getWhatsAppTooltip = () => {
    switch (language) {
      case 'es':
        return 'Contactar por WhatsApp';
      case 'en':
        return 'Contact via WhatsApp';
      default:
        return 'Falar no WhatsApp';
    }
  };

  useEffect(() => {
    // Normalize path by removing trailing slash for comparison
    const path = location.pathname.endsWith('/') && location.pathname !== '/' 
      ? location.pathname.slice(0, -1) 
      : location.pathname;
    const hash = location.hash.toLowerCase();
    
    if (path === '/historia' || hash === '#history' || hash === '#escritorio') {
      setView('history');
    } else if (path === '/servicos' || hash === '#services' || hash === '#atuacao') {
      setView('services');
    } else if (path === '/equipe' || hash === '#team' || hash === '#equipe') {
      setView('team');
    } else if (path === '/contato' || hash === '#contact' || hash === '#contato') {
      setView('contact');
    } else if (path === '/blog' || hash === '#blog') {
      setView('blog');
    } else if (path === '/') {
      setView('home');
    }
    
    if (!hash) {
      window.scrollTo(0, 0);
    }

    // Google Analytics 4 (GA4) - Rastreamento de visualização de páginas em SPA
    if (typeof window !== 'undefined' && typeof (window as any).gtag === 'function') {
      (window as any).gtag('config', 'G-XKSBFW851Q', {
        page_path: location.pathname + location.search + location.hash,
        page_location: window.location.href,
        page_title: document.title,
      });
    }
  }, [location]);

  // Google Analytics 4 (GA4) - Rastreamento de cliques em WhatsApp e Telefone
  useEffect(() => {
    const handleGlobalClick = (event: MouseEvent) => {
      const target = event.target as HTMLElement | null;
      if (!target) return;

      const anchor = target.closest('a');
      if (!anchor || !anchor.href) return;

      const href = anchor.href;
      if (href.includes('wa.me') || href.includes('api.whatsapp.com')) {
        trackWhatsAppClick(href);
      } else if (href.startsWith('tel:')) {
        const phoneNumber = href.replace(/^tel:/, '');
        trackPhoneClick(phoneNumber);
      }
    };

    document.addEventListener('click', handleGlobalClick, { capture: true });
    return () => {
      document.removeEventListener('click', handleGlobalClick, { capture: true });
    };
  }, []);

  const navigateToHome = () => {
    navigate('/');
    setView('home');
  };

  return (
    <div className="min-h-screen flex flex-col font-sans text-midnight bg-midnight">
      <Navbar currentView={view} />
      
      <main className="flex-grow">
        <Routes>
          <Route path="/" element={
            <div className="animate-fade-in-up">
              <SEO 
                title="Advogado Condominial e Imobiliário RJ | Soares Martins" 
                description="Advogado condominial e imobiliário no RJ. Assessoria jurídica para condomínios, síndicos, contratos de locações, cobranças e ações de despejo no Rio de Janeiro."
                canonical="https://soaresmartinsadv.com/"
                schema={homeSchema}
              />
              <Hero />
              <ScrollReveal>
                <AboutSection />
              </ScrollReveal>
              <ScrollReveal>
                <QuoteSection />
              </ScrollReveal>
              <ScrollReveal>
                <Services />
              </ScrollReveal>
              <ScrollReveal>
                <DataSection />
              </ScrollReveal>
              <ScrollReveal>
                <FAQSection onOpenDiagnostic={(contextText) => {
                  setInitialAIInput(contextText);
                  setIsAIModalOpen(true);
                }} />
              </ScrollReveal>
              <ScrollReveal>
                <ContactSection />
              </ScrollReveal>
              
              {/* Botão flutuante para WhatsApp */}
              <a 
                href={`https://wa.me/5521979549241?text=${getWhatsAppMessage()}`}
                target="_blank"
                rel="noopener noreferrer"
                className="fixed bottom-28 right-8 z-[500] bg-[#25D366] text-white w-16 h-16 rounded-full shadow-2xl flex items-center justify-center hover:scale-110 transition-transform group cursor-pointer"
                aria-label="Falar conosco no WhatsApp"
              >
                <span className="absolute right-20 bg-midnight text-white px-4 py-2 rounded-lg text-xs font-bold whitespace-nowrap opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none">
                  {getWhatsAppTooltip()}
                </span>
                <svg className="w-8 h-8 fill-current" viewBox="0 0 24 24">
                  <path d="M12.031 6.172c-3.181 0-5.767 2.586-5.768 5.766-.001 1.298.432 2.519 1.22 3.504l-.794 2.899 2.973-.779c.954.52 2.035.794 3.137.795h.002c3.181 0 5.767-2.586 5.768-5.766 0-1.54-.599-2.987-1.688-4.077a5.72 5.72 0 00-4.074-1.688zM12 18c-1.12 0-2.22-.3-3.18-.87l-.23-.13-1.78.47.48-1.73-.15-.24A5.96 5.96 0 016 12c0-3.31 2.69-6 6-6s6 2.69 6 6-2.69 6-6 6zm3.3-4.3c-.18-.09-1.06-.52-1.22-.58-.16-.06-.28-.09-.4.09-.12.18-.46.58-.57.7-.1.12-.21.13-.39.04a4.93 4.93 0 01-1.44-.89c-.39-.34-.65-.77-.73-.91-.08-.14-.01-.22.06-.29.06-.06.14-.17.21-.25.07-.08.1-.14.15-.24.05-.1.02-.19-.01-.25-.03-.06-.3-.72-.41-.98-.11-.26-.22-.22-.3-.22-.08 0-.17-.01-.26-.01a.5.5 0 00-.36.17c-.12.13-.47.46-.47 1.13 0 .67.49 1.32.56 1.41.07.09.96 1.46 2.33 2.05.33.14.58.22.78.29.33.1.63.09.87.05.27-.04.87-.36 1-.7.13-.34.13-.63.09-.7-.04-.07-.16-.1-.33-.19z" />
                  <path d="M12.004.01C5.397.01.06 5.348.057 11.957c-.001 2.097.546 4.142 1.587 5.946L0 24l6.326-1.659c1.751.952 3.719 1.453 5.724 1.454h.005c6.613 0 11.949-5.34 11.953-11.997A11.9 11.9 0 0012.004.01zm0 21.99a9.87 9.87 0 01-5.021-1.378l-.36-.214-3.733.978.995-3.636-.235-.374A9.86 9.86 0 012.14 11.96c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.028 6.988 2.896a9.827 9.827 0 012.893 6.992c-.001 5.45-4.437 9.884-9.887 9.884z" />
                </svg>
              </a>

              {/* Botão flutuante para Diagnóstico IA */}
              <button 
                onClick={() => setIsAIModalOpen(true)}
                className="fixed bottom-8 right-8 z-[500] bg-bronze text-midnight w-16 h-16 rounded-full shadow-2xl flex items-center justify-center hover:scale-110 transition-transform group"
                aria-label="Abrir diagnóstico jurídico com IA"
              >
                <span className="absolute right-20 bg-midnight text-white px-4 py-2 rounded-lg text-xs font-bold whitespace-nowrap opacity-0 group-hover:opacity-100 transition-opacity">
                  Diagnóstico IA
                </span>
                <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M13 10V3L4 14h7v7l9-11h-7z"/></svg>
              </button>
            </div>
          } />
          
          <Route path="/historia/" element={<AsyncRoute routeKey="HistoryPage" componentProps={{ onBack: navigateToHome }} />} />
          <Route path="/servicos/" element={<AsyncRoute routeKey="ServicesPage" componentProps={{ onBack: navigateToHome }} />} />
          <Route path="/equipe/" element={<AsyncRoute routeKey="TeamPage" componentProps={{ onBack: navigateToHome }} />} />
          <Route path="/contato/" element={<AsyncRoute routeKey="ContactPage" componentProps={{ onBack: navigateToHome }} />} />
          <Route path="/blog/" element={<AsyncRoute routeKey="BlogPage" componentProps={{ onBack: navigateToHome }} />} />
          <Route path="/blog" element={<AsyncRoute routeKey="BlogPage" componentProps={{ onBack: navigateToHome }} />} />
          <Route path="/blog/pagina/:page/" element={<AsyncRoute routeKey="BlogPage" componentProps={{ onBack: navigateToHome }} />} />
          <Route path="/blog/pagina/:page" element={<AsyncRoute routeKey="BlogPage" componentProps={{ onBack: navigateToHome }} />} />
          <Route path="/blog/:slug/" element={<AsyncRoute routeKey="BlogPage" componentProps={{ onBack: navigateToHome }} />} />
          <Route path="/blog/:slug" element={<AsyncRoute routeKey="BlogPage" componentProps={{ onBack: navigateToHome }} />} />
          
          {/* Subpágina de leilão específico em Copacabana */}
          <Route path="/assessoria-leiloes-judiciais-imoveis-rio-de-janeiro/copacabana/apartamento/rua-ministro-viveiros-de-castro-32/" element={<AsyncRoute routeKey="CopacabanaAuctionPage" />} />
          <Route path="/assessoria-leiloes-judiciais-imoveis-rio-de-janeiro/copacabana/apartamento/rua-ministro-viveiros-de-castro-32" element={<AsyncRoute routeKey="CopacabanaAuctionPage" />} />

          <Route path="/assessoria-leiloes-judiciais-imoveis-rio-de-janeiro/copacabana/apartamento/avenida-atlantica-2376/" element={<AsyncRoute routeKey="AtlanticaAuctionPage" />} />
          <Route path="/assessoria-leiloes-judiciais-imoveis-rio-de-janeiro/copacabana/apartamento/avenida-atlantica-2376" element={<AsyncRoute routeKey="AtlanticaAuctionPage" />} />

          <Route path="/assessoria-leiloes-judiciais-imoveis-rio-de-janeiro/urca/casa/rua-marechal-cantuaria-75/" element={<AsyncRoute routeKey="UrcaAuctionPage" />} />
          <Route path="/assessoria-leiloes-judiciais-imoveis-rio-de-janeiro/urca/casa/rua-marechal-cantuaria-75" element={<AsyncRoute routeKey="UrcaAuctionPage" />} />

          <Route path="/assessoria-leiloes-judiciais-imoveis-rio-de-janeiro/copacabana/apartamento/avenida-prado-junior-298/" element={<AsyncRoute routeKey="PradoJuniorAuctionPage" />} />
          <Route path="/assessoria-leiloes-judiciais-imoveis-rio-de-janeiro/copacabana/apartamento/avenida-prado-junior-298" element={<AsyncRoute routeKey="PradoJuniorAuctionPage" />} />

          <Route path="/assessoria-leiloes-judiciais-imoveis-rio-de-janeiro/copacabana/apartamento/avenida-nossa-senhora-de-copacabana-1003/" element={<AsyncRoute routeKey="NossaSenhoraCopacabanaAuctionPage" />} />
          <Route path="/assessoria-leiloes-judiciais-imoveis-rio-de-janeiro/copacabana/apartamento/avenida-nossa-senhora-de-copacabana-1003" element={<AsyncRoute routeKey="NossaSenhoraCopacabanaAuctionPage" />} />

          <Route path="/assessoria-leiloes-judiciais-imoveis-rio-de-janeiro/catete/apartamento/rua-silveira-martins-140/" element={<AsyncRoute routeKey="SilveiraMartinsAuctionPage" />} />
          <Route path="/assessoria-leiloes-judiciais-imoveis-rio-de-janeiro/catete/apartamento/rua-silveira-martins-140" element={<AsyncRoute routeKey="SilveiraMartinsAuctionPage" />} />

          <Route path="/assessoria-leiloes-judiciais-imoveis-rio-de-janeiro/catete/apartamento/rua-silveira-martins-140-apto-503/" element={<AsyncRoute routeKey="SilveiraMartins503AuctionPage" />} />
          <Route path="/assessoria-leiloes-judiciais-imoveis-rio-de-janeiro/catete/apartamento/rua-silveira-martins-140-apto-503" element={<AsyncRoute routeKey="SilveiraMartins503AuctionPage" />} />

          <Route path="/assessoria-leiloes-judiciais-imoveis-rio-de-janeiro/botafogo/apartamento/rua-voluntarios-da-patria-381-apto-305/" element={<AsyncRoute routeKey="VoluntariosPatriaAuctionPage" />} />
          <Route path="/assessoria-leiloes-judiciais-imoveis-rio-de-janeiro/botafogo/apartamento/rua-voluntarios-da-patria-381-apto-305" element={<AsyncRoute routeKey="VoluntariosPatriaAuctionPage" />} />

          <Route path="/assessoria-leiloes-judiciais-imoveis-rio-de-janeiro/tijuca/apartamento/rua-haddock-lobo-191-apto-405/" element={<AsyncRoute routeKey="HaddockLoboAuctionPage" />} />
          <Route path="/assessoria-leiloes-judiciais-imoveis-rio-de-janeiro/tijuca/apartamento/rua-haddock-lobo-191-apto-405" element={<AsyncRoute routeKey="HaddockLoboAuctionPage" />} />

          <Route path="/assessoria-leiloes-judiciais-imoveis-rio-de-janeiro/leblon/apartamento/rua-general-urquiza-263/" element={<AsyncRoute routeKey="LeblonAuctionPage" />} />
          <Route path="/assessoria-leiloes-judiciais-imoveis-rio-de-janeiro/leblon/apartamento/rua-general-urquiza-263" element={<AsyncRoute routeKey="LeblonAuctionPage" />} />

          <Route path="/assessoria-leiloes-judiciais-imoveis-rio-de-janeiro/copacabana/apartamento/rua-siqueira-campos-43/" element={<AsyncRoute routeKey="SiqueiraCamposAuctionPage" />} />
          <Route path="/assessoria-leiloes-judiciais-imoveis-rio-de-janeiro/copacabana/apartamento/rua-siqueira-campos-43" element={<AsyncRoute routeKey="SiqueiraCamposAuctionPage" />} />

          <Route path="/assessoria-leiloes-judiciais-imoveis-rio-de-janeiro/botafogo/apartamento/rua-lauro-muller-36/" element={<AsyncRoute routeKey="LauroMullerAuctionPage" />} />
          <Route path="/assessoria-leiloes-judiciais-imoveis-rio-de-janeiro/botafogo/apartamento/rua-lauro-muller-36" element={<AsyncRoute routeKey="LauroMullerAuctionPage" />} />

          <Route path="/assessoria-leiloes-judiciais-imoveis-rio-de-janeiro/gavea/apartamento/rua-vice-governador-rubens-berardo-175/" element={<AsyncRoute routeKey="GaveaAuctionPage" />} />
          <Route path="/assessoria-leiloes-judiciais-imoveis-rio-de-janeiro/gavea/apartamento/rua-vice-governador-rubens-berardo-175" element={<AsyncRoute routeKey="GaveaAuctionPage" />} />

          <Route path="/assessoria-leiloes-judiciais-imoveis-rio-de-janeiro/gavea/apartamento/rua-marques-de-sao-vicente-86-apto-104/" element={<AsyncRoute routeKey="GaveaMarquesSaoVicente86AuctionPage" />} />
          <Route path="/assessoria-leiloes-judiciais-imoveis-rio-de-janeiro/gavea/apartamento/rua-marques-de-sao-vicente-86-apto-104" element={<AsyncRoute routeKey="GaveaMarquesSaoVicente86AuctionPage" />} />
          <Route path="/assessoria-leiloes-judiciais-imoveis-rio-de-janeiro/gavea/apartamento/rua-marques-de-sao-vicente-86/" element={<AsyncRoute routeKey="GaveaMarquesSaoVicente86AuctionPage" />} />
          <Route path="/assessoria-leiloes-judiciais-imoveis-rio-de-janeiro/gavea/apartamento/rua-marques-de-sao-vicente-86" element={<AsyncRoute routeKey="GaveaMarquesSaoVicente86AuctionPage" />} />

          <Route path="/assessoria-leiloes-judiciais-imoveis-rio-de-janeiro/jardim-botanico/apartamento/rua-engenheiro-pena-chaves-36-apto-402/" element={<AsyncRoute routeKey="JardimBotanicoPenaChaves36AuctionPage" />} />
          <Route path="/assessoria-leiloes-judiciais-imoveis-rio-de-janeiro/jardim-botanico/apartamento/rua-engenheiro-pena-chaves-36-apto-402" element={<AsyncRoute routeKey="JardimBotanicoPenaChaves36AuctionPage" />} />
          <Route path="/assessoria-leiloes-judiciais-imoveis-rio-de-janeiro/jardim-botanico/apartamento/rua-engenheiro-pena-chaves-36/" element={<AsyncRoute routeKey="JardimBotanicoPenaChaves36AuctionPage" />} />
          <Route path="/assessoria-leiloes-judiciais-imoveis-rio-de-janeiro/jardim-botanico/apartamento/rua-engenheiro-pena-chaves-36" element={<AsyncRoute routeKey="JardimBotanicoPenaChaves36AuctionPage" />} />

          <Route path="/assessoria-leiloes-judiciais-imoveis-rio-de-janeiro/gloria/apartamento/rua-santo-amaro-172-apto-205/" element={<AsyncRoute routeKey="GloriaSantoAmaro172AuctionPage" />} />
          <Route path="/assessoria-leiloes-judiciais-imoveis-rio-de-janeiro/gloria/apartamento/rua-santo-amaro-172-apto-205" element={<AsyncRoute routeKey="GloriaSantoAmaro172AuctionPage" />} />
          <Route path="/assessoria-leiloes-judiciais-imoveis-rio-de-janeiro/gloria/apartamento/rua-santo-amaro-172/" element={<AsyncRoute routeKey="GloriaSantoAmaro172AuctionPage" />} />
          <Route path="/assessoria-leiloes-judiciais-imoveis-rio-de-janeiro/gloria/apartamento/rua-santo-amaro-172" element={<AsyncRoute routeKey="GloriaSantoAmaro172AuctionPage" />} />

          <Route path="/assessoria-leiloes-judiciais-imoveis-rio-de-janeiro/catete/apartamento/rua-andrade-pertence-28-apto-704/" element={<AsyncRoute routeKey="CateteAndradePertence28AuctionPage" />} />
          <Route path="/assessoria-leiloes-judiciais-imoveis-rio-de-janeiro/catete/apartamento/rua-andrade-pertence-28-apto-704" element={<AsyncRoute routeKey="CateteAndradePertence28AuctionPage" />} />
          <Route path="/assessoria-leiloes-judiciais-imoveis-rio-de-janeiro/catete/apartamento/rua-andrade-pertence-28/" element={<AsyncRoute routeKey="CateteAndradePertence28AuctionPage" />} />
          <Route path="/assessoria-leiloes-judiciais-imoveis-rio-de-janeiro/catete/apartamento/rua-andrade-pertence-28" element={<AsyncRoute routeKey="CateteAndradePertence28AuctionPage" />} />

          <Route path="/assessoria-leiloes-judiciais-imoveis-rio-de-janeiro/copacabana/apartamento/avenida-princesa-isabel-134-apto-801/" element={<AsyncRoute routeKey="CopacabanaPrincesaIsabel134AuctionPage" />} />
          <Route path="/assessoria-leiloes-judiciais-imoveis-rio-de-janeiro/copacabana/apartamento/avenida-princesa-isabel-134-apto-801" element={<AsyncRoute routeKey="CopacabanaPrincesaIsabel134AuctionPage" />} />
          <Route path="/assessoria-leiloes-judiciais-imoveis-rio-de-janeiro/copacabana/apartamento/avenida-princesa-isabel-134/" element={<AsyncRoute routeKey="CopacabanaPrincesaIsabel134AuctionPage" />} />
          <Route path="/assessoria-leiloes-judiciais-imoveis-rio-de-janeiro/copacabana/apartamento/avenida-princesa-isabel-134" element={<AsyncRoute routeKey="CopacabanaPrincesaIsabel134AuctionPage" />} />

          <Route path="/assessoria-leiloes-judiciais-imoveis-rio-de-janeiro/leblon/apartamento/rua-professor-saboya-ribeiro-60-apto-104/" element={<AsyncRoute routeKey="LeblonSaboyaRibeiro60AuctionPage" />} />
          <Route path="/assessoria-leiloes-judiciais-imoveis-rio-de-janeiro/leblon/apartamento/rua-professor-saboya-ribeiro-60-apto-104" element={<AsyncRoute routeKey="LeblonSaboyaRibeiro60AuctionPage" />} />
          <Route path="/assessoria-leiloes-judiciais-imoveis-rio-de-janeiro/leblon/apartamento/rua-professor-saboya-ribeiro-60/" element={<AsyncRoute routeKey="LeblonSaboyaRibeiro60AuctionPage" />} />
          <Route path="/assessoria-leiloes-judiciais-imoveis-rio-de-janeiro/leblon/apartamento/rua-professor-saboya-ribeiro-60" element={<AsyncRoute routeKey="LeblonSaboyaRibeiro60AuctionPage" />} />

          <Route path="/assessoria-leiloes-judiciais-imoveis-rio-de-janeiro/icarai/apartamento/avenida-jornalista-alberto-francisco-torres-237-apto-1004/" element={<AsyncRoute routeKey="IcaraiAlbertoTorres237AuctionPage" />} />
          <Route path="/assessoria-leiloes-judiciais-imoveis-rio-de-janeiro/icarai/apartamento/avenida-jornalista-alberto-francisco-torres-237-apto-1004" element={<AsyncRoute routeKey="IcaraiAlbertoTorres237AuctionPage" />} />
          <Route path="/assessoria-leiloes-judiciais-imoveis-rio-de-janeiro/icarai/apartamento/avenida-jornalista-alberto-francisco-torres-237/" element={<AsyncRoute routeKey="IcaraiAlbertoTorres237AuctionPage" />} />
          <Route path="/assessoria-leiloes-judiciais-imoveis-rio-de-janeiro/icarai/apartamento/avenida-jornalista-alberto-francisco-torres-237" element={<AsyncRoute routeKey="IcaraiAlbertoTorres237AuctionPage" />} />
          <Route path="/assessoria-leiloes-judiciais-imoveis-rio-de-janeiro/niteroi-icarai/apartamento/avenida-jornalista-alberto-francisco-torres-237-apto-1004/" element={<AsyncRoute routeKey="IcaraiAlbertoTorres237AuctionPage" />} />
          <Route path="/assessoria-leiloes-judiciais-imoveis-rio-de-janeiro/niteroi-icarai/apartamento/avenida-jornalista-alberto-francisco-torres-237-apto-1004" element={<AsyncRoute routeKey="IcaraiAlbertoTorres237AuctionPage" />} />

          <Route path="/assessoria-leiloes-judiciais-imoveis-rio-de-janeiro/flamengo/apartamento/rua-almirante-tamandare-21-apto-1101/" element={<AsyncRoute routeKey="FlamengoAlmiranteTamandare21AuctionPage" />} />
          <Route path="/assessoria-leiloes-judiciais-imoveis-rio-de-janeiro/flamengo/apartamento/rua-almirante-tamandare-21-apto-1101" element={<AsyncRoute routeKey="FlamengoAlmiranteTamandare21AuctionPage" />} />
          <Route path="/assessoria-leiloes-judiciais-imoveis-rio-de-janeiro/flamengo/apartamento/rua-almirante-tamandare-21/" element={<AsyncRoute routeKey="FlamengoAlmiranteTamandare21AuctionPage" />} />
          <Route path="/assessoria-leiloes-judiciais-imoveis-rio-de-janeiro/flamengo/apartamento/rua-almirante-tamandare-21" element={<AsyncRoute routeKey="FlamengoAlmiranteTamandare21AuctionPage" />} />

          <Route path="/assessoria-leiloes-judiciais-imoveis-rio-de-janeiro/botafogo/apartamento/praia-de-botafogo-356/" element={<AsyncRoute routeKey="PraiaBotafogo356AuctionPage" />} />
          <Route path="/assessoria-leiloes-judiciais-imoveis-rio-de-janeiro/botafogo/apartamento/praia-de-botafogo-356" element={<AsyncRoute routeKey="PraiaBotafogo356AuctionPage" />} />

          <Route path="/assessoria-leiloes-judiciais-imoveis-rio-de-janeiro/santa-teresa/apartamento/rua-costa-bastos-8/" element={<AsyncRoute routeKey="SantaTeresaCostaBastos8AuctionPage" />} />
          <Route path="/assessoria-leiloes-judiciais-imoveis-rio-de-janeiro/santa-teresa/apartamento/rua-costa-bastos-8" element={<AsyncRoute routeKey="SantaTeresaCostaBastos8AuctionPage" />} />

          <Route path="/assessoria-leiloes-judiciais-imoveis-rio-de-janeiro/santa-teresa/apartamento/rua-francisco-muratori-30-apto-301/" element={<AsyncRoute routeKey="SantaTeresaFranciscoMuratori30AuctionPage" />} />
          <Route path="/assessoria-leiloes-judiciais-imoveis-rio-de-janeiro/santa-teresa/apartamento/rua-francisco-muratori-30-apto-301" element={<AsyncRoute routeKey="SantaTeresaFranciscoMuratori30AuctionPage" />} />
          <Route path="/assessoria-leiloes-judiciais-imoveis-rio-de-janeiro/santa-teresa/apartamento/rua-francisco-muratori-30/" element={<AsyncRoute routeKey="SantaTeresaFranciscoMuratori30AuctionPage" />} />
          <Route path="/assessoria-leiloes-judiciais-imoveis-rio-de-janeiro/santa-teresa/apartamento/rua-francisco-muratori-30" element={<AsyncRoute routeKey="SantaTeresaFranciscoMuratori30AuctionPage" />} />
          <Route path="/assessoria-leiloes-judiciais-imoveis-rio-de-janeiro/santa-teresa/apartamento/francisco-muratori-30-apto-301/" element={<AsyncRoute routeKey="SantaTeresaFranciscoMuratori30AuctionPage" />} />
          <Route path="/assessoria-leiloes-judiciais-imoveis-rio-de-janeiro/santa-teresa/apartamento/francisco-muratori-30-apto-301" element={<AsyncRoute routeKey="SantaTeresaFranciscoMuratori30AuctionPage" />} />

          <Route path="/assessoria-leiloes-judiciais-imoveis-rio-de-janeiro/centro/apartamento/rua-riachuelo-220/" element={<AsyncRoute routeKey="CentroRiachuelo220AuctionPage" />} />
          <Route path="/assessoria-leiloes-judiciais-imoveis-rio-de-janeiro/centro/apartamento/rua-riachuelo-220" element={<AsyncRoute routeKey="CentroRiachuelo220AuctionPage" />} />

          <Route path="/assessoria-leiloes-judiciais-imoveis-rio-de-janeiro/centro/apartamento/avenida-gomes-freire-740-apto-202/" element={<AsyncRoute routeKey="CentroGomesFreire740AuctionPage" />} />
          <Route path="/assessoria-leiloes-judiciais-imoveis-rio-de-janeiro/centro/apartamento/avenida-gomes-freire-740-apto-202" element={<AsyncRoute routeKey="CentroGomesFreire740AuctionPage" />} />
          <Route path="/assessoria-leiloes-judiciais-imoveis-rio-de-janeiro/centro/apartamento/avenida-gomes-freire-740/" element={<AsyncRoute routeKey="CentroGomesFreire740AuctionPage" />} />
          <Route path="/assessoria-leiloes-judiciais-imoveis-rio-de-janeiro/centro/apartamento/avenida-gomes-freire-740" element={<AsyncRoute routeKey="CentroGomesFreire740AuctionPage" />} />
          <Route path="/assessoria-leiloes-judiciais-imoveis-rio-de-janeiro/centro/apartamento/av-gomes-freire-740-apto-202/" element={<AsyncRoute routeKey="CentroGomesFreire740AuctionPage" />} />
          <Route path="/assessoria-leiloes-judiciais-imoveis-rio-de-janeiro/centro/apartamento/av-gomes-freire-740-apto-202" element={<AsyncRoute routeKey="CentroGomesFreire740AuctionPage" />} />
          <Route path="/assessoria-leiloes-judiciais-imoveis-rio-de-janeiro/centro/apartamento/gomes-freire-740-apto-202/" element={<AsyncRoute routeKey="CentroGomesFreire740AuctionPage" />} />
          <Route path="/assessoria-leiloes-judiciais-imoveis-rio-de-janeiro/centro/apartamento/gomes-freire-740-apto-202" element={<AsyncRoute routeKey="CentroGomesFreire740AuctionPage" />} />

          <Route path="/assessoria-leiloes-judiciais-imoveis-rio-de-janeiro/copacabana/apartamento/rua-barata-ribeiro-54-apto-301/" element={<AsyncRoute routeKey="CopacabanaBarataRibeiro54AuctionPage" />} />
          <Route path="/assessoria-leiloes-judiciais-imoveis-rio-de-janeiro/copacabana/apartamento/rua-barata-ribeiro-54-apto-301" element={<AsyncRoute routeKey="CopacabanaBarataRibeiro54AuctionPage" />} />
          <Route path="/assessoria-leiloes-judiciais-imoveis-rio-de-janeiro/copacabana/apartamento/rua-barata-ribeiro-54/" element={<AsyncRoute routeKey="CopacabanaBarataRibeiro54AuctionPage" />} />
          <Route path="/assessoria-leiloes-judiciais-imoveis-rio-de-janeiro/copacabana/apartamento/rua-barata-ribeiro-54" element={<AsyncRoute routeKey="CopacabanaBarataRibeiro54AuctionPage" />} />
          <Route path="/assessoria-leiloes-judiciais-imoveis-rio-de-janeiro/copacabana/apartamento/barata-ribeiro-54-apto-301/" element={<AsyncRoute routeKey="CopacabanaBarataRibeiro54AuctionPage" />} />
          <Route path="/assessoria-leiloes-judiciais-imoveis-rio-de-janeiro/copacabana/apartamento/barata-ribeiro-54-apto-301" element={<AsyncRoute routeKey="CopacabanaBarataRibeiro54AuctionPage" />} />

          <Route path="/assessoria-leiloes-judiciais-imoveis-rio-de-janeiro/copacabana/apartamento/rua-barata-ribeiro-105-apto-801/" element={<AsyncRoute routeKey="CopacabanaBarataRibeiro105AuctionPage" />} />
          <Route path="/assessoria-leiloes-judiciais-imoveis-rio-de-janeiro/copacabana/apartamento/rua-barata-ribeiro-105-apto-801" element={<AsyncRoute routeKey="CopacabanaBarataRibeiro105AuctionPage" />} />
          <Route path="/assessoria-leiloes-judiciais-imoveis-rio-de-janeiro/copacabana/apartamento/rua-barata-ribeiro-105/" element={<AsyncRoute routeKey="CopacabanaBarataRibeiro105AuctionPage" />} />
          <Route path="/assessoria-leiloes-judiciais-imoveis-rio-de-janeiro/copacabana/apartamento/rua-barata-ribeiro-105" element={<AsyncRoute routeKey="CopacabanaBarataRibeiro105AuctionPage" />} />
          <Route path="/assessoria-leiloes-judiciais-imoveis-rio-de-janeiro/copacabana/apartamento/barata-ribeiro-105-apto-801/" element={<AsyncRoute routeKey="CopacabanaBarataRibeiro105AuctionPage" />} />
          <Route path="/assessoria-leiloes-judiciais-imoveis-rio-de-janeiro/copacabana/apartamento/barata-ribeiro-105-apto-801" element={<AsyncRoute routeKey="CopacabanaBarataRibeiro105AuctionPage" />} />

          <Route path="/assessoria-leiloes-judiciais-imoveis-rio-de-janeiro/copacabana/apartamento/avenida-atlantica-3806-apto-312/" element={<AsyncRoute routeKey="CopacabanaAtlantica3806AuctionPage" />} />
          <Route path="/assessoria-leiloes-judiciais-imoveis-rio-de-janeiro/copacabana/apartamento/avenida-atlantica-3806-apto-312" element={<AsyncRoute routeKey="CopacabanaAtlantica3806AuctionPage" />} />
          <Route path="/assessoria-leiloes-judiciais-imoveis-rio-de-janeiro/copacabana/apartamento/avenida-atlantica-3806/" element={<AsyncRoute routeKey="CopacabanaAtlantica3806AuctionPage" />} />
          <Route path="/assessoria-leiloes-judiciais-imoveis-rio-de-janeiro/copacabana/apartamento/avenida-atlantica-3806" element={<AsyncRoute routeKey="CopacabanaAtlantica3806AuctionPage" />} />

          <Route path="/assessoria-leiloes-judiciais-imoveis-rio-de-janeiro/copacabana/apartamento/rua-hilario-de-gouveia-132-apto-502/" element={<AsyncRoute routeKey="CopacabanaHilarioDeGouveia132AuctionPage" />} />
          <Route path="/assessoria-leiloes-judiciais-imoveis-rio-de-janeiro/copacabana/apartamento/rua-hilario-de-gouveia-132-apto-502" element={<AsyncRoute routeKey="CopacabanaHilarioDeGouveia132AuctionPage" />} />
          <Route path="/assessoria-leiloes-judiciais-imoveis-rio-de-janeiro/copacabana/apartamento/rua-hilario-de-gouveia-132/" element={<AsyncRoute routeKey="CopacabanaHilarioDeGouveia132AuctionPage" />} />
          <Route path="/assessoria-leiloes-judiciais-imoveis-rio-de-janeiro/copacabana/apartamento/rua-hilario-de-gouveia-132" element={<AsyncRoute routeKey="CopacabanaHilarioDeGouveia132AuctionPage" />} />

          <Route path="/assessoria-leiloes-judiciais-imoveis-rio-de-janeiro/copacabana/apartamento/avenida-nossa-senhora-de-copacabana-903-apto-301/" element={<AsyncRoute routeKey="CopacabanaNossaSenhora903AuctionPage" />} />
          <Route path="/assessoria-leiloes-judiciais-imoveis-rio-de-janeiro/copacabana/apartamento/avenida-nossa-senhora-de-copacabana-903-apto-301" element={<AsyncRoute routeKey="CopacabanaNossaSenhora903AuctionPage" />} />
          <Route path="/assessoria-leiloes-judiciais-imoveis-rio-de-janeiro/copacabana/apartamento/avenida-nossa-senhora-de-copacabana-903/" element={<AsyncRoute routeKey="CopacabanaNossaSenhora903AuctionPage" />} />
          <Route path="/assessoria-leiloes-judiciais-imoveis-rio-de-janeiro/copacabana/apartamento/avenida-nossa-senhora-de-copacabana-903" element={<AsyncRoute routeKey="CopacabanaNossaSenhora903AuctionPage" />} />

          <Route path="/assessoria-leiloes-judiciais-imoveis-rio-de-janeiro/copacabana/apartamento/rua-domingos-ferreira-10-apto-1002/" element={<AsyncRoute routeKey="CopacabanaDomingosFerreira10AuctionPage" />} />
          <Route path="/assessoria-leiloes-judiciais-imoveis-rio-de-janeiro/copacabana/apartamento/rua-domingos-ferreira-10-apto-1002" element={<AsyncRoute routeKey="CopacabanaDomingosFerreira10AuctionPage" />} />
          <Route path="/assessoria-leiloes-judiciais-imoveis-rio-de-janeiro/copacabana/apartamento/rua-domingos-ferreira-10/" element={<AsyncRoute routeKey="CopacabanaDomingosFerreira10AuctionPage" />} />
          <Route path="/assessoria-leiloes-judiciais-imoveis-rio-de-janeiro/copacabana/apartamento/rua-domingos-ferreira-10" element={<AsyncRoute routeKey="CopacabanaDomingosFerreira10AuctionPage" />} />

          <Route path="/assessoria-leiloes-judiciais-imoveis-rio-de-janeiro/copacabana/apartamento/rua-decio-vilares-265-apto-304/" element={<AsyncRoute routeKey="CopacabanaDecioVilares265AuctionPage" />} />
          <Route path="/assessoria-leiloes-judiciais-imoveis-rio-de-janeiro/copacabana/apartamento/rua-decio-vilares-265-apto-304" element={<AsyncRoute routeKey="CopacabanaDecioVilares265AuctionPage" />} />
          <Route path="/assessoria-leiloes-judiciais-imoveis-rio-de-janeiro/copacabana/apartamento/rua-decio-vilares-265/" element={<AsyncRoute routeKey="CopacabanaDecioVilares265AuctionPage" />} />
          <Route path="/assessoria-leiloes-judiciais-imoveis-rio-de-janeiro/copacabana/apartamento/rua-decio-vilares-265" element={<AsyncRoute routeKey="CopacabanaDecioVilares265AuctionPage" />} />

          <Route path="/assessoria-leiloes-judiciais-imoveis-rio-de-janeiro/tijuca/apartamento/rua-sao-francisco-xavier-90-apto-503/" element={<AsyncRoute routeKey="TijucaSaoFranciscoXavier90AuctionPage" />} />
          <Route path="/assessoria-leiloes-judiciais-imoveis-rio-de-janeiro/tijuca/apartamento/rua-sao-francisco-xavier-90-apto-503" element={<AsyncRoute routeKey="TijucaSaoFranciscoXavier90AuctionPage" />} />
          <Route path="/assessoria-leiloes-judiciais-imoveis-rio-de-janeiro/tijuca/apartamento/rua-sao-francisco-xavier-90/" element={<AsyncRoute routeKey="TijucaSaoFranciscoXavier90AuctionPage" />} />
          <Route path="/assessoria-leiloes-judiciais-imoveis-rio-de-janeiro/tijuca/apartamento/rua-sao-francisco-xavier-90" element={<AsyncRoute routeKey="TijucaSaoFranciscoXavier90AuctionPage" />} />

          <Route path="/assessoria-leiloes-judiciais-imoveis-rio-de-janeiro/tijuca/cobertura/rua-delgado-de-carvalho-75-cobertura-01/" element={<AsyncRoute routeKey="TijucaDelgadoCarvalho75AuctionPage" />} />
          <Route path="/assessoria-leiloes-judiciais-imoveis-rio-de-janeiro/tijuca/cobertura/rua-delgado-de-carvalho-75-cobertura-01" element={<AsyncRoute routeKey="TijucaDelgadoCarvalho75AuctionPage" />} />
          <Route path="/assessoria-leiloes-judiciais-imoveis-rio-de-janeiro/tijuca/cobertura/rua-delgado-de-carvalho-75/" element={<AsyncRoute routeKey="TijucaDelgadoCarvalho75AuctionPage" />} />
          <Route path="/assessoria-leiloes-judiciais-imoveis-rio-de-janeiro/tijuca/cobertura/rua-delgado-de-carvalho-75" element={<AsyncRoute routeKey="TijucaDelgadoCarvalho75AuctionPage" />} />

          <Route path="/assessoria-leiloes-judiciais-imoveis-rio-de-janeiro/copacabana/hotel/rua-tonelero-202/" element={<AsyncRoute routeKey="CopacabanaTonelero202AuctionPage" />} />
          <Route path="/assessoria-leiloes-judiciais-imoveis-rio-de-janeiro/copacabana/hotel/rua-tonelero-202" element={<AsyncRoute routeKey="CopacabanaTonelero202AuctionPage" />} />
          <Route path="/assessoria-leiloes-judiciais-imoveis-rio-de-janeiro/copacabana/predio-comercial/rua-tonelero-202/" element={<AsyncRoute routeKey="CopacabanaTonelero202AuctionPage" />} />
          <Route path="/assessoria-leiloes-judiciais-imoveis-rio-de-janeiro/copacabana/predio-comercial/rua-tonelero-202" element={<AsyncRoute routeKey="CopacabanaTonelero202AuctionPage" />} />

          <Route path="/assessoria-leiloes-judiciais-imoveis-rio-de-janeiro/copacabana/apartamento/rua-santa-clara-431-apto-704/" element={<AsyncRoute routeKey="CopacabanaSantaClara431AuctionPage" />} />
          <Route path="/assessoria-leiloes-judiciais-imoveis-rio-de-janeiro/copacabana/apartamento/rua-santa-clara-431-apto-704" element={<AsyncRoute routeKey="CopacabanaSantaClara431AuctionPage" />} />

          <Route path="/assessoria-leiloes-judiciais-imoveis-rio-de-janeiro/laranjeiras/apartamento/rua-das-laranjeiras-347/" element={<AsyncRoute routeKey="LaranjeirasAuctionPage" />} />
          <Route path="/assessoria-leiloes-judiciais-imoveis-rio-de-janeiro/laranjeiras/apartamento/rua-das-laranjeiras-347" element={<AsyncRoute routeKey="LaranjeirasAuctionPage" />} />
          <Route path="/assessoria-leiloes-judiciais-imoveis-rio-de-janeiro/laranjeiras/apartamento/rua-das-laranjeiras-347-407/" element={<AsyncRoute routeKey="LaranjeirasAuctionPage" />} />
          <Route path="/assessoria-leiloes-judiciais-imoveis-rio-de-janeiro/laranjeiras/apartamento/rua-das-laranjeiras-347-407" element={<AsyncRoute routeKey="LaranjeirasAuctionPage" />} />

          <Route path="/assessoria-leiloes-judiciais-imoveis-rio-de-janeiro/rio-comprido/apartamento/rua-haddock-lobo-117-apto-301/" element={<AsyncRoute routeKey="RioCompridoHaddockLobo117AuctionPage" />} />
          <Route path="/assessoria-leiloes-judiciais-imoveis-rio-de-janeiro/rio-comprido/apartamento/rua-haddock-lobo-117-apto-301" element={<AsyncRoute routeKey="RioCompridoHaddockLobo117AuctionPage" />} />
          <Route path="/assessoria-leiloes-judiciais-imoveis-rio-de-janeiro/rio-comprido/apartamento/rua-haddock-lobo-117/" element={<AsyncRoute routeKey="RioCompridoHaddockLobo117AuctionPage" />} />
          <Route path="/assessoria-leiloes-judiciais-imoveis-rio-de-janeiro/rio-comprido/apartamento/rua-haddock-lobo-117" element={<AsyncRoute routeKey="RioCompridoHaddockLobo117AuctionPage" />} />

          <Route path="/assessoria-leiloes-judiciais-imoveis-rio-de-janeiro/tijuca/apartamento/rua-uruguai-94-apto-104/" element={<AsyncRoute routeKey="TijucaUruguai94AuctionPage" />} />
          <Route path="/assessoria-leiloes-judiciais-imoveis-rio-de-janeiro/tijuca/apartamento/rua-uruguai-94-apto-104" element={<AsyncRoute routeKey="TijucaUruguai94AuctionPage" />} />
          <Route path="/assessoria-leiloes-judiciais-imoveis-rio-de-janeiro/tijuca/apartamento/rua-uruguai-94/" element={<AsyncRoute routeKey="TijucaUruguai94AuctionPage" />} />
          <Route path="/assessoria-leiloes-judiciais-imoveis-rio-de-janeiro/tijuca/apartamento/rua-uruguai-94" element={<AsyncRoute routeKey="TijucaUruguai94AuctionPage" />} />

          <Route path="/assessoria-leiloes-judiciais-imoveis-rio-de-janeiro/cosme-velho/cobertura/praca-sao-judas-tadeu-6-apto-601/" element={<AsyncRoute routeKey="CosmeVelhoSaoJudasTadeu6AuctionPage" />} />
          <Route path="/assessoria-leiloes-judiciais-imoveis-rio-de-janeiro/cosme-velho/cobertura/praca-sao-judas-tadeu-6-apto-601" element={<AsyncRoute routeKey="CosmeVelhoSaoJudasTadeu6AuctionPage" />} />
          <Route path="/assessoria-leiloes-judiciais-imoveis-rio-de-janeiro/cosme-velho/cobertura/praca-sao-judas-tadeu-6/" element={<AsyncRoute routeKey="CosmeVelhoSaoJudasTadeu6AuctionPage" />} />
          <Route path="/assessoria-leiloes-judiciais-imoveis-rio-de-janeiro/cosme-velho/cobertura/praca-sao-judas-tadeu-6" element={<AsyncRoute routeKey="CosmeVelhoSaoJudasTadeu6AuctionPage" />} />

          <Route path="/assessoria-leiloes-judiciais-imoveis-rio-de-janeiro/maracana/apartamento/rua-dona-zulmira-19-apto-101/" element={<AsyncRoute routeKey="MaracanaDonaZulmira19AuctionPage" />} />
          <Route path="/assessoria-leiloes-judiciais-imoveis-rio-de-janeiro/maracana/apartamento/rua-dona-zulmira-19-apto-101" element={<AsyncRoute routeKey="MaracanaDonaZulmira19AuctionPage" />} />
          <Route path="/assessoria-leiloes-judiciais-imoveis-rio-de-janeiro/maracana/apartamento/rua-dona-zulmira-19/" element={<AsyncRoute routeKey="MaracanaDonaZulmira19AuctionPage" />} />
          <Route path="/assessoria-leiloes-judiciais-imoveis-rio-de-janeiro/maracana/apartamento/rua-dona-zulmira-19" element={<AsyncRoute routeKey="MaracanaDonaZulmira19AuctionPage" />} />

          <Route path="/assessoria-leiloes-judiciais-imoveis-rio-de-janeiro/copacabana/cobertura/rua-silva-castro-44-apto-1001/" element={<AsyncRoute routeKey="CopacabanaSilvaCastro44AuctionPage" />} />
          <Route path="/assessoria-leiloes-judiciais-imoveis-rio-de-janeiro/copacabana/cobertura/rua-silva-castro-44-apto-1001" element={<AsyncRoute routeKey="CopacabanaSilvaCastro44AuctionPage" />} />
          <Route path="/assessoria-leiloes-judiciais-imoveis-rio-de-janeiro/copacabana/cobertura/rua-silva-castro-44/" element={<AsyncRoute routeKey="CopacabanaSilvaCastro44AuctionPage" />} />
          <Route path="/assessoria-leiloes-judiciais-imoveis-rio-de-janeiro/copacabana/apartamento/avenida-nossa-senhora-de-copacabana-314-apto-1101/" element={<AsyncRoute routeKey="CopacabanaNossaSenhoraCopacabana314AuctionPage" />} />
          <Route path="/assessoria-leiloes-judiciais-imoveis-rio-de-janeiro/copacabana/apartamento/avenida-nossa-senhora-de-copacabana-314-apto-1101" element={<AsyncRoute routeKey="CopacabanaNossaSenhoraCopacabana314AuctionPage" />} />
          <Route path="/assessoria-leiloes-judiciais-imoveis-rio-de-janeiro/copacabana/apartamento/avenida-nossa-senhora-de-copacabana-314/" element={<AsyncRoute routeKey="CopacabanaNossaSenhoraCopacabana314AuctionPage" />} />
          <Route path="/assessoria-leiloes-judiciais-imoveis-rio-de-janeiro/copacabana/apartamento/avenida-nossa-senhora-de-copacabana-314" element={<AsyncRoute routeKey="CopacabanaNossaSenhoraCopacabana314AuctionPage" />} />

          <Route path="/assessoria-leiloes-judiciais-imoveis-rio-de-janeiro/copacabana/apartamento/rua-marechal-mascarenhas-de-moraes-124-apto-102/" element={<AsyncRoute routeKey="CopacabanaMascarenhasMorais124AuctionPage" />} />
          <Route path="/assessoria-leiloes-judiciais-imoveis-rio-de-janeiro/copacabana/apartamento/rua-marechal-mascarenhas-de-moraes-124-apto-102" element={<AsyncRoute routeKey="CopacabanaMascarenhasMorais124AuctionPage" />} />
          <Route path="/assessoria-leiloes-judiciais-imoveis-rio-de-janeiro/copacabana/apartamento/rua-marechal-mascarenhas-de-moraes-124/" element={<AsyncRoute routeKey="CopacabanaMascarenhasMorais124AuctionPage" />} />
          <Route path="/assessoria-leiloes-judiciais-imoveis-rio-de-janeiro/copacabana/apartamento/rua-marechal-mascarenhas-de-moraes-124" element={<AsyncRoute routeKey="CopacabanaMascarenhasMorais124AuctionPage" />} />
          <Route path="/assessoria-leiloes-judiciais-imoveis-rio-de-janeiro/copacabana/apartamento/rua-marechal-mascarenhas-de-morais-124-apto-102/" element={<AsyncRoute routeKey="CopacabanaMascarenhasMorais124AuctionPage" />} />
          <Route path="/assessoria-leiloes-judiciais-imoveis-rio-de-janeiro/copacabana/apartamento/rua-marechal-mascarenhas-de-morais-124-apto-102" element={<AsyncRoute routeKey="CopacabanaMascarenhasMorais124AuctionPage" />} />

          <Route path="/assessoria-leiloes-judiciais-imoveis-rio-de-janeiro/copacabana/apartamento/rua-marechal-mascarenhas-de-morais-190-apto-703/" element={<AsyncRoute routeKey="CopacabanaMascarenhasMorais190AuctionPage" />} />
          <Route path="/assessoria-leiloes-judiciais-imoveis-rio-de-janeiro/copacabana/apartamento/rua-marechal-mascarenhas-de-morais-190-apto-703" element={<AsyncRoute routeKey="CopacabanaMascarenhasMorais190AuctionPage" />} />
          <Route path="/assessoria-leiloes-judiciais-imoveis-rio-de-janeiro/copacabana/apartamento/rua-marechal-mascarenhas-de-morais-190/" element={<AsyncRoute routeKey="CopacabanaMascarenhasMorais190AuctionPage" />} />
          <Route path="/assessoria-leiloes-judiciais-imoveis-rio-de-janeiro/copacabana/apartamento/rua-marechal-mascarenhas-de-morais-190" element={<AsyncRoute routeKey="CopacabanaMascarenhasMorais190AuctionPage" />} />

          <Route path="/assessoria-leiloes-judiciais-imoveis-rio-de-janeiro/santa-teresa/pousada-casarao/rua-joaquim-murtinho-587/" element={<AsyncRoute routeKey="SantaTeresaJoaquimMurtinho587AuctionPage" />} />
          <Route path="/assessoria-leiloes-judiciais-imoveis-rio-de-janeiro/santa-teresa/pousada-casarao/rua-joaquim-murtinho-587" element={<AsyncRoute routeKey="SantaTeresaJoaquimMurtinho587AuctionPage" />} />
          <Route path="/assessoria-leiloes-judiciais-imoveis-rio-de-janeiro/santa-teresa/casarao/rua-joaquim-murtinho-587/" element={<AsyncRoute routeKey="SantaTeresaJoaquimMurtinho587AuctionPage" />} />
          <Route path="/assessoria-leiloes-judiciais-imoveis-rio-de-janeiro/santa-teresa/casarao/rua-joaquim-murtinho-587" element={<AsyncRoute routeKey="SantaTeresaJoaquimMurtinho587AuctionPage" />} />

          <Route path="/assessoria-leiloes-judiciais-imoveis-rio-de-janeiro/santa-teresa/casa/rua-julio-otoni-254/" element={<AsyncRoute routeKey="SantaTeresaJulioOtoni254AuctionPage" />} />
          <Route path="/assessoria-leiloes-judiciais-imoveis-rio-de-janeiro/santa-teresa/casa/rua-julio-otoni-254" element={<AsyncRoute routeKey="SantaTeresaJulioOtoni254AuctionPage" />} />
          <Route path="/assessoria-leiloes-judiciais-imoveis-rio-de-janeiro/santa-teresa/imovel-residencial/rua-julio-otoni-254/" element={<AsyncRoute routeKey="SantaTeresaJulioOtoni254AuctionPage" />} />
          <Route path="/assessoria-leiloes-judiciais-imoveis-rio-de-janeiro/santa-teresa/imovel-residencial/rua-julio-otoni-254" element={<AsyncRoute routeKey="SantaTeresaJulioOtoni254AuctionPage" />} />

          <Route path="/assessoria-leiloes-judiciais-imoveis-rio-de-janeiro/flamengo/apartamento/rua-honorio-de-barros-23-apto-601/" element={<AsyncRoute routeKey="FlamengoHonorioDeBarros23AuctionPage" />} />
          <Route path="/assessoria-leiloes-judiciais-imoveis-rio-de-janeiro/flamengo/apartamento/rua-honorio-de-barros-23-apto-601" element={<AsyncRoute routeKey="FlamengoHonorioDeBarros23AuctionPage" />} />
          <Route path="/assessoria-leiloes-judiciais-imoveis-rio-de-janeiro/flamengo/apartamento/rua-honorio-de-barros-23/" element={<AsyncRoute routeKey="FlamengoHonorioDeBarros23AuctionPage" />} />
          <Route path="/assessoria-leiloes-judiciais-imoveis-rio-de-janeiro/flamengo/apartamento/rua-honorio-de-barros-23" element={<AsyncRoute routeKey="FlamengoHonorioDeBarros23AuctionPage" />} />

          <Route path="/assessoria-leiloes-judiciais-imoveis-rio-de-janeiro/flamengo/apartamento/praia-do-flamengo-284-apto-301/" element={<AsyncRoute routeKey="FlamengoPraiaDoFlamengo284AuctionPage" />} />
          <Route path="/assessoria-leiloes-judiciais-imoveis-rio-de-janeiro/flamengo/apartamento/praia-do-flamengo-284-apto-301" element={<AsyncRoute routeKey="FlamengoPraiaDoFlamengo284AuctionPage" />} />
          <Route path="/assessoria-leiloes-judiciais-imoveis-rio-de-janeiro/flamengo/apartamento/praia-do-flamengo-284/" element={<AsyncRoute routeKey="FlamengoPraiaDoFlamengo284AuctionPage" />} />
          <Route path="/assessoria-leiloes-judiciais-imoveis-rio-de-janeiro/flamengo/apartamento/praia-do-flamengo-284" element={<AsyncRoute routeKey="FlamengoPraiaDoFlamengo284AuctionPage" />} />

          <Route path="/assessoria-leiloes-judiciais-imoveis-rio-de-janeiro/flamengo/apartamento/praia-do-flamengo-12-apto-306/" element={<AsyncRoute routeKey="FlamengoPraiaDoFlamengo12AuctionPage" />} />
          <Route path="/assessoria-leiloes-judiciais-imoveis-rio-de-janeiro/flamengo/apartamento/praia-do-flamengo-12-apto-306" element={<AsyncRoute routeKey="FlamengoPraiaDoFlamengo12AuctionPage" />} />
          <Route path="/assessoria-leiloes-judiciais-imoveis-rio-de-janeiro/flamengo/apartamento/praia-do-flamengo-12/" element={<AsyncRoute routeKey="FlamengoPraiaDoFlamengo12AuctionPage" />} />
          <Route path="/assessoria-leiloes-judiciais-imoveis-rio-de-janeiro/flamengo/apartamento/praia-do-flamengo-12" element={<AsyncRoute routeKey="FlamengoPraiaDoFlamengo12AuctionPage" />} />

          <Route path="/assessoria-leiloes-judiciais-imoveis-rio-de-janeiro/flamengo/apartamento/rua-marques-de-abrantes-16-apto-203/" element={<AsyncRoute routeKey="FlamengoMarquesDeAbrantes16AuctionPage" />} />
          <Route path="/assessoria-leiloes-judiciais-imoveis-rio-de-janeiro/flamengo/apartamento/rua-marques-de-abrantes-16-apto-203" element={<AsyncRoute routeKey="FlamengoMarquesDeAbrantes16AuctionPage" />} />
          <Route path="/assessoria-leiloes-judiciais-imoveis-rio-de-janeiro/flamengo/apartamento/rua-marques-de-abrantes-16/" element={<AsyncRoute routeKey="FlamengoMarquesDeAbrantes16AuctionPage" />} />
          <Route path="/assessoria-leiloes-judiciais-imoveis-rio-de-janeiro/flamengo/apartamento/rua-marques-de-abrantes-16" element={<AsyncRoute routeKey="FlamengoMarquesDeAbrantes16AuctionPage" />} />

          <Route path="/assessoria-leiloes-judiciais-imoveis-rio-de-janeiro/ipanema/loja/rua-visconde-de-piraja-82-loja-103/" element={<AsyncRoute routeKey="IpanemaViscondePiraja82Loja103AuctionPage" />} />
          <Route path="/assessoria-leiloes-judiciais-imoveis-rio-de-janeiro/ipanema/loja/rua-visconde-de-piraja-82-loja-103" element={<AsyncRoute routeKey="IpanemaViscondePiraja82Loja103AuctionPage" />} />
          <Route path="/assessoria-leiloes-judiciais-imoveis-rio-de-janeiro/ipanema/loja/rua-visconde-de-piraja-82/" element={<AsyncRoute routeKey="IpanemaViscondePiraja82Loja103AuctionPage" />} />
          <Route path="/assessoria-leiloes-judiciais-imoveis-rio-de-janeiro/ipanema/loja/rua-visconde-de-piraja-82" element={<AsyncRoute routeKey="IpanemaViscondePiraja82Loja103AuctionPage" />} />
          <Route path="/assessoria-leiloes-judiciais-imoveis-rio-de-janeiro/ipanema/apartamento/rua-visconde-de-piraja-82-loja-103/" element={<AsyncRoute routeKey="IpanemaViscondePiraja82Loja103AuctionPage" />} />
          <Route path="/assessoria-leiloes-judiciais-imoveis-rio-de-janeiro/ipanema/apartamento/rua-visconde-de-piraja-82-loja-103" element={<AsyncRoute routeKey="IpanemaViscondePiraja82Loja103AuctionPage" />} />
          <Route path="/assessoria-leiloes-judiciais-imoveis-rio-de-janeiro/ipanema/apartamento/rua-visconde-de-piraja-82/" element={<AsyncRoute routeKey="IpanemaViscondePiraja82Loja103AuctionPage" />} />
          <Route path="/assessoria-leiloes-judiciais-imoveis-rio-de-janeiro/ipanema/apartamento/rua-visconde-de-piraja-82" element={<AsyncRoute routeKey="IpanemaViscondePiraja82Loja103AuctionPage" />} />
          <Route path="/assessoria-leiloes-judiciais-imoveis-rio-de-janeiro/ipanema/imovel/rua-visconde-de-piraja-82-loja-103/" element={<AsyncRoute routeKey="IpanemaViscondePiraja82Loja103AuctionPage" />} />
          <Route path="/assessoria-leiloes-judiciais-imoveis-rio-de-janeiro/ipanema/imovel/rua-visconde-de-piraja-82-loja-103" element={<AsyncRoute routeKey="IpanemaViscondePiraja82Loja103AuctionPage" />} />

          <Route path="/assessoria-leiloes-judiciais-imoveis-rio-de-janeiro/ipanema/apartamento/rua-visconde-de-piraja-188-apto-602/" element={<AsyncRoute routeKey="IpanemaViscondePiraja188Apto602AuctionPage" />} />
          <Route path="/assessoria-leiloes-judiciais-imoveis-rio-de-janeiro/ipanema/apartamento/rua-visconde-de-piraja-188-apto-602" element={<AsyncRoute routeKey="IpanemaViscondePiraja188Apto602AuctionPage" />} />
          <Route path="/assessoria-leiloes-judiciais-imoveis-rio-de-janeiro/ipanema/apartamento/rua-visconde-de-piraja-188/" element={<AsyncRoute routeKey="IpanemaViscondePiraja188Apto602AuctionPage" />} />
          <Route path="/assessoria-leiloes-judiciais-imoveis-rio-de-janeiro/ipanema/apartamento/rua-visconde-de-piraja-188" element={<AsyncRoute routeKey="IpanemaViscondePiraja188Apto602AuctionPage" />} />

          <Route path="/assessoria-leiloes-judiciais-imoveis-rio-de-janeiro/botafogo/apartamento/rua-lauro-muller-36-apto-109/" element={<AsyncRoute routeKey="BotafogoLauroMuller36Apto109AuctionPage" />} />
          <Route path="/assessoria-leiloes-judiciais-imoveis-rio-de-janeiro/botafogo/apartamento/rua-lauro-muller-36-apto-109" element={<AsyncRoute routeKey="BotafogoLauroMuller36Apto109AuctionPage" />} />

          <Route path="/assessoria-leiloes-judiciais-imoveis-rio-de-janeiro/botafogo/apartamento/rua-alvaro-ramos-405-bloco-1-apto-1804/" element={<AsyncRoute routeKey="BotafogoAlvaroRamos405AuctionPage" />} />
          <Route path="/assessoria-leiloes-judiciais-imoveis-rio-de-janeiro/botafogo/apartamento/rua-alvaro-ramos-405-bloco-1-apto-1804" element={<AsyncRoute routeKey="BotafogoAlvaroRamos405AuctionPage" />} />
          <Route path="/assessoria-leiloes-judiciais-imoveis-rio-de-janeiro/botafogo/apartamento/rua-alvaro-ramos-405/" element={<AsyncRoute routeKey="BotafogoAlvaroRamos405AuctionPage" />} />
          <Route path="/assessoria-leiloes-judiciais-imoveis-rio-de-janeiro/botafogo/apartamento/rua-alvaro-ramos-405" element={<AsyncRoute routeKey="BotafogoAlvaroRamos405AuctionPage" />} />

          <Route path="/assessoria-leiloes-judiciais-imoveis-rio-de-janeiro/barra-da-tijuca/apartamento/avenida-jornalista-ricardo-marinho-300-apto-312/" element={<AsyncRoute routeKey="BarraRicardoMarinho300AuctionPage" />} />
          <Route path="/assessoria-leiloes-judiciais-imoveis-rio-de-janeiro/barra-da-tijuca/apartamento/avenida-jornalista-ricardo-marinho-300-apto-312" element={<AsyncRoute routeKey="BarraRicardoMarinho300AuctionPage" />} />
          <Route path="/assessoria-leiloes-judiciais-imoveis-rio-de-janeiro/barra-da-tijuca/apartamento/avenida-jornalista-ricardo-marinho-300/" element={<AsyncRoute routeKey="BarraRicardoMarinho300AuctionPage" />} />
          <Route path="/assessoria-leiloes-judiciais-imoveis-rio-de-janeiro/barra-da-tijuca/apartamento/avenida-jornalista-ricardo-marinho-300" element={<AsyncRoute routeKey="BarraRicardoMarinho300AuctionPage" />} />

          <Route path="/assessoria-leiloes-judiciais-imoveis-rio-de-janeiro/botafogo/apartamento/rua-lauro-muller-26-apto-1001/" element={<AsyncRoute routeKey="BotafogoLauroMuller26AuctionPage" />} />
          <Route path="/assessoria-leiloes-judiciais-imoveis-rio-de-janeiro/botafogo/apartamento/rua-lauro-muller-26-apto-1001" element={<AsyncRoute routeKey="BotafogoLauroMuller26AuctionPage" />} />
          <Route path="/assessoria-leiloes-judiciais-imoveis-rio-de-janeiro/botafogo/apartamento/rua-lauro-muller-26/" element={<AsyncRoute routeKey="BotafogoLauroMuller26AuctionPage" />} />
          <Route path="/assessoria-leiloes-judiciais-imoveis-rio-de-janeiro/botafogo/apartamento/rua-lauro-muller-26" element={<AsyncRoute routeKey="BotafogoLauroMuller26AuctionPage" />} />

          <Route path="/assessoria-leiloes-judiciais-imoveis-rio-de-janeiro/rio-comprido/apartamento/avenida-presidente-vargas-3555-bloco-e-apto-403/" element={<AsyncRoute routeKey="RioCompridoPresidenteVargas3555AuctionPage" />} />
          <Route path="/assessoria-leiloes-judiciais-imoveis-rio-de-janeiro/rio-comprido/apartamento/avenida-presidente-vargas-3555-bloco-e-apto-403" element={<AsyncRoute routeKey="RioCompridoPresidenteVargas3555AuctionPage" />} />
          <Route path="/assessoria-leiloes-judiciais-imoveis-rio-de-janeiro/rio-comprido/apartamento/avenida-presidente-vargas-3555/" element={<AsyncRoute routeKey="RioCompridoPresidenteVargas3555AuctionPage" />} />
          <Route path="/assessoria-leiloes-judiciais-imoveis-rio-de-janeiro/rio-comprido/apartamento/avenida-presidente-vargas-3555" element={<AsyncRoute routeKey="RioCompridoPresidenteVargas3555AuctionPage" />} />

          <Route path="/assessoria-leiloes-judiciais-imoveis-rio-de-janeiro/maracana/apartamento/avenida-maracana-480-apto-902/" element={<AsyncRoute routeKey="MaracanaAvenidaMaracana480AuctionPage" />} />
          <Route path="/assessoria-leiloes-judiciais-imoveis-rio-de-janeiro/maracana/apartamento/avenida-maracana-480-apto-902" element={<AsyncRoute routeKey="MaracanaAvenidaMaracana480AuctionPage" />} />
          <Route path="/assessoria-leiloes-judiciais-imoveis-rio-de-janeiro/maracana/apartamento/avenida-maracana-480/" element={<AsyncRoute routeKey="MaracanaAvenidaMaracana480AuctionPage" />} />
          <Route path="/assessoria-leiloes-judiciais-imoveis-rio-de-janeiro/maracana/apartamento/avenida-maracana-480" element={<AsyncRoute routeKey="MaracanaAvenidaMaracana480AuctionPage" />} />

          <Route path="/assessoria-leiloes-judiciais-imoveis-rio-de-janeiro/urca/apartamento/avenida-portugal-584-apto-501/" element={<AsyncRoute routeKey="UrcaPortugal584AuctionPage" />} />
          <Route path="/assessoria-leiloes-judiciais-imoveis-rio-de-janeiro/urca/apartamento/avenida-portugal-584-apto-501" element={<AsyncRoute routeKey="UrcaPortugal584AuctionPage" />} />
          <Route path="/assessoria-leiloes-judiciais-imoveis-rio-de-janeiro/urca/apartamento/avenida-portugal-584/" element={<AsyncRoute routeKey="UrcaPortugal584AuctionPage" />} />
          <Route path="/assessoria-leiloes-judiciais-imoveis-rio-de-janeiro/urca/apartamento/avenida-portugal-584" element={<AsyncRoute routeKey="UrcaPortugal584AuctionPage" />} />

          <Route path="/assessoria-leiloes-judiciais-imoveis-rio-de-janeiro/centro/apartamento/rua-leandro-martins-22-apto-620/" element={<AsyncRoute routeKey="CentroLeandroMartins22AuctionPage" />} />
          <Route path="/assessoria-leiloes-judiciais-imoveis-rio-de-janeiro/centro/apartamento/rua-leandro-martins-22-apto-620" element={<AsyncRoute routeKey="CentroLeandroMartins22AuctionPage" />} />
          <Route path="/assessoria-leiloes-judiciais-imoveis-rio-de-janeiro/centro/apartamento/rua-leandro-martins-22/" element={<AsyncRoute routeKey="CentroLeandroMartins22AuctionPage" />} />
          <Route path="/assessoria-leiloes-judiciais-imoveis-rio-de-janeiro/centro/apartamento/rua-leandro-martins-22" element={<AsyncRoute routeKey="CentroLeandroMartins22AuctionPage" />} />

          <Route path="/assessoria-leiloes-judiciais-imoveis-rio-de-janeiro/botafogo/apartamento/rua-da-passagem-159-apto-803/" element={<AsyncRoute routeKey="BotafogoPassagem159AuctionPage" />} />
          <Route path="/assessoria-leiloes-judiciais-imoveis-rio-de-janeiro/botafogo/apartamento/rua-da-passagem-159-apto-803" element={<AsyncRoute routeKey="BotafogoPassagem159AuctionPage" />} />
          <Route path="/assessoria-leiloes-judiciais-imoveis-rio-de-janeiro/botafogo/apartamento/rua-da-passagem-159/" element={<AsyncRoute routeKey="BotafogoPassagem159AuctionPage" />} />
          <Route path="/assessoria-leiloes-judiciais-imoveis-rio-de-janeiro/botafogo/apartamento/rua-da-passagem-159" element={<AsyncRoute routeKey="BotafogoPassagem159AuctionPage" />} />

          <Route path="/assessoria-leiloes-judiciais-imoveis-rio-de-janeiro/maracana/apartamento/rua-morais-e-silva-51-apto-1401/" element={<AsyncRoute routeKey="MaracanaMoraisSilva51AuctionPage" />} />
          <Route path="/assessoria-leiloes-judiciais-imoveis-rio-de-janeiro/maracana/apartamento/rua-morais-e-silva-51-apto-1401" element={<AsyncRoute routeKey="MaracanaMoraisSilva51AuctionPage" />} />
          <Route path="/assessoria-leiloes-judiciais-imoveis-rio-de-janeiro/maracana/apartamento/rua-morais-e-silva-51/" element={<AsyncRoute routeKey="MaracanaMoraisSilva51AuctionPage" />} />
          <Route path="/assessoria-leiloes-judiciais-imoveis-rio-de-janeiro/maracana/apartamento/rua-morais-e-silva-51" element={<AsyncRoute routeKey="MaracanaMoraisSilva51AuctionPage" />} />

          <Route path="/assessoria-leiloes-judiciais-imoveis-rio-de-janeiro/botafogo/apartamento/rua-guilhermina-guinle-18-apto-401/" element={<AsyncRoute routeKey="BotafogoGuilherminaGuinle18AuctionPage" />} />
          <Route path="/assessoria-leiloes-judiciais-imoveis-rio-de-janeiro/botafogo/apartamento/rua-guilhermina-guinle-18-apto-401" element={<AsyncRoute routeKey="BotafogoGuilherminaGuinle18AuctionPage" />} />
          <Route path="/assessoria-leiloes-judiciais-imoveis-rio-de-janeiro/botafogo/apartamento/rua-guilhermina-guinle-18/" element={<AsyncRoute routeKey="BotafogoGuilherminaGuinle18AuctionPage" />} />
          <Route path="/assessoria-leiloes-judiciais-imoveis-rio-de-janeiro/botafogo/apartamento/rua-guilhermina-guinle-18" element={<AsyncRoute routeKey="BotafogoGuilherminaGuinle18AuctionPage" />} />

          <Route path="/assessoria-leiloes-judiciais-imoveis-rio-de-janeiro/barra-da-tijuca/apartamento/avenida-lucio-costa-6500-apto-203/" element={<AsyncRoute routeKey="BarraDaTijucaLucioCosta6500AuctionPage" />} />
          <Route path="/assessoria-leiloes-judiciais-imoveis-rio-de-janeiro/barra-da-tijuca/apartamento/avenida-lucio-costa-6500-apto-203" element={<AsyncRoute routeKey="BarraDaTijucaLucioCosta6500AuctionPage" />} />
          <Route path="/assessoria-leiloes-judiciais-imoveis-rio-de-janeiro/barra-da-tijuca/apartamento/avenida-lucio-costa-6500/" element={<AsyncRoute routeKey="BarraDaTijucaLucioCosta6500AuctionPage" />} />
          <Route path="/assessoria-leiloes-judiciais-imoveis-rio-de-janeiro/barra-da-tijuca/apartamento/avenida-lucio-costa-6500" element={<AsyncRoute routeKey="BarraDaTijucaLucioCosta6500AuctionPage" />} />

          <Route path="/assessoria-leiloes-judiciais-imoveis-rio-de-janeiro/ipanema/apartamento/rua-barao-da-torre-292-apto-404/" element={<AsyncRoute routeKey="IpanemaBaraoDaTorreAuctionPage" />} />
          <Route path="/assessoria-leiloes-judiciais-imoveis-rio-de-janeiro/ipanema/apartamento/rua-barao-da-torre-292-apto-404" element={<AsyncRoute routeKey="IpanemaBaraoDaTorreAuctionPage" />} />
          <Route path="/assessoria-leiloes-judiciais-imoveis-rio-de-janeiro/ipanema/apartamento/rua-barao-da-torre-292/" element={<AsyncRoute routeKey="IpanemaBaraoDaTorreAuctionPage" />} />
          <Route path="/assessoria-leiloes-judiciais-imoveis-rio-de-janeiro/ipanema/apartamento/rua-barao-da-torre-292" element={<AsyncRoute routeKey="IpanemaBaraoDaTorreAuctionPage" />} />

          <Route path="/assessoria-leiloes-judiciais-imoveis-rio-de-janeiro/urca/apartamento/rua-candido-gaffree-166-apto-202/" element={<AsyncRoute routeKey="UrcaCandidoGaffree166AuctionPage" />} />
          <Route path="/assessoria-leiloes-judiciais-imoveis-rio-de-janeiro/urca/apartamento/rua-candido-gaffree-166-apto-202" element={<AsyncRoute routeKey="UrcaCandidoGaffree166AuctionPage" />} />
          <Route path="/assessoria-leiloes-judiciais-imoveis-rio-de-janeiro/urca/apartamento/rua-candido-gaffree-166/" element={<AsyncRoute routeKey="UrcaCandidoGaffree166AuctionPage" />} />
          <Route path="/assessoria-leiloes-judiciais-imoveis-rio-de-janeiro/urca/apartamento/rua-candido-gaffree-166" element={<AsyncRoute routeKey="UrcaCandidoGaffree166AuctionPage" />} />

          <Route path="/assessoria-leiloes-judiciais-imoveis-rio-de-janeiro/urca/apartamento/rua-ramon-franco-120-apto-402/" element={<AsyncRoute routeKey="UrcaRamonFranco120AuctionPage" />} />
          <Route path="/assessoria-leiloes-judiciais-imoveis-rio-de-janeiro/urca/apartamento/rua-ramon-franco-120-apto-402" element={<AsyncRoute routeKey="UrcaRamonFranco120AuctionPage" />} />
          <Route path="/assessoria-leiloes-judiciais-imoveis-rio-de-janeiro/urca/apartamento/rua-ramon-franco-120/" element={<AsyncRoute routeKey="UrcaRamonFranco120AuctionPage" />} />
          <Route path="/assessoria-leiloes-judiciais-imoveis-rio-de-janeiro/urca/apartamento/rua-ramon-franco-120" element={<AsyncRoute routeKey="UrcaRamonFranco120AuctionPage" />} />
          <Route path="/assessoria-leiloes-judiciais-imoveis-rio-de-janeiro/urca/apartamento/ramon-franco-120-apto-402/" element={<AsyncRoute routeKey="UrcaRamonFranco120AuctionPage" />} />
          <Route path="/assessoria-leiloes-judiciais-imoveis-rio-de-janeiro/urca/apartamento/ramon-franco-120-apto-402" element={<AsyncRoute routeKey="UrcaRamonFranco120AuctionPage" />} />

          <Route path="/assessoria-leiloes-judiciais-imoveis-rio-de-janeiro/lagoa/cobertura/rua-fonte-da-saudade-270-apto-402/" element={<AsyncRoute routeKey="LagoaFonteDaSaudade270AuctionPage" />} />
          <Route path="/assessoria-leiloes-judiciais-imoveis-rio-de-janeiro/lagoa/cobertura/rua-fonte-da-saudade-270-apto-402" element={<AsyncRoute routeKey="LagoaFonteDaSaudade270AuctionPage" />} />
          <Route path="/assessoria-leiloes-judiciais-imoveis-rio-de-janeiro/lagoa/cobertura/rua-fonte-da-saudade-270/" element={<AsyncRoute routeKey="LagoaFonteDaSaudade270AuctionPage" />} />
          <Route path="/assessoria-leiloes-judiciais-imoveis-rio-de-janeiro/lagoa/cobertura/rua-fonte-da-saudade-270" element={<AsyncRoute routeKey="LagoaFonteDaSaudade270AuctionPage" />} />
          <Route path="/assessoria-leiloes-judiciais-imoveis-rio-de-janeiro/lagoa/apartamento/rua-fonte-da-saudade-270-apto-402/" element={<AsyncRoute routeKey="LagoaFonteDaSaudade270AuctionPage" />} />
          <Route path="/assessoria-leiloes-judiciais-imoveis-rio-de-janeiro/lagoa/apartamento/rua-fonte-da-saudade-270-apto-402" element={<AsyncRoute routeKey="LagoaFonteDaSaudade270AuctionPage" />} />

          <Route path="/assessoria-leiloes-judiciais-imoveis-rio-de-janeiro/lagoa/apartamento/avenida-henrique-dodsworth-133-apto-206/" element={<AsyncRoute routeKey="LagoaHenriqueDodsworth133AuctionPage" />} />
          <Route path="/assessoria-leiloes-judiciais-imoveis-rio-de-janeiro/lagoa/apartamento/avenida-henrique-dodsworth-133-apto-206" element={<AsyncRoute routeKey="LagoaHenriqueDodsworth133AuctionPage" />} />
          <Route path="/assessoria-leiloes-judiciais-imoveis-rio-de-janeiro/lagoa/apartamento/avenida-henrique-dodsworth-133/" element={<AsyncRoute routeKey="LagoaHenriqueDodsworth133AuctionPage" />} />
          <Route path="/assessoria-leiloes-judiciais-imoveis-rio-de-janeiro/lagoa/apartamento/avenida-henrique-dodsworth-133" element={<AsyncRoute routeKey="LagoaHenriqueDodsworth133AuctionPage" />} />

          <Route path="/assessoria-leiloes-judiciais-imoveis-rio-de-janeiro/sao-conrado/apartamento/avenida-prefeito-mendes-de-morais-1400-bloco-2-apto-503/" element={<AsyncRoute routeKey="SaoConradoMendesMorais1400AuctionPage" />} />
          <Route path="/assessoria-leiloes-judiciais-imoveis-rio-de-janeiro/sao-conrado/apartamento/avenida-prefeito-mendes-de-morais-1400-bloco-2-apto-503" element={<AsyncRoute routeKey="SaoConradoMendesMorais1400AuctionPage" />} />
          <Route path="/assessoria-leiloes-judiciais-imoveis-rio-de-janeiro/sao-conrado/apartamento/avenida-prefeito-mendes-de-morais-1400/" element={<AsyncRoute routeKey="SaoConradoMendesMorais1400AuctionPage" />} />
          <Route path="/assessoria-leiloes-judiciais-imoveis-rio-de-janeiro/sao-conrado/apartamento/avenida-prefeito-mendes-de-morais-1400" element={<AsyncRoute routeKey="SaoConradoMendesMorais1400AuctionPage" />} />

          <Route path="/assessoria-leiloes-judiciais-imoveis-rio-de-janeiro/humaita/apartamento/rua-davi-campista-296-apto-603/" element={<AsyncRoute routeKey="HumaitaDaviCampista296AuctionPage" />} />
          <Route path="/assessoria-leiloes-judiciais-imoveis-rio-de-janeiro/humaita/apartamento/rua-davi-campista-296-apto-603" element={<AsyncRoute routeKey="HumaitaDaviCampista296AuctionPage" />} />
          <Route path="/assessoria-leiloes-judiciais-imoveis-rio-de-janeiro/humaita/apartamento/rua-davi-campista-296/" element={<AsyncRoute routeKey="HumaitaDaviCampista296AuctionPage" />} />
          <Route path="/assessoria-leiloes-judiciais-imoveis-rio-de-janeiro/humaita/apartamento/rua-davi-campista-296" element={<AsyncRoute routeKey="HumaitaDaviCampista296AuctionPage" />} />

          <Route path="/assessoria-leiloes-judiciais-imoveis-rio-de-janeiro/humaita/cobertura/rua-engenheiro-marques-porto-77-cobertura-01/" element={<AsyncRoute routeKey="HumaitaMarquesPorto77AuctionPage" />} />
          <Route path="/assessoria-leiloes-judiciais-imoveis-rio-de-janeiro/humaita/cobertura/rua-engenheiro-marques-porto-77-cobertura-01" element={<AsyncRoute routeKey="HumaitaMarquesPorto77AuctionPage" />} />
          <Route path="/assessoria-leiloes-judiciais-imoveis-rio-de-janeiro/humaita/cobertura/rua-engenheiro-marques-porto-77/" element={<AsyncRoute routeKey="HumaitaMarquesPorto77AuctionPage" />} />
          <Route path="/assessoria-leiloes-judiciais-imoveis-rio-de-janeiro/humaita/cobertura/rua-engenheiro-marques-porto-77" element={<AsyncRoute routeKey="HumaitaMarquesPorto77AuctionPage" />} />

          <Route path="/assessoria-leiloes-judiciais-imoveis-rio-de-janeiro/jardim-guanabara/apartamento/rua-breno-guimaraes-106-apto-105/" element={<AsyncRoute routeKey="JardimGuanabaraBrenoGuimaraes106AuctionPage" />} />
          <Route path="/assessoria-leiloes-judiciais-imoveis-rio-de-janeiro/jardim-guanabara/apartamento/rua-breno-guimaraes-106-apto-105" element={<AsyncRoute routeKey="JardimGuanabaraBrenoGuimaraes106AuctionPage" />} />
          <Route path="/assessoria-leiloes-judiciais-imoveis-rio-de-janeiro/jardim-guanabara/apartamento/rua-breno-guimaraes-106/" element={<AsyncRoute routeKey="JardimGuanabaraBrenoGuimaraes106AuctionPage" />} />
          <Route path="/assessoria-leiloes-judiciais-imoveis-rio-de-janeiro/jardim-guanabara/apartamento/rua-breno-guimaraes-106" element={<AsyncRoute routeKey="JardimGuanabaraBrenoGuimaraes106AuctionPage" />} />

          <Route path="/assessoria-leiloes-judiciais-imoveis-rio-de-janeiro/tijuca/apartamento/rua-barao-de-itapagipe-417-bloco-a-apto-501/" element={<AsyncRoute routeKey="TijucaBaraoDeItapagipe417AuctionPage" />} />
          <Route path="/assessoria-leiloes-judiciais-imoveis-rio-de-janeiro/tijuca/apartamento/rua-barao-de-itapagipe-417-bloco-a-apto-501" element={<AsyncRoute routeKey="TijucaBaraoDeItapagipe417AuctionPage" />} />
          <Route path="/assessoria-leiloes-judiciais-imoveis-rio-de-janeiro/tijuca/apartamento/rua-barao-de-itapagipe-417/" element={<AsyncRoute routeKey="TijucaBaraoDeItapagipe417AuctionPage" />} />
          <Route path="/assessoria-leiloes-judiciais-imoveis-rio-de-janeiro/tijuca/apartamento/rua-barao-de-itapagipe-417" element={<AsyncRoute routeKey="TijucaBaraoDeItapagipe417AuctionPage" />} />

          <Route path="/assessoria-leiloes-judiciais-imoveis-rio-de-janeiro/leblon/apartamento/rua-general-urquiza-117-apto-501/" element={<AsyncRoute routeKey="LeblonGeneralUrquiza117AuctionPage" />} />
          <Route path="/assessoria-leiloes-judiciais-imoveis-rio-de-janeiro/leblon/apartamento/rua-general-urquiza-117-apto-501" element={<AsyncRoute routeKey="LeblonGeneralUrquiza117AuctionPage" />} />
          <Route path="/assessoria-leiloes-judiciais-imoveis-rio-de-janeiro/leblon/apartamento/rua-general-urquiza-117/" element={<AsyncRoute routeKey="LeblonGeneralUrquiza117AuctionPage" />} />
          <Route path="/assessoria-leiloes-judiciais-imoveis-rio-de-janeiro/leblon/apartamento/rua-general-urquiza-117" element={<AsyncRoute routeKey="LeblonGeneralUrquiza117AuctionPage" />} />

          <Route path="/assessoria-leiloes-judiciais-imoveis-rio-de-janeiro/leblon/apartamento/avenida-ataulfo-de-paiva-50-bloco-c1-apto-404/" element={<AsyncRoute routeKey="LeblonAtaulfoDePaiva50AuctionPage" />} />
          <Route path="/assessoria-leiloes-judiciais-imoveis-rio-de-janeiro/leblon/apartamento/avenida-ataulfo-de-paiva-50-bloco-c1-apto-404" element={<AsyncRoute routeKey="LeblonAtaulfoDePaiva50AuctionPage" />} />
          <Route path="/assessoria-leiloes-judiciais-imoveis-rio-de-janeiro/leblon/apartamento/avenida-ataulfo-de-paiva-50-apto-404/" element={<AsyncRoute routeKey="LeblonAtaulfoDePaiva50AuctionPage" />} />
          <Route path="/assessoria-leiloes-judiciais-imoveis-rio-de-janeiro/leblon/apartamento/avenida-ataulfo-de-paiva-50-apto-404" element={<AsyncRoute routeKey="LeblonAtaulfoDePaiva50AuctionPage" />} />
          <Route path="/assessoria-leiloes-judiciais-imoveis-rio-de-janeiro/leblon/apartamento/avenida-ataulfo-de-paiva-50/" element={<AsyncRoute routeKey="LeblonAtaulfoDePaiva50AuctionPage" />} />
          <Route path="/assessoria-leiloes-judiciais-imoveis-rio-de-janeiro/leblon/apartamento/avenida-ataulfo-de-paiva-50" element={<AsyncRoute routeKey="LeblonAtaulfoDePaiva50AuctionPage" />} />
          <Route path="/assessoria-leiloes-judiciais-imoveis-rio-de-janeiro/leblon/apartamento/ataulfo-de-paiva-50-bloco-c1-apto-404/" element={<AsyncRoute routeKey="LeblonAtaulfoDePaiva50AuctionPage" />} />
          <Route path="/assessoria-leiloes-judiciais-imoveis-rio-de-janeiro/leblon/apartamento/ataulfo-de-paiva-50-bloco-c1-apto-404" element={<AsyncRoute routeKey="LeblonAtaulfoDePaiva50AuctionPage" />} />

          <Route path="/assessoria-leiloes-judiciais-imoveis-rio-de-janeiro/centro/apartamento/avenida-rio-branco-185-apto-1224/" element={<AsyncRoute routeKey="CentroRioBranco185AuctionPage" />} />
          <Route path="/assessoria-leiloes-judiciais-imoveis-rio-de-janeiro/centro/apartamento/avenida-rio-branco-185-apto-1224" element={<AsyncRoute routeKey="CentroRioBranco185AuctionPage" />} />
          <Route path="/assessoria-leiloes-judiciais-imoveis-rio-de-janeiro/centro/apartamento/avenida-rio-branco-185/" element={<AsyncRoute routeKey="CentroRioBranco185AuctionPage" />} />
          <Route path="/assessoria-leiloes-judiciais-imoveis-rio-de-janeiro/centro/apartamento/avenida-rio-branco-185" element={<AsyncRoute routeKey="CentroRioBranco185AuctionPage" />} />

          <Route path="/assessoria-leiloes-judiciais-imoveis-rio-de-janeiro/centro/apartamento/rua-evaristo-da-veiga-21-apto-503/" element={<AsyncRoute routeKey="CentroEvaristoDaVeiga21AuctionPage" />} />
          <Route path="/assessoria-leiloes-judiciais-imoveis-rio-de-janeiro/centro/apartamento/rua-evaristo-da-veiga-21-apto-503" element={<AsyncRoute routeKey="CentroEvaristoDaVeiga21AuctionPage" />} />
          <Route path="/assessoria-leiloes-judiciais-imoveis-rio-de-janeiro/centro/apartamento/rua-evaristo-da-veiga-21/" element={<AsyncRoute routeKey="CentroEvaristoDaVeiga21AuctionPage" />} />
          <Route path="/assessoria-leiloes-judiciais-imoveis-rio-de-janeiro/centro/apartamento/rua-evaristo-da-veiga-21" element={<AsyncRoute routeKey="CentroEvaristoDaVeiga21AuctionPage" />} />

          <Route path="/assessoria-leiloes-judiciais-imoveis-rio-de-janeiro/copacabana/apartamento/rua-siqueira-campos-143-apto-740/" element={<AsyncRoute routeKey="CopacabanaSiqueiraCampos143AuctionPage" />} />
          <Route path="/assessoria-leiloes-judiciais-imoveis-rio-de-janeiro/copacabana/apartamento/rua-siqueira-campos-143-apto-740" element={<AsyncRoute routeKey="CopacabanaSiqueiraCampos143AuctionPage" />} />
          <Route path="/assessoria-leiloes-judiciais-imoveis-rio-de-janeiro/copacabana/apartamento/rua-siqueira-campos-143/" element={<AsyncRoute routeKey="CopacabanaSiqueiraCampos143AuctionPage" />} />
          <Route path="/assessoria-leiloes-judiciais-imoveis-rio-de-janeiro/copacabana/apartamento/rua-siqueira-campos-143" element={<AsyncRoute routeKey="CopacabanaSiqueiraCampos143AuctionPage" />} />

          <Route path="/assessoria-leiloes-judiciais-imoveis-rio-de-janeiro/copacabana/apartamento/rua-barao-de-ipanema-105-apto-604/" element={<AsyncRoute routeKey="CopacabanaBaraoDeIpanema105AuctionPage" />} />
          <Route path="/assessoria-leiloes-judiciais-imoveis-rio-de-janeiro/copacabana/apartamento/rua-barao-de-ipanema-105-apto-604" element={<AsyncRoute routeKey="CopacabanaBaraoDeIpanema105AuctionPage" />} />
          <Route path="/assessoria-leiloes-judiciais-imoveis-rio-de-janeiro/copacabana/apartamento/rua-barao-de-ipanema-105/" element={<AsyncRoute routeKey="CopacabanaBaraoDeIpanema105AuctionPage" />} />
          <Route path="/assessoria-leiloes-judiciais-imoveis-rio-de-janeiro/copacabana/apartamento/rua-barao-de-ipanema-105" element={<AsyncRoute routeKey="CopacabanaBaraoDeIpanema105AuctionPage" />} />

          <Route path="/assessoria-leiloes-judiciais-imoveis-rio-de-janeiro/copacabana/apartamento/rua-raul-pompeia-240-apto-702/" element={<AsyncRoute routeKey="CopacabanaRaulPompeia240AuctionPage" />} />
          <Route path="/assessoria-leiloes-judiciais-imoveis-rio-de-janeiro/copacabana/apartamento/rua-raul-pompeia-240-apto-702" element={<AsyncRoute routeKey="CopacabanaRaulPompeia240AuctionPage" />} />
          <Route path="/assessoria-leiloes-judiciais-imoveis-rio-de-janeiro/copacabana/apartamento/rua-raul-pompeia-240/" element={<AsyncRoute routeKey="CopacabanaRaulPompeia240AuctionPage" />} />
          <Route path="/assessoria-leiloes-judiciais-imoveis-rio-de-janeiro/copacabana/apartamento/rua-raul-pompeia-240" element={<AsyncRoute routeKey="CopacabanaRaulPompeia240AuctionPage" />} />

          <Route path="/assessoria-leiloes-judiciais-imoveis-rio-de-janeiro/centro/apartamento/avenida-nossa-senhora-de-fatima-60-apto-501/" element={<AsyncRoute routeKey="CentroNossaSenhoraFatima60AuctionPage" />} />
          <Route path="/assessoria-leiloes-judiciais-imoveis-rio-de-janeiro/centro/apartamento/avenida-nossa-senhora-de-fatima-60-apto-501" element={<AsyncRoute routeKey="CentroNossaSenhoraFatima60AuctionPage" />} />
          <Route path="/assessoria-leiloes-judiciais-imoveis-rio-de-janeiro/centro/apartamento/avenida-nossa-senhora-de-fatima-60/" element={<AsyncRoute routeKey="CentroNossaSenhoraFatima60AuctionPage" />} />
          <Route path="/assessoria-leiloes-judiciais-imoveis-rio-de-janeiro/centro/apartamento/avenida-nossa-senhora-de-fatima-60" element={<AsyncRoute routeKey="CentroNossaSenhoraFatima60AuctionPage" />} />

          <Route path="/assessoria-leiloes-judiciais-imoveis-rio-de-janeiro/niteroi/apartamento/rua-vereador-duque-estrada-169-bloco-3-apto-402/" element={<AsyncRoute routeKey="NiteroiDuqueEstrada169AuctionPage" />} />
          <Route path="/assessoria-leiloes-judiciais-imoveis-rio-de-janeiro/niteroi/apartamento/rua-vereador-duque-estrada-169-bloco-3-apto-402" element={<AsyncRoute routeKey="NiteroiDuqueEstrada169AuctionPage" />} />
          <Route path="/assessoria-leiloes-judiciais-imoveis-rio-de-janeiro/niteroi/apartamento/rua-vereador-duque-estrada-169/" element={<AsyncRoute routeKey="NiteroiDuqueEstrada169AuctionPage" />} />
          <Route path="/assessoria-leiloes-judiciais-imoveis-rio-de-janeiro/niteroi/apartamento/rua-vereador-duque-estrada-169" element={<AsyncRoute routeKey="NiteroiDuqueEstrada169AuctionPage" />} />

          <Route path="/assessoria-leiloes-judiciais-imoveis-rio-de-janeiro/icarai/apartamento/rua-domingues-de-sa-206-bloco-02-apto-1501/" element={<AsyncRoute routeKey="IcaraiDominguesDeSa206AuctionPage" />} />
          <Route path="/assessoria-leiloes-judiciais-imoveis-rio-de-janeiro/icarai/apartamento/rua-domingues-de-sa-206-bloco-02-apto-1501" element={<AsyncRoute routeKey="IcaraiDominguesDeSa206AuctionPage" />} />
          <Route path="/assessoria-leiloes-judiciais-imoveis-rio-de-janeiro/niteroi/apartamento/rua-domingues-de-sa-206-bloco-02-apto-1501/" element={<AsyncRoute routeKey="IcaraiDominguesDeSa206AuctionPage" />} />
          <Route path="/assessoria-leiloes-judiciais-imoveis-rio-de-janeiro/niteroi/apartamento/rua-domingues-de-sa-206-bloco-02-apto-1501" element={<AsyncRoute routeKey="IcaraiDominguesDeSa206AuctionPage" />} />
          <Route path="/assessoria-leiloes-judiciais-imoveis-rio-de-janeiro/icarai/apartamento/rua-domingues-de-sa-206-apto-1501/" element={<AsyncRoute routeKey="IcaraiDominguesDeSa206AuctionPage" />} />
          <Route path="/assessoria-leiloes-judiciais-imoveis-rio-de-janeiro/icarai/apartamento/rua-domingues-de-sa-206-apto-1501" element={<AsyncRoute routeKey="IcaraiDominguesDeSa206AuctionPage" />} />
          <Route path="/assessoria-leiloes-judiciais-imoveis-rio-de-janeiro/icarai/apartamento/rua-domingues-de-sa-206/" element={<AsyncRoute routeKey="IcaraiDominguesDeSa206AuctionPage" />} />
          <Route path="/assessoria-leiloes-judiciais-imoveis-rio-de-janeiro/icarai/apartamento/rua-domingues-de-sa-206" element={<AsyncRoute routeKey="IcaraiDominguesDeSa206AuctionPage" />} />

          <Route path="/assessoria-leiloes-judiciais-imoveis-rio-de-janeiro/sao-conrado/apartamento/estrada-das-canoas-722-bloco-2-apto-109/" element={<AsyncRoute routeKey="SaoConradoEstradaDasCanoas722AuctionPage" />} />
          <Route path="/assessoria-leiloes-judiciais-imoveis-rio-de-janeiro/sao-conrado/apartamento/estrada-das-canoas-722-bloco-2-apto-109" element={<AsyncRoute routeKey="SaoConradoEstradaDasCanoas722AuctionPage" />} />
          <Route path="/assessoria-leiloes-judiciais-imoveis-rio-de-janeiro/sao-conrado/apartamento/estrada-das-canoas-722/" element={<AsyncRoute routeKey="SaoConradoEstradaDasCanoas722AuctionPage" />} />
          <Route path="/assessoria-leiloes-judiciais-imoveis-rio-de-janeiro/sao-conrado/apartamento/estrada-das-canoas-722" element={<AsyncRoute routeKey="SaoConradoEstradaDasCanoas722AuctionPage" />} />

          <Route path="/assessoria-leiloes-judiciais-imoveis-rio-de-janeiro/barra-da-tijuca/apartamento/avenida-afonso-de-taunay-631-apto-101/" element={<AsyncRoute routeKey="BarraDaTijucaAfonsoDeTaunay631AuctionPage" />} />
          <Route path="/assessoria-leiloes-judiciais-imoveis-rio-de-janeiro/barra-da-tijuca/apartamento/avenida-afonso-de-taunay-631-apto-101" element={<AsyncRoute routeKey="BarraDaTijucaAfonsoDeTaunay631AuctionPage" />} />
          <Route path="/assessoria-leiloes-judiciais-imoveis-rio-de-janeiro/barra-da-tijuca/apartamento/avenida-afonso-de-taunay-631/" element={<AsyncRoute routeKey="BarraDaTijucaAfonsoDeTaunay631AuctionPage" />} />
          <Route path="/assessoria-leiloes-judiciais-imoveis-rio-de-janeiro/barra-da-tijuca/apartamento/avenida-afonso-de-taunay-631" element={<AsyncRoute routeKey="BarraDaTijucaAfonsoDeTaunay631AuctionPage" />} />

          <Route path="/assessoria-leiloes-judiciais-imoveis-rio-de-janeiro/leme/apartamento/rua-gustavo-sampaio-723-apto-601/" element={<AsyncRoute routeKey="LemeGustavoSampaio723AuctionPage" />} />
          <Route path="/assessoria-leiloes-judiciais-imoveis-rio-de-janeiro/leme/apartamento/rua-gustavo-sampaio-723-apto-601" element={<AsyncRoute routeKey="LemeGustavoSampaio723AuctionPage" />} />
          <Route path="/assessoria-leiloes-judiciais-imoveis-rio-de-janeiro/leme/apartamento/rua-gustavo-sampaio-723/" element={<AsyncRoute routeKey="LemeGustavoSampaio723AuctionPage" />} />
          <Route path="/assessoria-leiloes-judiciais-imoveis-rio-de-janeiro/leme/apartamento/rua-gustavo-sampaio-723" element={<AsyncRoute routeKey="LemeGustavoSampaio723AuctionPage" />} />

          <Route path="/assessoria-leiloes-judiciais-imoveis-rio-de-janeiro/botafogo/apartamento/rua-general-goes-monteiro-8-bloco-f-apto-203/" element={<AsyncRoute routeKey="BotafogoGeneralGoesMonteiro8AuctionPage" />} />
          <Route path="/assessoria-leiloes-judiciais-imoveis-rio-de-janeiro/botafogo/apartamento/rua-general-goes-monteiro-8-bloco-f-apto-203" element={<AsyncRoute routeKey="BotafogoGeneralGoesMonteiro8AuctionPage" />} />
          <Route path="/assessoria-leiloes-judiciais-imoveis-rio-de-janeiro/botafogo/apartamento/rua-general-goes-monteiro-8/" element={<AsyncRoute routeKey="BotafogoGeneralGoesMonteiro8AuctionPage" />} />
          <Route path="/assessoria-leiloes-judiciais-imoveis-rio-de-janeiro/botafogo/apartamento/rua-general-goes-monteiro-8" element={<AsyncRoute routeKey="BotafogoGeneralGoesMonteiro8AuctionPage" />} />

          <Route path="/assessoria-leiloes-judiciais-imoveis-rio-de-janeiro/laranjeiras/apartamento/rua-das-laranjeiras-336-bloco-1-apto-826/" element={<AsyncRoute routeKey="Laranjeiras336AuctionPage" />} />
          <Route path="/assessoria-leiloes-judiciais-imoveis-rio-de-janeiro/laranjeiras/apartamento/rua-das-laranjeiras-336-bloco-1-apto-826" element={<AsyncRoute routeKey="Laranjeiras336AuctionPage" />} />
          <Route path="/assessoria-leiloes-judiciais-imoveis-rio-de-janeiro/laranjeiras/apartamento/rua-das-laranjeiras-336/" element={<AsyncRoute routeKey="Laranjeiras336AuctionPage" />} />
          <Route path="/assessoria-leiloes-judiciais-imoveis-rio-de-janeiro/laranjeiras/apartamento/rua-das-laranjeiras-336" element={<AsyncRoute routeKey="Laranjeiras336AuctionPage" />} />

          <Route path="/assessoria-leiloes-judiciais-imoveis-rio-de-janeiro/copacabana/apartamento/rua-barata-ribeiro-334-apto-303/" element={<AsyncRoute routeKey="CopacabanaBarataRibeiro334AuctionPage" />} />
          <Route path="/assessoria-leiloes-judiciais-imoveis-rio-de-janeiro/copacabana/apartamento/rua-barata-ribeiro-334-apto-303" element={<AsyncRoute routeKey="CopacabanaBarataRibeiro334AuctionPage" />} />
          <Route path="/assessoria-leiloes-judiciais-imoveis-rio-de-janeiro/copacabana/apartamento/rua-barata-ribeiro-334/" element={<AsyncRoute routeKey="CopacabanaBarataRibeiro334AuctionPage" />} />
          <Route path="/assessoria-leiloes-judiciais-imoveis-rio-de-janeiro/copacabana/apartamento/rua-barata-ribeiro-334" element={<AsyncRoute routeKey="CopacabanaBarataRibeiro334AuctionPage" />} />

          <Route path="/assessoria-leiloes-judiciais-imoveis-rio-de-janeiro/copacabana/apartamento/rua-duvivier-50-apto-201/" element={<AsyncRoute routeKey="CopacabanaDuvivier50AuctionPage" />} />
          <Route path="/assessoria-leiloes-judiciais-imoveis-rio-de-janeiro/copacabana/apartamento/rua-duvivier-50-apto-201" element={<AsyncRoute routeKey="CopacabanaDuvivier50AuctionPage" />} />
          <Route path="/assessoria-leiloes-judiciais-imoveis-rio-de-janeiro/copacabana/apartamento/rua-duvivier-50/" element={<AsyncRoute routeKey="CopacabanaDuvivier50AuctionPage" />} />
          <Route path="/assessoria-leiloes-judiciais-imoveis-rio-de-janeiro/copacabana/apartamento/rua-duvivier-50" element={<AsyncRoute routeKey="CopacabanaDuvivier50AuctionPage" />} />

          <Route path="/assessoria-leiloes-judiciais-imoveis-rio-de-janeiro/ipanema/apartamento/rua-vinicius-de-moraes-71-apto-402/" element={<AsyncRoute routeKey="IpanemaVinicius71AuctionPage" />} />
          <Route path="/assessoria-leiloes-judiciais-imoveis-rio-de-janeiro/ipanema/apartamento/rua-vinicius-de-moraes-71-apto-402" element={<AsyncRoute routeKey="IpanemaVinicius71AuctionPage" />} />
          <Route path="/assessoria-leiloes-judiciais-imoveis-rio-de-janeiro/ipanema/apartamento/rua-vinicius-de-moraes-71/" element={<AsyncRoute routeKey="IpanemaVinicius71AuctionPage" />} />
          <Route path="/assessoria-leiloes-judiciais-imoveis-rio-de-janeiro/ipanema/apartamento/rua-vinicius-de-moraes-71" element={<AsyncRoute routeKey="IpanemaVinicius71AuctionPage" />} />

          <Route path="/assessoria-leiloes-judiciais-imoveis-rio-de-janeiro/botafogo/apartamento/rua-voluntarios-da-patria-166-apto-203/" element={<AsyncRoute routeKey="BotafogoVoluntarios166AuctionPage" />} />
          <Route path="/assessoria-leiloes-judiciais-imoveis-rio-de-janeiro/botafogo/apartamento/rua-voluntarios-da-patria-166-apto-203" element={<AsyncRoute routeKey="BotafogoVoluntarios166AuctionPage" />} />
          <Route path="/assessoria-leiloes-judiciais-imoveis-rio-de-janeiro/botafogo/apartamento/rua-voluntarios-da-patria-166/" element={<AsyncRoute routeKey="BotafogoVoluntarios166AuctionPage" />} />
          <Route path="/assessoria-leiloes-judiciais-imoveis-rio-de-janeiro/botafogo/apartamento/rua-voluntarios-da-patria-166" element={<AsyncRoute routeKey="BotafogoVoluntarios166AuctionPage" />} />

          <Route path="/assessoria-leiloes-judiciais-imoveis-rio-de-janeiro/tijuca/apartamento/rua-enes-de-souza-45-apto-204/" element={<AsyncRoute routeKey="TijucaEnesDeSouza45AuctionPage" />} />
          <Route path="/assessoria-leiloes-judiciais-imoveis-rio-de-janeiro/tijuca/apartamento/rua-enes-de-souza-45-apto-204" element={<AsyncRoute routeKey="TijucaEnesDeSouza45AuctionPage" />} />
          <Route path="/assessoria-leiloes-judiciais-imoveis-rio-de-janeiro/tijuca/apartamento/rua-enes-de-souza-45/" element={<AsyncRoute routeKey="TijucaEnesDeSouza45AuctionPage" />} />
          <Route path="/assessoria-leiloes-judiciais-imoveis-rio-de-janeiro/tijuca/apartamento/rua-enes-de-souza-45" element={<AsyncRoute routeKey="TijucaEnesDeSouza45AuctionPage" />} />

          <Route path="/assessoria-leiloes-judiciais-imoveis-rio-de-janeiro/copacabana/apartamento/rua-sa-ferreira-188-apto-804/" element={<AsyncRoute routeKey="CopacabanaSaFerreira188AuctionPage" />} />
          <Route path="/assessoria-leiloes-judiciais-imoveis-rio-de-janeiro/copacabana/apartamento/rua-sa-ferreira-188-apto-804" element={<AsyncRoute routeKey="CopacabanaSaFerreira188AuctionPage" />} />
          <Route path="/assessoria-leiloes-judiciais-imoveis-rio-de-janeiro/copacabana/apartamento/rua-sa-ferreira-188/" element={<AsyncRoute routeKey="CopacabanaSaFerreira188AuctionPage" />} />
          <Route path="/assessoria-leiloes-judiciais-imoveis-rio-de-janeiro/copacabana/apartamento/rua-sa-ferreira-188" element={<AsyncRoute routeKey="CopacabanaSaFerreira188AuctionPage" />} />

          <Route path="/assessoria-leiloes-judiciais-imoveis-rio-de-janeiro/flamengo/apartamento/avenida-rui-barbosa-408-apto-201/" element={<AsyncRoute routeKey="FlamengoRuiBarbosa408AuctionPage" />} />
          <Route path="/assessoria-leiloes-judiciais-imoveis-rio-de-janeiro/flamengo/apartamento/avenida-rui-barbosa-408-apto-201" element={<AsyncRoute routeKey="FlamengoRuiBarbosa408AuctionPage" />} />
          <Route path="/assessoria-leiloes-judiciais-imoveis-rio-de-janeiro/flamengo/apartamento/avenida-rui-barbosa-408/" element={<AsyncRoute routeKey="FlamengoRuiBarbosa408AuctionPage" />} />
          <Route path="/assessoria-leiloes-judiciais-imoveis-rio-de-janeiro/flamengo/apartamento/avenida-rui-barbosa-408" element={<AsyncRoute routeKey="FlamengoRuiBarbosa408AuctionPage" />} />

          <Route path="/assessoria-leiloes-judiciais-imoveis-rio-de-janeiro/gavea/apartamento/rua-major-rubens-vaz-97-apto-201/" element={<AsyncRoute routeKey="GaveaMajorRubensVaz97AuctionPage" />} />
          <Route path="/assessoria-leiloes-judiciais-imoveis-rio-de-janeiro/gavea/apartamento/rua-major-rubens-vaz-97-apto-201" element={<AsyncRoute routeKey="GaveaMajorRubensVaz97AuctionPage" />} />
          <Route path="/assessoria-leiloes-judiciais-imoveis-rio-de-janeiro/gavea/apartamento/rua-major-rubens-vaz-97/" element={<AsyncRoute routeKey="GaveaMajorRubensVaz97AuctionPage" />} />
          <Route path="/assessoria-leiloes-judiciais-imoveis-rio-de-janeiro/gavea/apartamento/rua-major-rubens-vaz-97" element={<AsyncRoute routeKey="GaveaMajorRubensVaz97AuctionPage" />} />

          <Route path="/assessoria-leiloes-judiciais-imoveis-rio-de-janeiro/jardim-botanico/casa/rua-euclides-figueiredo-91/" element={<AsyncRoute routeKey="JardimBotanicoEuclidesFigueiredo91AuctionPage" />} />
          <Route path="/assessoria-leiloes-judiciais-imoveis-rio-de-janeiro/jardim-botanico/casa/rua-euclides-figueiredo-91" element={<AsyncRoute routeKey="JardimBotanicoEuclidesFigueiredo91AuctionPage" />} />

          <Route path="/assessoria-leiloes-judiciais-imoveis-rio-de-janeiro/botafogo/apartamento/rua-sao-clemente-262-bloco-2-apto-1009/" element={<AsyncRoute routeKey="BotafogoSaoClemente262AuctionPage" />} />
          <Route path="/assessoria-leiloes-judiciais-imoveis-rio-de-janeiro/botafogo/apartamento/rua-sao-clemente-262-bloco-2-apto-1009" element={<AsyncRoute routeKey="BotafogoSaoClemente262AuctionPage" />} />
          <Route path="/assessoria-leiloes-judiciais-imoveis-rio-de-janeiro/botafogo/apartamento/rua-sao-clemente-262/" element={<AsyncRoute routeKey="BotafogoSaoClemente262AuctionPage" />} />
          <Route path="/assessoria-leiloes-judiciais-imoveis-rio-de-janeiro/botafogo/apartamento/rua-sao-clemente-262" element={<AsyncRoute routeKey="BotafogoSaoClemente262AuctionPage" />} />

          <Route path="/assessoria-leiloes-judiciais-imoveis-rio-de-janeiro/copacabana/apartamento/rua-francisco-sa-38-apto-205/" element={<AsyncRoute routeKey="CopacabanaFranciscoSa38AuctionPage" />} />
          <Route path="/assessoria-leiloes-judiciais-imoveis-rio-de-janeiro/copacabana/apartamento/rua-francisco-sa-38-apto-205" element={<AsyncRoute routeKey="CopacabanaFranciscoSa38AuctionPage" />} />
          <Route path="/assessoria-leiloes-judiciais-imoveis-rio-de-janeiro/copacabana/apartamento/rua-francisco-sa-38/" element={<AsyncRoute routeKey="CopacabanaFranciscoSa38AuctionPage" />} />
          <Route path="/assessoria-leiloes-judiciais-imoveis-rio-de-janeiro/copacabana/apartamento/rua-francisco-sa-38" element={<AsyncRoute routeKey="CopacabanaFranciscoSa38AuctionPage" />} />

          <Route path="/assessoria-leiloes-judiciais-imoveis-rio-de-janeiro/botafogo/apartamento/rua-muniz-barreto-525-apto-301/" element={<AsyncRoute routeKey="BotafogoMunizBarreto525AuctionPage" />} />
          <Route path="/assessoria-leiloes-judiciais-imoveis-rio-de-janeiro/botafogo/apartamento/rua-muniz-barreto-525-apto-301" element={<AsyncRoute routeKey="BotafogoMunizBarreto525AuctionPage" />} />
          <Route path="/assessoria-leiloes-judiciais-imoveis-rio-de-janeiro/botafogo/apartamento/rua-muniz-barreto-525/" element={<AsyncRoute routeKey="BotafogoMunizBarreto525AuctionPage" />} />
          <Route path="/assessoria-leiloes-judiciais-imoveis-rio-de-janeiro/botafogo/apartamento/rua-muniz-barreto-525" element={<AsyncRoute routeKey="BotafogoMunizBarreto525AuctionPage" />} />

          <Route path="/assessoria-leiloes-judiciais-imoveis-rio-de-janeiro/humaita/apartamento/rua-desembargador-burle-55-apto-302/" element={<AsyncRoute routeKey="HumaitaDesembargadorBurle55AuctionPage" />} />
          <Route path="/assessoria-leiloes-judiciais-imoveis-rio-de-janeiro/humaita/apartamento/rua-desembargador-burle-55-apto-302" element={<AsyncRoute routeKey="HumaitaDesembargadorBurle55AuctionPage" />} />
          <Route path="/assessoria-leiloes-judiciais-imoveis-rio-de-janeiro/humaita/apartamento/rua-desembargador-burle-55/" element={<AsyncRoute routeKey="HumaitaDesembargadorBurle55AuctionPage" />} />
          <Route path="/assessoria-leiloes-judiciais-imoveis-rio-de-janeiro/humaita/apartamento/rua-desembargador-burle-55" element={<AsyncRoute routeKey="HumaitaDesembargadorBurle55AuctionPage" />} />

          <Route path="/assessoria-leiloes-judiciais-imoveis-rio-de-janeiro/laranjeiras/casa/rua-senador-correia-37/" element={<AsyncRoute routeKey="LaranjeirasSenadorCorreia37AuctionPage" />} />
          <Route path="/assessoria-leiloes-judiciais-imoveis-rio-de-janeiro/laranjeiras/casa/rua-senador-correia-37" element={<AsyncRoute routeKey="LaranjeirasSenadorCorreia37AuctionPage" />} />

          <Route path="/assessoria-leiloes-judiciais-imoveis-rio-de-janeiro/flamengo/apartamento/praca-jose-de-alencar-5-apto-215/" element={<AsyncRoute routeKey="FlamengoPracaJoseDeAlencar5AuctionPage" />} />
          <Route path="/assessoria-leiloes-judiciais-imoveis-rio-de-janeiro/flamengo/apartamento/praca-jose-de-alencar-5-apto-215" element={<AsyncRoute routeKey="FlamengoPracaJoseDeAlencar5AuctionPage" />} />
          <Route path="/assessoria-leiloes-judiciais-imoveis-rio-de-janeiro/flamengo/apartamento/praca-jose-de-alencar-5/" element={<AsyncRoute routeKey="FlamengoPracaJoseDeAlencar5AuctionPage" />} />
          <Route path="/assessoria-leiloes-judiciais-imoveis-rio-de-janeiro/flamengo/apartamento/praca-jose-de-alencar-5" element={<AsyncRoute routeKey="FlamengoPracaJoseDeAlencar5AuctionPage" />} />

          <Route path="/assessoria-leiloes-judiciais-imoveis-rio-de-janeiro/copacabana/sala/rua-figueiredo-magalhaes-286-sala-612/" element={<AsyncRoute routeKey="CopacabanaFigueiredoMagalhaes286AuctionPage" />} />
          <Route path="/assessoria-leiloes-judiciais-imoveis-rio-de-janeiro/copacabana/sala/rua-figueiredo-magalhaes-286-sala-612" element={<AsyncRoute routeKey="CopacabanaFigueiredoMagalhaes286AuctionPage" />} />
          <Route path="/assessoria-leiloes-judiciais-imoveis-rio-de-janeiro/copacabana/sala/rua-figueiredo-magalhaes-286/" element={<AsyncRoute routeKey="CopacabanaFigueiredoMagalhaes286AuctionPage" />} />
          <Route path="/assessoria-leiloes-judiciais-imoveis-rio-de-janeiro/copacabana/sala/rua-figueiredo-magalhaes-286" element={<AsyncRoute routeKey="CopacabanaFigueiredoMagalhaes286AuctionPage" />} />
          <Route path="/assessoria-leiloes-judiciais-imoveis-rio-de-janeiro/copacabana/apartamento/rua-figueiredo-magalhaes-286-sala-612/" element={<AsyncRoute routeKey="CopacabanaFigueiredoMagalhaes286AuctionPage" />} />
          <Route path="/assessoria-leiloes-judiciais-imoveis-rio-de-janeiro/copacabana/apartamento/rua-figueiredo-magalhaes-286-sala-612" element={<AsyncRoute routeKey="CopacabanaFigueiredoMagalhaes286AuctionPage" />} />

          <Route path="/assessoria-leiloes-judiciais-imoveis-rio-de-janeiro/tijuca/apartamento/rua-sao-miguel-335-bloco-2-apto-205/" element={<AsyncRoute routeKey="TijucaSaoMiguel335AuctionPage" />} />
          <Route path="/assessoria-leiloes-judiciais-imoveis-rio-de-janeiro/tijuca/apartamento/rua-sao-miguel-335-bloco-2-apto-205" element={<AsyncRoute routeKey="TijucaSaoMiguel335AuctionPage" />} />
          <Route path="/assessoria-leiloes-judiciais-imoveis-rio-de-janeiro/tijuca/apartamento/rua-sao-miguel-335/" element={<AsyncRoute routeKey="TijucaSaoMiguel335AuctionPage" />} />
          <Route path="/assessoria-leiloes-judiciais-imoveis-rio-de-janeiro/tijuca/apartamento/rua-sao-miguel-335" element={<AsyncRoute routeKey="TijucaSaoMiguel335AuctionPage" />} />

          <Route path="/assessoria-leiloes-judiciais-imoveis-rio-de-janeiro/leblon/apartamento/rua-capitao-cesar-de-andrade-168-apto-1104/" element={<AsyncRoute routeKey="LeblonCapitaoCesarDeAndrade168AuctionPage" />} />
          <Route path="/assessoria-leiloes-judiciais-imoveis-rio-de-janeiro/leblon/apartamento/rua-capitao-cesar-de-andrade-168-apto-1104" element={<AsyncRoute routeKey="LeblonCapitaoCesarDeAndrade168AuctionPage" />} />
          <Route path="/assessoria-leiloes-judiciais-imoveis-rio-de-janeiro/leblon/apartamento/rua-capitao-cesar-de-andrade-168/" element={<AsyncRoute routeKey="LeblonCapitaoCesarDeAndrade168AuctionPage" />} />
          <Route path="/assessoria-leiloes-judiciais-imoveis-rio-de-janeiro/leblon/apartamento/rua-capitao-cesar-de-andrade-168" element={<AsyncRoute routeKey="LeblonCapitaoCesarDeAndrade168AuctionPage" />} />

          <Route path="/assessoria-leiloes-judiciais-imoveis-rio-de-janeiro/flamengo/apartamento/rua-correa-dutra-99-apto-803/" element={<AsyncRoute routeKey="FlamengoCorreaDutra99AuctionPage" />} />
          <Route path="/assessoria-leiloes-judiciais-imoveis-rio-de-janeiro/flamengo/apartamento/rua-correa-dutra-99-apto-803" element={<AsyncRoute routeKey="FlamengoCorreaDutra99AuctionPage" />} />
          <Route path="/assessoria-leiloes-judiciais-imoveis-rio-de-janeiro/flamengo/apartamento/rua-correa-dutra-99/" element={<AsyncRoute routeKey="FlamengoCorreaDutra99AuctionPage" />} />
          <Route path="/assessoria-leiloes-judiciais-imoveis-rio-de-janeiro/flamengo/apartamento/rua-correa-dutra-99" element={<AsyncRoute routeKey="FlamengoCorreaDutra99AuctionPage" />} />

          <Route path="/assessoria-leiloes-judiciais-imoveis-rio-de-janeiro/centro/apartamento/avenida-treze-de-maio-47-apto-1808/" element={<AsyncRoute routeKey="CentroTrezeDeMaio47AuctionPage" />} />
          <Route path="/assessoria-leiloes-judiciais-imoveis-rio-de-janeiro/centro/apartamento/avenida-treze-de-maio-47-apto-1808" element={<AsyncRoute routeKey="CentroTrezeDeMaio47AuctionPage" />} />
          <Route path="/assessoria-leiloes-judiciais-imoveis-rio-de-janeiro/centro/apartamento/avenida-treze-de-maio-47/" element={<AsyncRoute routeKey="CentroTrezeDeMaio47AuctionPage" />} />
          <Route path="/assessoria-leiloes-judiciais-imoveis-rio-de-janeiro/centro/apartamento/avenida-treze-de-maio-47" element={<AsyncRoute routeKey="CentroTrezeDeMaio47AuctionPage" />} />

          {/* Alias da rota de assessoria em leilões e paginação rastreável */}
          <Route path="/assessoria-leiloes-judiciais-imoveis-rio-de-janeiro/pagina/:page/" element={<AsyncRoute routeKey="ServiceDetail" />} />
          <Route path="/assessoria-leiloes-judiciais-imoveis-rio-de-janeiro/pagina/:page" element={<AsyncRoute routeKey="ServiceDetail" />} />
          <Route path="/assessoria-leiloes-judiciais-imoveis-rio-de-janeiro/arrematados/" element={<AsyncRoute routeKey="ServiceDetail" />} />
          <Route path="/assessoria-leiloes-judiciais-imoveis-rio-de-janeiro/arrematados" element={<AsyncRoute routeKey="ServiceDetail" />} />
          <Route path="/assessoria-leiloes-judiciais-imoveis-rio-de-janeiro/" element={<AsyncRoute routeKey="ServiceDetail" />} />
          <Route path="/assessoria-leiloes-judiciais-imoveis-rio-de-janeiro" element={<AsyncRoute routeKey="ServiceDetail" />} />
          <Route path="/assessoria-leiloes-judiciais/" element={<Navigate to={{ pathname: '/assessoria-leiloes-judiciais-imoveis-rio-de-janeiro/', search: location.search }} replace />} />
          <Route path="/assessoria-leiloes-judiciais" element={<Navigate to={{ pathname: '/assessoria-leiloes-judiciais-imoveis-rio-de-janeiro/', search: location.search }} replace />} />

          {/* Páginas de serviços (com e sem prefixo /servicos/ e com/sem barra final) */}
          <Route path="/servicos/:slug/" element={<AsyncRoute routeKey="ServiceDetail" />} />
          <Route path="/servicos/:slug" element={<AsyncRoute routeKey="ServiceDetail" />} />
          <Route path="/:slug/" element={<AsyncRoute routeKey="ServiceDetail" />} />
          <Route path="/:slug" element={<AsyncRoute routeKey="ServiceDetail" />} />
        </Routes>
      </main>

      <Footer />

      {isAIModalOpen && (
        <AsyncRoute
          routeKey="AIDiagnosticModal"
          fallback={null}
          componentProps={{
            initialInput: initialAIInput,
            onClose: () => {
              setIsAIModalOpen(false);
              setInitialAIInput('');
            }
          }}
        />
      )}
    </div>
  );
};

const App: React.FC = () => {
  return (
    <LanguageProvider>
      <AppContent />
    </LanguageProvider>
  );
}

export default App;
