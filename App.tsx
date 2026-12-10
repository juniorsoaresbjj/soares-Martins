
import React, { useState, useEffect } from 'react';
import { Routes, Route, useLocation, useNavigate } from 'react-router-dom';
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
import AIDiagnosticModal from './components/AIDiagnosticModal';
import HistoryPage from './components/HistoryPage';
import ServicesPage from './components/ServicesPage';
import TeamPage from './components/TeamPage';
import ContactPage from './components/ContactPage';
import BlogPage from './components/BlogPage';
import ServiceDetail from './components/ServiceDetail';
import CopacabanaAuctionPage from './components/CopacabanaAuctionPage';
import AtlanticaAuctionPage from './components/AtlanticaAuctionPage';
import UrcaAuctionPage from './components/UrcaAuctionPage';
import PradoJuniorAuctionPage from './components/PradoJuniorAuctionPage';
import NossaSenhoraCopacabanaAuctionPage from './components/NossaSenhoraCopacabanaAuctionPage';
import SilveiraMartinsAuctionPage from './components/SilveiraMartinsAuctionPage';
import SilveiraMartins503AuctionPage from './components/SilveiraMartins503AuctionPage';
import VoluntariosPatriaAuctionPage from './components/VoluntariosPatriaAuctionPage';
import HaddockLoboAuctionPage from './components/HaddockLoboAuctionPage';
import LeblonAuctionPage from './components/LeblonAuctionPage';
import LeblonAtaulfoDePaiva50AuctionPage from './components/LeblonAtaulfoDePaiva50AuctionPage';
import SiqueiraCamposAuctionPage from './components/SiqueiraCamposAuctionPage';
import LauroMullerAuctionPage from './components/LauroMullerAuctionPage';
import GaveaAuctionPage from './components/GaveaAuctionPage';
import PraiaBotafogo356AuctionPage from './components/PraiaBotafogo356AuctionPage';
import SantaTeresaCostaBastos8AuctionPage from './components/SantaTeresaCostaBastos8AuctionPage';
import SantaTeresaFranciscoMuratori30AuctionPage from './components/SantaTeresaFranciscoMuratori30AuctionPage';
import CentroRiachuelo220AuctionPage from './components/CentroRiachuelo220AuctionPage';
import CentroGomesFreire740AuctionPage from './components/CentroGomesFreire740AuctionPage';
import CopacabanaBarataRibeiro54AuctionPage from './components/CopacabanaBarataRibeiro54AuctionPage';
import CopacabanaBarataRibeiro105AuctionPage from './components/CopacabanaBarataRibeiro105AuctionPage';
import CopacabanaAtlantica3806AuctionPage from './components/CopacabanaAtlantica3806AuctionPage';
import CopacabanaHilarioDeGouveia132AuctionPage from './components/CopacabanaHilarioDeGouveia132AuctionPage';
import CopacabanaNossaSenhora903AuctionPage from './components/CopacabanaNossaSenhora903AuctionPage';
import CopacabanaDomingosFerreira10AuctionPage from './components/CopacabanaDomingosFerreira10AuctionPage';
import CopacabanaDecioVilares265AuctionPage from './components/CopacabanaDecioVilares265AuctionPage';
import JardimBotanicoPenaChaves36AuctionPage from './components/JardimBotanicoPenaChaves36AuctionPage';
import GloriaSantoAmaro172AuctionPage from './components/GloriaSantoAmaro172AuctionPage';
import CateteAndradePertence28AuctionPage from './components/CateteAndradePertence28AuctionPage';
import CopacabanaPrincesaIsabel134AuctionPage from './components/CopacabanaPrincesaIsabel134AuctionPage';
import IcaraiAlbertoTorres237AuctionPage from './components/IcaraiAlbertoTorres237AuctionPage';
import LeblonSaboyaRibeiro60AuctionPage from './components/LeblonSaboyaRibeiro60AuctionPage';
import GaveaMarquesSaoVicente86AuctionPage from './components/GaveaMarquesSaoVicente86AuctionPage';
import FlamengoAlmiranteTamandare21AuctionPage from './components/FlamengoAlmiranteTamandare21AuctionPage';
import TijucaSaoFranciscoXavier90AuctionPage from './components/TijucaSaoFranciscoXavier90AuctionPage';
import TijucaDelgadoCarvalho75AuctionPage from './components/TijucaDelgadoCarvalho75AuctionPage';
import CopacabanaTonelero202AuctionPage from './components/CopacabanaTonelero202AuctionPage';
import CopacabanaSantaClara431AuctionPage from './components/CopacabanaSantaClara431AuctionPage';
import LaranjeirasAuctionPage from './components/LaranjeirasAuctionPage';
import RioCompridoHaddockLobo117AuctionPage from './components/RioCompridoHaddockLobo117AuctionPage';
import TijucaUruguai94AuctionPage from './components/TijucaUruguai94AuctionPage';
import CosmeVelhoSaoJudasTadeu6AuctionPage from './components/CosmeVelhoSaoJudasTadeu6AuctionPage';
import MaracanaDonaZulmira19AuctionPage from './components/MaracanaDonaZulmira19AuctionPage';
import CopacabanaMascarenhasMorais124AuctionPage from './components/CopacabanaMascarenhasMorais124AuctionPage';
import CopacabanaNossaSenhoraCopacabana314AuctionPage from './components/CopacabanaNossaSenhoraCopacabana314AuctionPage';
import CopacabanaMascarenhasMorais190AuctionPage from './components/CopacabanaMascarenhasMorais190AuctionPage';
import CopacabanaSilvaCastro44AuctionPage from './components/CopacabanaSilvaCastro44AuctionPage';
import SantaTeresaJoaquimMurtinho587AuctionPage from './components/SantaTeresaJoaquimMurtinho587AuctionPage';
import SantaTeresaJulioOtoni254AuctionPage from './components/SantaTeresaJulioOtoni254AuctionPage';
import BarraDaTijucaLucioCosta6500AuctionPage from './components/BarraDaTijucaLucioCosta6500AuctionPage';
import BotafogoGuilherminaGuinle18AuctionPage from './components/BotafogoGuilherminaGuinle18AuctionPage';
import FlamengoHonorioDeBarros23AuctionPage from './components/FlamengoHonorioDeBarros23AuctionPage';
import UrcaPortugal584AuctionPage from './components/UrcaPortugal584AuctionPage';
import MaracanaMoraisSilva51AuctionPage from './components/MaracanaMoraisSilva51AuctionPage';
import BotafogoPassagem159AuctionPage from './components/BotafogoPassagem159AuctionPage';
import CentroLeandroMartins22AuctionPage from './components/CentroLeandroMartins22AuctionPage';
import FlamengoPraiaDoFlamengo284AuctionPage from './components/FlamengoPraiaDoFlamengo284AuctionPage';
import BarraRicardoMarinho300AuctionPage from './components/BarraRicardoMarinho300AuctionPage';
import MaracanaAvenidaMaracana480AuctionPage from './components/MaracanaAvenidaMaracana480AuctionPage';
import BotafogoLauroMuller26AuctionPage from './components/BotafogoLauroMuller26AuctionPage';
import RioCompridoPresidenteVargas3555AuctionPage from './components/RioCompridoPresidenteVargas3555AuctionPage';
import IpanemaBaraoDaTorreAuctionPage from './components/IpanemaBaraoDaTorreAuctionPage';
import UrcaCandidoGaffree166AuctionPage from './components/UrcaCandidoGaffree166AuctionPage';
import UrcaRamonFranco120AuctionPage from './components/UrcaRamonFranco120AuctionPage';
import LagoaFonteDaSaudade270AuctionPage from './components/LagoaFonteDaSaudade270AuctionPage';
import LagoaHenriqueDodsworth133AuctionPage from './components/LagoaHenriqueDodsworth133AuctionPage';
import SaoConradoMendesMorais1400AuctionPage from './components/SaoConradoMendesMorais1400AuctionPage';
import TijucaEnesDeSouza45AuctionPage from './components/TijucaEnesDeSouza45AuctionPage';
import BotafogoVoluntarios166AuctionPage from './components/BotafogoVoluntarios166AuctionPage';
import HumaitaDaviCampista296AuctionPage from './components/HumaitaDaviCampista296AuctionPage';
import HumaitaMarquesPorto77AuctionPage from './components/HumaitaMarquesPorto77AuctionPage';
import CopacabanaDuvivier50AuctionPage from './components/CopacabanaDuvivier50AuctionPage';
import CopacabanaBarataRibeiro334AuctionPage from './components/CopacabanaBarataRibeiro334AuctionPage';
import CentroRioBranco185AuctionPage from './components/CentroRioBranco185AuctionPage';
import CentroEvaristoDaVeiga21AuctionPage from './components/CentroEvaristoDaVeiga21AuctionPage';
import CopacabanaSiqueiraCampos143AuctionPage from './components/CopacabanaSiqueiraCampos143AuctionPage';
import CopacabanaBaraoDeIpanema105AuctionPage from './components/CopacabanaBaraoDeIpanema105AuctionPage';
import CopacabanaRaulPompeia240AuctionPage from './components/CopacabanaRaulPompeia240AuctionPage';
import CentroNossaSenhoraFatima60AuctionPage from './components/CentroNossaSenhoraFatima60AuctionPage';
import FlamengoPraiaDoFlamengo12AuctionPage from './components/FlamengoPraiaDoFlamengo12AuctionPage';
import FlamengoMarquesDeAbrantes16AuctionPage from './components/FlamengoMarquesDeAbrantes16AuctionPage';
import BotafogoAlvaroRamos405AuctionPage from './components/BotafogoAlvaroRamos405AuctionPage';
import BotafogoLauroMuller36Apto109AuctionPage from './components/BotafogoLauroMuller36Apto109AuctionPage';
import IpanemaViscondePiraja188Apto602AuctionPage from './components/IpanemaViscondePiraja188Apto602AuctionPage';
import IpanemaViscondePiraja82Loja103AuctionPage from './components/IpanemaViscondePiraja82Loja103AuctionPage';
import NiteroiDuqueEstrada169AuctionPage from './components/NiteroiDuqueEstrada169AuctionPage';
import IcaraiDominguesDeSa206AuctionPage from './components/IcaraiDominguesDeSa206AuctionPage';
import BotafogoGeneralGoesMonteiro8AuctionPage from './components/BotafogoGeneralGoesMonteiro8AuctionPage';
import LemeGustavoSampaio723AuctionPage from './components/LemeGustavoSampaio723AuctionPage';
import SaoConradoEstradaDasCanoas722AuctionPage from './components/SaoConradoEstradaDasCanoas722AuctionPage';
import BarraDaTijucaAfonsoDeTaunay631AuctionPage from './components/BarraDaTijucaAfonsoDeTaunay631AuctionPage';
import Laranjeiras336AuctionPage from './components/Laranjeiras336AuctionPage';
import LeblonGeneralUrquiza117AuctionPage from './components/LeblonGeneralUrquiza117AuctionPage';
import TijucaBaraoDeItapagipe417AuctionPage from './components/TijucaBaraoDeItapagipe417AuctionPage';
import JardimGuanabaraBrenoGuimaraes106AuctionPage from './components/JardimGuanabaraBrenoGuimaraes106AuctionPage';
import IpanemaVinicius71AuctionPage from './components/IpanemaVinicius71AuctionPage';
import CopacabanaSaFerreira188AuctionPage from './components/CopacabanaSaFerreira188AuctionPage';
import FlamengoRuiBarbosa408AuctionPage from './components/FlamengoRuiBarbosa408AuctionPage';
import GaveaMajorRubensVaz97AuctionPage from './components/GaveaMajorRubensVaz97AuctionPage';
import JardimBotanicoEuclidesFigueiredo91AuctionPage from './components/JardimBotanicoEuclidesFigueiredo91AuctionPage';
import BotafogoSaoClemente262AuctionPage from './components/BotafogoSaoClemente262AuctionPage';
import CopacabanaFranciscoSa38AuctionPage from './components/CopacabanaFranciscoSa38AuctionPage';
import BotafogoMunizBarreto525AuctionPage from './components/BotafogoMunizBarreto525AuctionPage';
import HumaitaDesembargadorBurle55AuctionPage from './components/HumaitaDesembargadorBurle55AuctionPage';
import LaranjeirasSenadorCorreia37AuctionPage from './components/LaranjeirasSenadorCorreia37AuctionPage';
import FlamengoPracaJoseDeAlencar5AuctionPage from './components/FlamengoPracaJoseDeAlencar5AuctionPage';
import CopacabanaFigueiredoMagalhaes286AuctionPage from './components/CopacabanaFigueiredoMagalhaes286AuctionPage';
import TijucaSaoMiguel335AuctionPage from './components/TijucaSaoMiguel335AuctionPage';
import LeblonCapitaoCesarDeAndrade168AuctionPage from './components/LeblonCapitaoCesarDeAndrade168AuctionPage';
import FlamengoCorreaDutra99AuctionPage from './components/FlamengoCorreaDutra99AuctionPage';
import CentroTrezeDeMaio47AuctionPage from './components/CentroTrezeDeMaio47AuctionPage';
import SEO from './components/SEO';
import ScrollReveal from './components/ScrollReveal';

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
          
          <Route path="/historia/" element={<HistoryPage onBack={navigateToHome} />} />
          <Route path="/servicos/" element={<ServicesPage onBack={navigateToHome} />} />
          <Route path="/equipe/" element={<TeamPage onBack={navigateToHome} />} />
          <Route path="/contato/" element={<ContactPage onBack={navigateToHome} />} />
          <Route path="/blog/" element={<BlogPage onBack={navigateToHome} />} />
          <Route path="/blog" element={<BlogPage onBack={navigateToHome} />} />
          <Route path="/blog/:slug/" element={<BlogPage onBack={navigateToHome} />} />
          <Route path="/blog/:slug" element={<BlogPage onBack={navigateToHome} />} />
          
          {/* Subpágina de leilão específico em Copacabana */}
          <Route path="/assessoria-leiloes-judiciais-imoveis-rio-de-janeiro/copacabana/apartamento/rua-ministro-viveiros-de-castro-32/" element={<CopacabanaAuctionPage />} />
          <Route path="/assessoria-leiloes-judiciais-imoveis-rio-de-janeiro/copacabana/apartamento/rua-ministro-viveiros-de-castro-32" element={<CopacabanaAuctionPage />} />

          <Route path="/assessoria-leiloes-judiciais-imoveis-rio-de-janeiro/copacabana/apartamento/avenida-atlantica-2376/" element={<AtlanticaAuctionPage />} />
          <Route path="/assessoria-leiloes-judiciais-imoveis-rio-de-janeiro/copacabana/apartamento/avenida-atlantica-2376" element={<AtlanticaAuctionPage />} />

          <Route path="/assessoria-leiloes-judiciais-imoveis-rio-de-janeiro/urca/casa/rua-marechal-cantuaria-75/" element={<UrcaAuctionPage />} />
          <Route path="/assessoria-leiloes-judiciais-imoveis-rio-de-janeiro/urca/casa/rua-marechal-cantuaria-75" element={<UrcaAuctionPage />} />

          <Route path="/assessoria-leiloes-judiciais-imoveis-rio-de-janeiro/copacabana/apartamento/avenida-prado-junior-298/" element={<PradoJuniorAuctionPage />} />
          <Route path="/assessoria-leiloes-judiciais-imoveis-rio-de-janeiro/copacabana/apartamento/avenida-prado-junior-298" element={<PradoJuniorAuctionPage />} />

          <Route path="/assessoria-leiloes-judiciais-imoveis-rio-de-janeiro/copacabana/apartamento/avenida-nossa-senhora-de-copacabana-1003/" element={<NossaSenhoraCopacabanaAuctionPage />} />
          <Route path="/assessoria-leiloes-judiciais-imoveis-rio-de-janeiro/copacabana/apartamento/avenida-nossa-senhora-de-copacabana-1003" element={<NossaSenhoraCopacabanaAuctionPage />} />

          <Route path="/assessoria-leiloes-judiciais-imoveis-rio-de-janeiro/catete/apartamento/rua-silveira-martins-140/" element={<SilveiraMartinsAuctionPage />} />
          <Route path="/assessoria-leiloes-judiciais-imoveis-rio-de-janeiro/catete/apartamento/rua-silveira-martins-140" element={<SilveiraMartinsAuctionPage />} />

          <Route path="/assessoria-leiloes-judiciais-imoveis-rio-de-janeiro/catete/apartamento/rua-silveira-martins-140-apto-503/" element={<SilveiraMartins503AuctionPage />} />
          <Route path="/assessoria-leiloes-judiciais-imoveis-rio-de-janeiro/catete/apartamento/rua-silveira-martins-140-apto-503" element={<SilveiraMartins503AuctionPage />} />

          <Route path="/assessoria-leiloes-judiciais-imoveis-rio-de-janeiro/botafogo/apartamento/rua-voluntarios-da-patria-381-apto-305/" element={<VoluntariosPatriaAuctionPage />} />
          <Route path="/assessoria-leiloes-judiciais-imoveis-rio-de-janeiro/botafogo/apartamento/rua-voluntarios-da-patria-381-apto-305" element={<VoluntariosPatriaAuctionPage />} />

          <Route path="/assessoria-leiloes-judiciais-imoveis-rio-de-janeiro/tijuca/apartamento/rua-haddock-lobo-191-apto-405/" element={<HaddockLoboAuctionPage />} />
          <Route path="/assessoria-leiloes-judiciais-imoveis-rio-de-janeiro/tijuca/apartamento/rua-haddock-lobo-191-apto-405" element={<HaddockLoboAuctionPage />} />

          <Route path="/assessoria-leiloes-judiciais-imoveis-rio-de-janeiro/leblon/apartamento/rua-general-urquiza-263/" element={<LeblonAuctionPage />} />
          <Route path="/assessoria-leiloes-judiciais-imoveis-rio-de-janeiro/leblon/apartamento/rua-general-urquiza-263" element={<LeblonAuctionPage />} />

          <Route path="/assessoria-leiloes-judiciais-imoveis-rio-de-janeiro/copacabana/apartamento/rua-siqueira-campos-43/" element={<SiqueiraCamposAuctionPage />} />
          <Route path="/assessoria-leiloes-judiciais-imoveis-rio-de-janeiro/copacabana/apartamento/rua-siqueira-campos-43" element={<SiqueiraCamposAuctionPage />} />

          <Route path="/assessoria-leiloes-judiciais-imoveis-rio-de-janeiro/botafogo/apartamento/rua-lauro-muller-36/" element={<LauroMullerAuctionPage />} />
          <Route path="/assessoria-leiloes-judiciais-imoveis-rio-de-janeiro/botafogo/apartamento/rua-lauro-muller-36" element={<LauroMullerAuctionPage />} />

          <Route path="/assessoria-leiloes-judiciais-imoveis-rio-de-janeiro/gavea/apartamento/rua-vice-governador-rubens-berardo-175/" element={<GaveaAuctionPage />} />
          <Route path="/assessoria-leiloes-judiciais-imoveis-rio-de-janeiro/gavea/apartamento/rua-vice-governador-rubens-berardo-175" element={<GaveaAuctionPage />} />

          <Route path="/assessoria-leiloes-judiciais-imoveis-rio-de-janeiro/gavea/apartamento/rua-marques-de-sao-vicente-86-apto-104/" element={<GaveaMarquesSaoVicente86AuctionPage />} />
          <Route path="/assessoria-leiloes-judiciais-imoveis-rio-de-janeiro/gavea/apartamento/rua-marques-de-sao-vicente-86-apto-104" element={<GaveaMarquesSaoVicente86AuctionPage />} />
          <Route path="/assessoria-leiloes-judiciais-imoveis-rio-de-janeiro/gavea/apartamento/rua-marques-de-sao-vicente-86/" element={<GaveaMarquesSaoVicente86AuctionPage />} />
          <Route path="/assessoria-leiloes-judiciais-imoveis-rio-de-janeiro/gavea/apartamento/rua-marques-de-sao-vicente-86" element={<GaveaMarquesSaoVicente86AuctionPage />} />

          <Route path="/assessoria-leiloes-judiciais-imoveis-rio-de-janeiro/jardim-botanico/apartamento/rua-engenheiro-pena-chaves-36-apto-402/" element={<JardimBotanicoPenaChaves36AuctionPage />} />
          <Route path="/assessoria-leiloes-judiciais-imoveis-rio-de-janeiro/jardim-botanico/apartamento/rua-engenheiro-pena-chaves-36-apto-402" element={<JardimBotanicoPenaChaves36AuctionPage />} />
          <Route path="/assessoria-leiloes-judiciais-imoveis-rio-de-janeiro/jardim-botanico/apartamento/rua-engenheiro-pena-chaves-36/" element={<JardimBotanicoPenaChaves36AuctionPage />} />
          <Route path="/assessoria-leiloes-judiciais-imoveis-rio-de-janeiro/jardim-botanico/apartamento/rua-engenheiro-pena-chaves-36" element={<JardimBotanicoPenaChaves36AuctionPage />} />

          <Route path="/assessoria-leiloes-judiciais-imoveis-rio-de-janeiro/gloria/apartamento/rua-santo-amaro-172-apto-205/" element={<GloriaSantoAmaro172AuctionPage />} />
          <Route path="/assessoria-leiloes-judiciais-imoveis-rio-de-janeiro/gloria/apartamento/rua-santo-amaro-172-apto-205" element={<GloriaSantoAmaro172AuctionPage />} />
          <Route path="/assessoria-leiloes-judiciais-imoveis-rio-de-janeiro/gloria/apartamento/rua-santo-amaro-172/" element={<GloriaSantoAmaro172AuctionPage />} />
          <Route path="/assessoria-leiloes-judiciais-imoveis-rio-de-janeiro/gloria/apartamento/rua-santo-amaro-172" element={<GloriaSantoAmaro172AuctionPage />} />

          <Route path="/assessoria-leiloes-judiciais-imoveis-rio-de-janeiro/catete/apartamento/rua-andrade-pertence-28-apto-704/" element={<CateteAndradePertence28AuctionPage />} />
          <Route path="/assessoria-leiloes-judiciais-imoveis-rio-de-janeiro/catete/apartamento/rua-andrade-pertence-28-apto-704" element={<CateteAndradePertence28AuctionPage />} />
          <Route path="/assessoria-leiloes-judiciais-imoveis-rio-de-janeiro/catete/apartamento/rua-andrade-pertence-28/" element={<CateteAndradePertence28AuctionPage />} />
          <Route path="/assessoria-leiloes-judiciais-imoveis-rio-de-janeiro/catete/apartamento/rua-andrade-pertence-28" element={<CateteAndradePertence28AuctionPage />} />

          <Route path="/assessoria-leiloes-judiciais-imoveis-rio-de-janeiro/copacabana/apartamento/avenida-princesa-isabel-134-apto-801/" element={<CopacabanaPrincesaIsabel134AuctionPage />} />
          <Route path="/assessoria-leiloes-judiciais-imoveis-rio-de-janeiro/copacabana/apartamento/avenida-princesa-isabel-134-apto-801" element={<CopacabanaPrincesaIsabel134AuctionPage />} />
          <Route path="/assessoria-leiloes-judiciais-imoveis-rio-de-janeiro/copacabana/apartamento/avenida-princesa-isabel-134/" element={<CopacabanaPrincesaIsabel134AuctionPage />} />
          <Route path="/assessoria-leiloes-judiciais-imoveis-rio-de-janeiro/copacabana/apartamento/avenida-princesa-isabel-134" element={<CopacabanaPrincesaIsabel134AuctionPage />} />

          <Route path="/assessoria-leiloes-judiciais-imoveis-rio-de-janeiro/leblon/apartamento/rua-professor-saboya-ribeiro-60-apto-104/" element={<LeblonSaboyaRibeiro60AuctionPage />} />
          <Route path="/assessoria-leiloes-judiciais-imoveis-rio-de-janeiro/leblon/apartamento/rua-professor-saboya-ribeiro-60-apto-104" element={<LeblonSaboyaRibeiro60AuctionPage />} />
          <Route path="/assessoria-leiloes-judiciais-imoveis-rio-de-janeiro/leblon/apartamento/rua-professor-saboya-ribeiro-60/" element={<LeblonSaboyaRibeiro60AuctionPage />} />
          <Route path="/assessoria-leiloes-judiciais-imoveis-rio-de-janeiro/leblon/apartamento/rua-professor-saboya-ribeiro-60" element={<LeblonSaboyaRibeiro60AuctionPage />} />

          <Route path="/assessoria-leiloes-judiciais-imoveis-rio-de-janeiro/icarai/apartamento/avenida-jornalista-alberto-francisco-torres-237-apto-1004/" element={<IcaraiAlbertoTorres237AuctionPage />} />
          <Route path="/assessoria-leiloes-judiciais-imoveis-rio-de-janeiro/icarai/apartamento/avenida-jornalista-alberto-francisco-torres-237-apto-1004" element={<IcaraiAlbertoTorres237AuctionPage />} />
          <Route path="/assessoria-leiloes-judiciais-imoveis-rio-de-janeiro/icarai/apartamento/avenida-jornalista-alberto-francisco-torres-237/" element={<IcaraiAlbertoTorres237AuctionPage />} />
          <Route path="/assessoria-leiloes-judiciais-imoveis-rio-de-janeiro/icarai/apartamento/avenida-jornalista-alberto-francisco-torres-237" element={<IcaraiAlbertoTorres237AuctionPage />} />
          <Route path="/assessoria-leiloes-judiciais-imoveis-rio-de-janeiro/niteroi-icarai/apartamento/avenida-jornalista-alberto-francisco-torres-237-apto-1004/" element={<IcaraiAlbertoTorres237AuctionPage />} />
          <Route path="/assessoria-leiloes-judiciais-imoveis-rio-de-janeiro/niteroi-icarai/apartamento/avenida-jornalista-alberto-francisco-torres-237-apto-1004" element={<IcaraiAlbertoTorres237AuctionPage />} />

          <Route path="/assessoria-leiloes-judiciais-imoveis-rio-de-janeiro/flamengo/apartamento/rua-almirante-tamandare-21-apto-1101/" element={<FlamengoAlmiranteTamandare21AuctionPage />} />
          <Route path="/assessoria-leiloes-judiciais-imoveis-rio-de-janeiro/flamengo/apartamento/rua-almirante-tamandare-21-apto-1101" element={<FlamengoAlmiranteTamandare21AuctionPage />} />
          <Route path="/assessoria-leiloes-judiciais-imoveis-rio-de-janeiro/flamengo/apartamento/rua-almirante-tamandare-21/" element={<FlamengoAlmiranteTamandare21AuctionPage />} />
          <Route path="/assessoria-leiloes-judiciais-imoveis-rio-de-janeiro/flamengo/apartamento/rua-almirante-tamandare-21" element={<FlamengoAlmiranteTamandare21AuctionPage />} />

          <Route path="/assessoria-leiloes-judiciais-imoveis-rio-de-janeiro/botafogo/apartamento/praia-de-botafogo-356/" element={<PraiaBotafogo356AuctionPage />} />
          <Route path="/assessoria-leiloes-judiciais-imoveis-rio-de-janeiro/botafogo/apartamento/praia-de-botafogo-356" element={<PraiaBotafogo356AuctionPage />} />

          <Route path="/assessoria-leiloes-judiciais-imoveis-rio-de-janeiro/santa-teresa/apartamento/rua-costa-bastos-8/" element={<SantaTeresaCostaBastos8AuctionPage />} />
          <Route path="/assessoria-leiloes-judiciais-imoveis-rio-de-janeiro/santa-teresa/apartamento/rua-costa-bastos-8" element={<SantaTeresaCostaBastos8AuctionPage />} />

          <Route path="/assessoria-leiloes-judiciais-imoveis-rio-de-janeiro/santa-teresa/apartamento/rua-francisco-muratori-30-apto-301/" element={<SantaTeresaFranciscoMuratori30AuctionPage />} />
          <Route path="/assessoria-leiloes-judiciais-imoveis-rio-de-janeiro/santa-teresa/apartamento/rua-francisco-muratori-30-apto-301" element={<SantaTeresaFranciscoMuratori30AuctionPage />} />
          <Route path="/assessoria-leiloes-judiciais-imoveis-rio-de-janeiro/santa-teresa/apartamento/rua-francisco-muratori-30/" element={<SantaTeresaFranciscoMuratori30AuctionPage />} />
          <Route path="/assessoria-leiloes-judiciais-imoveis-rio-de-janeiro/santa-teresa/apartamento/rua-francisco-muratori-30" element={<SantaTeresaFranciscoMuratori30AuctionPage />} />
          <Route path="/assessoria-leiloes-judiciais-imoveis-rio-de-janeiro/santa-teresa/apartamento/francisco-muratori-30-apto-301/" element={<SantaTeresaFranciscoMuratori30AuctionPage />} />
          <Route path="/assessoria-leiloes-judiciais-imoveis-rio-de-janeiro/santa-teresa/apartamento/francisco-muratori-30-apto-301" element={<SantaTeresaFranciscoMuratori30AuctionPage />} />

          <Route path="/assessoria-leiloes-judiciais-imoveis-rio-de-janeiro/centro/apartamento/rua-riachuelo-220/" element={<CentroRiachuelo220AuctionPage />} />
          <Route path="/assessoria-leiloes-judiciais-imoveis-rio-de-janeiro/centro/apartamento/rua-riachuelo-220" element={<CentroRiachuelo220AuctionPage />} />

          <Route path="/assessoria-leiloes-judiciais-imoveis-rio-de-janeiro/centro/apartamento/avenida-gomes-freire-740-apto-202/" element={<CentroGomesFreire740AuctionPage />} />
          <Route path="/assessoria-leiloes-judiciais-imoveis-rio-de-janeiro/centro/apartamento/avenida-gomes-freire-740-apto-202" element={<CentroGomesFreire740AuctionPage />} />
          <Route path="/assessoria-leiloes-judiciais-imoveis-rio-de-janeiro/centro/apartamento/avenida-gomes-freire-740/" element={<CentroGomesFreire740AuctionPage />} />
          <Route path="/assessoria-leiloes-judiciais-imoveis-rio-de-janeiro/centro/apartamento/avenida-gomes-freire-740" element={<CentroGomesFreire740AuctionPage />} />
          <Route path="/assessoria-leiloes-judiciais-imoveis-rio-de-janeiro/centro/apartamento/av-gomes-freire-740-apto-202/" element={<CentroGomesFreire740AuctionPage />} />
          <Route path="/assessoria-leiloes-judiciais-imoveis-rio-de-janeiro/centro/apartamento/av-gomes-freire-740-apto-202" element={<CentroGomesFreire740AuctionPage />} />
          <Route path="/assessoria-leiloes-judiciais-imoveis-rio-de-janeiro/centro/apartamento/gomes-freire-740-apto-202/" element={<CentroGomesFreire740AuctionPage />} />
          <Route path="/assessoria-leiloes-judiciais-imoveis-rio-de-janeiro/centro/apartamento/gomes-freire-740-apto-202" element={<CentroGomesFreire740AuctionPage />} />

          <Route path="/assessoria-leiloes-judiciais-imoveis-rio-de-janeiro/copacabana/apartamento/rua-barata-ribeiro-54-apto-301/" element={<CopacabanaBarataRibeiro54AuctionPage />} />
          <Route path="/assessoria-leiloes-judiciais-imoveis-rio-de-janeiro/copacabana/apartamento/rua-barata-ribeiro-54-apto-301" element={<CopacabanaBarataRibeiro54AuctionPage />} />
          <Route path="/assessoria-leiloes-judiciais-imoveis-rio-de-janeiro/copacabana/apartamento/rua-barata-ribeiro-54/" element={<CopacabanaBarataRibeiro54AuctionPage />} />
          <Route path="/assessoria-leiloes-judiciais-imoveis-rio-de-janeiro/copacabana/apartamento/rua-barata-ribeiro-54" element={<CopacabanaBarataRibeiro54AuctionPage />} />
          <Route path="/assessoria-leiloes-judiciais-imoveis-rio-de-janeiro/copacabana/apartamento/barata-ribeiro-54-apto-301/" element={<CopacabanaBarataRibeiro54AuctionPage />} />
          <Route path="/assessoria-leiloes-judiciais-imoveis-rio-de-janeiro/copacabana/apartamento/barata-ribeiro-54-apto-301" element={<CopacabanaBarataRibeiro54AuctionPage />} />

          <Route path="/assessoria-leiloes-judiciais-imoveis-rio-de-janeiro/copacabana/apartamento/rua-barata-ribeiro-105-apto-801/" element={<CopacabanaBarataRibeiro105AuctionPage />} />
          <Route path="/assessoria-leiloes-judiciais-imoveis-rio-de-janeiro/copacabana/apartamento/rua-barata-ribeiro-105-apto-801" element={<CopacabanaBarataRibeiro105AuctionPage />} />
          <Route path="/assessoria-leiloes-judiciais-imoveis-rio-de-janeiro/copacabana/apartamento/rua-barata-ribeiro-105/" element={<CopacabanaBarataRibeiro105AuctionPage />} />
          <Route path="/assessoria-leiloes-judiciais-imoveis-rio-de-janeiro/copacabana/apartamento/rua-barata-ribeiro-105" element={<CopacabanaBarataRibeiro105AuctionPage />} />
          <Route path="/assessoria-leiloes-judiciais-imoveis-rio-de-janeiro/copacabana/apartamento/barata-ribeiro-105-apto-801/" element={<CopacabanaBarataRibeiro105AuctionPage />} />
          <Route path="/assessoria-leiloes-judiciais-imoveis-rio-de-janeiro/copacabana/apartamento/barata-ribeiro-105-apto-801" element={<CopacabanaBarataRibeiro105AuctionPage />} />

          <Route path="/assessoria-leiloes-judiciais-imoveis-rio-de-janeiro/copacabana/apartamento/avenida-atlantica-3806-apto-312/" element={<CopacabanaAtlantica3806AuctionPage />} />
          <Route path="/assessoria-leiloes-judiciais-imoveis-rio-de-janeiro/copacabana/apartamento/avenida-atlantica-3806-apto-312" element={<CopacabanaAtlantica3806AuctionPage />} />
          <Route path="/assessoria-leiloes-judiciais-imoveis-rio-de-janeiro/copacabana/apartamento/avenida-atlantica-3806/" element={<CopacabanaAtlantica3806AuctionPage />} />
          <Route path="/assessoria-leiloes-judiciais-imoveis-rio-de-janeiro/copacabana/apartamento/avenida-atlantica-3806" element={<CopacabanaAtlantica3806AuctionPage />} />

          <Route path="/assessoria-leiloes-judiciais-imoveis-rio-de-janeiro/copacabana/apartamento/rua-hilario-de-gouveia-132-apto-502/" element={<CopacabanaHilarioDeGouveia132AuctionPage />} />
          <Route path="/assessoria-leiloes-judiciais-imoveis-rio-de-janeiro/copacabana/apartamento/rua-hilario-de-gouveia-132-apto-502" element={<CopacabanaHilarioDeGouveia132AuctionPage />} />
          <Route path="/assessoria-leiloes-judiciais-imoveis-rio-de-janeiro/copacabana/apartamento/rua-hilario-de-gouveia-132/" element={<CopacabanaHilarioDeGouveia132AuctionPage />} />
          <Route path="/assessoria-leiloes-judiciais-imoveis-rio-de-janeiro/copacabana/apartamento/rua-hilario-de-gouveia-132" element={<CopacabanaHilarioDeGouveia132AuctionPage />} />

          <Route path="/assessoria-leiloes-judiciais-imoveis-rio-de-janeiro/copacabana/apartamento/avenida-nossa-senhora-de-copacabana-903-apto-301/" element={<CopacabanaNossaSenhora903AuctionPage />} />
          <Route path="/assessoria-leiloes-judiciais-imoveis-rio-de-janeiro/copacabana/apartamento/avenida-nossa-senhora-de-copacabana-903-apto-301" element={<CopacabanaNossaSenhora903AuctionPage />} />
          <Route path="/assessoria-leiloes-judiciais-imoveis-rio-de-janeiro/copacabana/apartamento/avenida-nossa-senhora-de-copacabana-903/" element={<CopacabanaNossaSenhora903AuctionPage />} />
          <Route path="/assessoria-leiloes-judiciais-imoveis-rio-de-janeiro/copacabana/apartamento/avenida-nossa-senhora-de-copacabana-903" element={<CopacabanaNossaSenhora903AuctionPage />} />

          <Route path="/assessoria-leiloes-judiciais-imoveis-rio-de-janeiro/copacabana/apartamento/rua-domingos-ferreira-10-apto-1002/" element={<CopacabanaDomingosFerreira10AuctionPage />} />
          <Route path="/assessoria-leiloes-judiciais-imoveis-rio-de-janeiro/copacabana/apartamento/rua-domingos-ferreira-10-apto-1002" element={<CopacabanaDomingosFerreira10AuctionPage />} />
          <Route path="/assessoria-leiloes-judiciais-imoveis-rio-de-janeiro/copacabana/apartamento/rua-domingos-ferreira-10/" element={<CopacabanaDomingosFerreira10AuctionPage />} />
          <Route path="/assessoria-leiloes-judiciais-imoveis-rio-de-janeiro/copacabana/apartamento/rua-domingos-ferreira-10" element={<CopacabanaDomingosFerreira10AuctionPage />} />

          <Route path="/assessoria-leiloes-judiciais-imoveis-rio-de-janeiro/copacabana/apartamento/rua-decio-vilares-265-apto-304/" element={<CopacabanaDecioVilares265AuctionPage />} />
          <Route path="/assessoria-leiloes-judiciais-imoveis-rio-de-janeiro/copacabana/apartamento/rua-decio-vilares-265-apto-304" element={<CopacabanaDecioVilares265AuctionPage />} />
          <Route path="/assessoria-leiloes-judiciais-imoveis-rio-de-janeiro/copacabana/apartamento/rua-decio-vilares-265/" element={<CopacabanaDecioVilares265AuctionPage />} />
          <Route path="/assessoria-leiloes-judiciais-imoveis-rio-de-janeiro/copacabana/apartamento/rua-decio-vilares-265" element={<CopacabanaDecioVilares265AuctionPage />} />

          <Route path="/assessoria-leiloes-judiciais-imoveis-rio-de-janeiro/tijuca/apartamento/rua-sao-francisco-xavier-90-apto-503/" element={<TijucaSaoFranciscoXavier90AuctionPage />} />
          <Route path="/assessoria-leiloes-judiciais-imoveis-rio-de-janeiro/tijuca/apartamento/rua-sao-francisco-xavier-90-apto-503" element={<TijucaSaoFranciscoXavier90AuctionPage />} />
          <Route path="/assessoria-leiloes-judiciais-imoveis-rio-de-janeiro/tijuca/apartamento/rua-sao-francisco-xavier-90/" element={<TijucaSaoFranciscoXavier90AuctionPage />} />
          <Route path="/assessoria-leiloes-judiciais-imoveis-rio-de-janeiro/tijuca/apartamento/rua-sao-francisco-xavier-90" element={<TijucaSaoFranciscoXavier90AuctionPage />} />

          <Route path="/assessoria-leiloes-judiciais-imoveis-rio-de-janeiro/tijuca/cobertura/rua-delgado-de-carvalho-75-cobertura-01/" element={<TijucaDelgadoCarvalho75AuctionPage />} />
          <Route path="/assessoria-leiloes-judiciais-imoveis-rio-de-janeiro/tijuca/cobertura/rua-delgado-de-carvalho-75-cobertura-01" element={<TijucaDelgadoCarvalho75AuctionPage />} />
          <Route path="/assessoria-leiloes-judiciais-imoveis-rio-de-janeiro/tijuca/cobertura/rua-delgado-de-carvalho-75/" element={<TijucaDelgadoCarvalho75AuctionPage />} />
          <Route path="/assessoria-leiloes-judiciais-imoveis-rio-de-janeiro/tijuca/cobertura/rua-delgado-de-carvalho-75" element={<TijucaDelgadoCarvalho75AuctionPage />} />

          <Route path="/assessoria-leiloes-judiciais-imoveis-rio-de-janeiro/copacabana/hotel/rua-tonelero-202/" element={<CopacabanaTonelero202AuctionPage />} />
          <Route path="/assessoria-leiloes-judiciais-imoveis-rio-de-janeiro/copacabana/hotel/rua-tonelero-202" element={<CopacabanaTonelero202AuctionPage />} />
          <Route path="/assessoria-leiloes-judiciais-imoveis-rio-de-janeiro/copacabana/predio-comercial/rua-tonelero-202/" element={<CopacabanaTonelero202AuctionPage />} />
          <Route path="/assessoria-leiloes-judiciais-imoveis-rio-de-janeiro/copacabana/predio-comercial/rua-tonelero-202" element={<CopacabanaTonelero202AuctionPage />} />

          <Route path="/assessoria-leiloes-judiciais-imoveis-rio-de-janeiro/copacabana/apartamento/rua-santa-clara-431-apto-704/" element={<CopacabanaSantaClara431AuctionPage />} />
          <Route path="/assessoria-leiloes-judiciais-imoveis-rio-de-janeiro/copacabana/apartamento/rua-santa-clara-431-apto-704" element={<CopacabanaSantaClara431AuctionPage />} />

          <Route path="/assessoria-leiloes-judiciais-imoveis-rio-de-janeiro/laranjeiras/apartamento/rua-das-laranjeiras-347/" element={<LaranjeirasAuctionPage />} />
          <Route path="/assessoria-leiloes-judiciais-imoveis-rio-de-janeiro/laranjeiras/apartamento/rua-das-laranjeiras-347" element={<LaranjeirasAuctionPage />} />
          <Route path="/assessoria-leiloes-judiciais-imoveis-rio-de-janeiro/laranjeiras/apartamento/rua-das-laranjeiras-347-407/" element={<LaranjeirasAuctionPage />} />
          <Route path="/assessoria-leiloes-judiciais-imoveis-rio-de-janeiro/laranjeiras/apartamento/rua-das-laranjeiras-347-407" element={<LaranjeirasAuctionPage />} />

          <Route path="/assessoria-leiloes-judiciais-imoveis-rio-de-janeiro/rio-comprido/apartamento/rua-haddock-lobo-117-apto-301/" element={<RioCompridoHaddockLobo117AuctionPage />} />
          <Route path="/assessoria-leiloes-judiciais-imoveis-rio-de-janeiro/rio-comprido/apartamento/rua-haddock-lobo-117-apto-301" element={<RioCompridoHaddockLobo117AuctionPage />} />
          <Route path="/assessoria-leiloes-judiciais-imoveis-rio-de-janeiro/rio-comprido/apartamento/rua-haddock-lobo-117/" element={<RioCompridoHaddockLobo117AuctionPage />} />
          <Route path="/assessoria-leiloes-judiciais-imoveis-rio-de-janeiro/rio-comprido/apartamento/rua-haddock-lobo-117" element={<RioCompridoHaddockLobo117AuctionPage />} />

          <Route path="/assessoria-leiloes-judiciais-imoveis-rio-de-janeiro/tijuca/apartamento/rua-uruguai-94-apto-104/" element={<TijucaUruguai94AuctionPage />} />
          <Route path="/assessoria-leiloes-judiciais-imoveis-rio-de-janeiro/tijuca/apartamento/rua-uruguai-94-apto-104" element={<TijucaUruguai94AuctionPage />} />
          <Route path="/assessoria-leiloes-judiciais-imoveis-rio-de-janeiro/tijuca/apartamento/rua-uruguai-94/" element={<TijucaUruguai94AuctionPage />} />
          <Route path="/assessoria-leiloes-judiciais-imoveis-rio-de-janeiro/tijuca/apartamento/rua-uruguai-94" element={<TijucaUruguai94AuctionPage />} />

          <Route path="/assessoria-leiloes-judiciais-imoveis-rio-de-janeiro/cosme-velho/cobertura/praca-sao-judas-tadeu-6-apto-601/" element={<CosmeVelhoSaoJudasTadeu6AuctionPage />} />
          <Route path="/assessoria-leiloes-judiciais-imoveis-rio-de-janeiro/cosme-velho/cobertura/praca-sao-judas-tadeu-6-apto-601" element={<CosmeVelhoSaoJudasTadeu6AuctionPage />} />
          <Route path="/assessoria-leiloes-judiciais-imoveis-rio-de-janeiro/cosme-velho/cobertura/praca-sao-judas-tadeu-6/" element={<CosmeVelhoSaoJudasTadeu6AuctionPage />} />
          <Route path="/assessoria-leiloes-judiciais-imoveis-rio-de-janeiro/cosme-velho/cobertura/praca-sao-judas-tadeu-6" element={<CosmeVelhoSaoJudasTadeu6AuctionPage />} />

          <Route path="/assessoria-leiloes-judiciais-imoveis-rio-de-janeiro/maracana/apartamento/rua-dona-zulmira-19-apto-101/" element={<MaracanaDonaZulmira19AuctionPage />} />
          <Route path="/assessoria-leiloes-judiciais-imoveis-rio-de-janeiro/maracana/apartamento/rua-dona-zulmira-19-apto-101" element={<MaracanaDonaZulmira19AuctionPage />} />
          <Route path="/assessoria-leiloes-judiciais-imoveis-rio-de-janeiro/maracana/apartamento/rua-dona-zulmira-19/" element={<MaracanaDonaZulmira19AuctionPage />} />
          <Route path="/assessoria-leiloes-judiciais-imoveis-rio-de-janeiro/maracana/apartamento/rua-dona-zulmira-19" element={<MaracanaDonaZulmira19AuctionPage />} />

          <Route path="/assessoria-leiloes-judiciais-imoveis-rio-de-janeiro/copacabana/cobertura/rua-silva-castro-44-apto-1001/" element={<CopacabanaSilvaCastro44AuctionPage />} />
          <Route path="/assessoria-leiloes-judiciais-imoveis-rio-de-janeiro/copacabana/cobertura/rua-silva-castro-44-apto-1001" element={<CopacabanaSilvaCastro44AuctionPage />} />
          <Route path="/assessoria-leiloes-judiciais-imoveis-rio-de-janeiro/copacabana/cobertura/rua-silva-castro-44/" element={<CopacabanaSilvaCastro44AuctionPage />} />
          <Route path="/assessoria-leiloes-judiciais-imoveis-rio-de-janeiro/copacabana/apartamento/avenida-nossa-senhora-de-copacabana-314-apto-1101/" element={<CopacabanaNossaSenhoraCopacabana314AuctionPage />} />
          <Route path="/assessoria-leiloes-judiciais-imoveis-rio-de-janeiro/copacabana/apartamento/avenida-nossa-senhora-de-copacabana-314-apto-1101" element={<CopacabanaNossaSenhoraCopacabana314AuctionPage />} />
          <Route path="/assessoria-leiloes-judiciais-imoveis-rio-de-janeiro/copacabana/apartamento/avenida-nossa-senhora-de-copacabana-314/" element={<CopacabanaNossaSenhoraCopacabana314AuctionPage />} />
          <Route path="/assessoria-leiloes-judiciais-imoveis-rio-de-janeiro/copacabana/apartamento/avenida-nossa-senhora-de-copacabana-314" element={<CopacabanaNossaSenhoraCopacabana314AuctionPage />} />

          <Route path="/assessoria-leiloes-judiciais-imoveis-rio-de-janeiro/copacabana/apartamento/rua-marechal-mascarenhas-de-moraes-124-apto-102/" element={<CopacabanaMascarenhasMorais124AuctionPage />} />
          <Route path="/assessoria-leiloes-judiciais-imoveis-rio-de-janeiro/copacabana/apartamento/rua-marechal-mascarenhas-de-moraes-124-apto-102" element={<CopacabanaMascarenhasMorais124AuctionPage />} />
          <Route path="/assessoria-leiloes-judiciais-imoveis-rio-de-janeiro/copacabana/apartamento/rua-marechal-mascarenhas-de-moraes-124/" element={<CopacabanaMascarenhasMorais124AuctionPage />} />
          <Route path="/assessoria-leiloes-judiciais-imoveis-rio-de-janeiro/copacabana/apartamento/rua-marechal-mascarenhas-de-moraes-124" element={<CopacabanaMascarenhasMorais124AuctionPage />} />
          <Route path="/assessoria-leiloes-judiciais-imoveis-rio-de-janeiro/copacabana/apartamento/rua-marechal-mascarenhas-de-morais-124-apto-102/" element={<CopacabanaMascarenhasMorais124AuctionPage />} />
          <Route path="/assessoria-leiloes-judiciais-imoveis-rio-de-janeiro/copacabana/apartamento/rua-marechal-mascarenhas-de-morais-124-apto-102" element={<CopacabanaMascarenhasMorais124AuctionPage />} />

          <Route path="/assessoria-leiloes-judiciais-imoveis-rio-de-janeiro/copacabana/apartamento/rua-marechal-mascarenhas-de-morais-190-apto-703/" element={<CopacabanaMascarenhasMorais190AuctionPage />} />
          <Route path="/assessoria-leiloes-judiciais-imoveis-rio-de-janeiro/copacabana/apartamento/rua-marechal-mascarenhas-de-morais-190-apto-703" element={<CopacabanaMascarenhasMorais190AuctionPage />} />
          <Route path="/assessoria-leiloes-judiciais-imoveis-rio-de-janeiro/copacabana/apartamento/rua-marechal-mascarenhas-de-morais-190/" element={<CopacabanaMascarenhasMorais190AuctionPage />} />
          <Route path="/assessoria-leiloes-judiciais-imoveis-rio-de-janeiro/copacabana/apartamento/rua-marechal-mascarenhas-de-morais-190" element={<CopacabanaMascarenhasMorais190AuctionPage />} />

          <Route path="/assessoria-leiloes-judiciais-imoveis-rio-de-janeiro/santa-teresa/pousada-casarao/rua-joaquim-murtinho-587/" element={<SantaTeresaJoaquimMurtinho587AuctionPage />} />
          <Route path="/assessoria-leiloes-judiciais-imoveis-rio-de-janeiro/santa-teresa/pousada-casarao/rua-joaquim-murtinho-587" element={<SantaTeresaJoaquimMurtinho587AuctionPage />} />
          <Route path="/assessoria-leiloes-judiciais-imoveis-rio-de-janeiro/santa-teresa/casarao/rua-joaquim-murtinho-587/" element={<SantaTeresaJoaquimMurtinho587AuctionPage />} />
          <Route path="/assessoria-leiloes-judiciais-imoveis-rio-de-janeiro/santa-teresa/casarao/rua-joaquim-murtinho-587" element={<SantaTeresaJoaquimMurtinho587AuctionPage />} />

          <Route path="/assessoria-leiloes-judiciais-imoveis-rio-de-janeiro/santa-teresa/casa/rua-julio-otoni-254/" element={<SantaTeresaJulioOtoni254AuctionPage />} />
          <Route path="/assessoria-leiloes-judiciais-imoveis-rio-de-janeiro/santa-teresa/casa/rua-julio-otoni-254" element={<SantaTeresaJulioOtoni254AuctionPage />} />
          <Route path="/assessoria-leiloes-judiciais-imoveis-rio-de-janeiro/santa-teresa/imovel-residencial/rua-julio-otoni-254/" element={<SantaTeresaJulioOtoni254AuctionPage />} />
          <Route path="/assessoria-leiloes-judiciais-imoveis-rio-de-janeiro/santa-teresa/imovel-residencial/rua-julio-otoni-254" element={<SantaTeresaJulioOtoni254AuctionPage />} />

          <Route path="/assessoria-leiloes-judiciais-imoveis-rio-de-janeiro/flamengo/apartamento/rua-honorio-de-barros-23-apto-601/" element={<FlamengoHonorioDeBarros23AuctionPage />} />
          <Route path="/assessoria-leiloes-judiciais-imoveis-rio-de-janeiro/flamengo/apartamento/rua-honorio-de-barros-23-apto-601" element={<FlamengoHonorioDeBarros23AuctionPage />} />
          <Route path="/assessoria-leiloes-judiciais-imoveis-rio-de-janeiro/flamengo/apartamento/rua-honorio-de-barros-23/" element={<FlamengoHonorioDeBarros23AuctionPage />} />
          <Route path="/assessoria-leiloes-judiciais-imoveis-rio-de-janeiro/flamengo/apartamento/rua-honorio-de-barros-23" element={<FlamengoHonorioDeBarros23AuctionPage />} />

          <Route path="/assessoria-leiloes-judiciais-imoveis-rio-de-janeiro/flamengo/apartamento/praia-do-flamengo-284-apto-301/" element={<FlamengoPraiaDoFlamengo284AuctionPage />} />
          <Route path="/assessoria-leiloes-judiciais-imoveis-rio-de-janeiro/flamengo/apartamento/praia-do-flamengo-284-apto-301" element={<FlamengoPraiaDoFlamengo284AuctionPage />} />
          <Route path="/assessoria-leiloes-judiciais-imoveis-rio-de-janeiro/flamengo/apartamento/praia-do-flamengo-284/" element={<FlamengoPraiaDoFlamengo284AuctionPage />} />
          <Route path="/assessoria-leiloes-judiciais-imoveis-rio-de-janeiro/flamengo/apartamento/praia-do-flamengo-284" element={<FlamengoPraiaDoFlamengo284AuctionPage />} />

          <Route path="/assessoria-leiloes-judiciais-imoveis-rio-de-janeiro/flamengo/apartamento/praia-do-flamengo-12-apto-306/" element={<FlamengoPraiaDoFlamengo12AuctionPage />} />
          <Route path="/assessoria-leiloes-judiciais-imoveis-rio-de-janeiro/flamengo/apartamento/praia-do-flamengo-12-apto-306" element={<FlamengoPraiaDoFlamengo12AuctionPage />} />
          <Route path="/assessoria-leiloes-judiciais-imoveis-rio-de-janeiro/flamengo/apartamento/praia-do-flamengo-12/" element={<FlamengoPraiaDoFlamengo12AuctionPage />} />
          <Route path="/assessoria-leiloes-judiciais-imoveis-rio-de-janeiro/flamengo/apartamento/praia-do-flamengo-12" element={<FlamengoPraiaDoFlamengo12AuctionPage />} />

          <Route path="/assessoria-leiloes-judiciais-imoveis-rio-de-janeiro/flamengo/apartamento/rua-marques-de-abrantes-16-apto-203/" element={<FlamengoMarquesDeAbrantes16AuctionPage />} />
          <Route path="/assessoria-leiloes-judiciais-imoveis-rio-de-janeiro/flamengo/apartamento/rua-marques-de-abrantes-16-apto-203" element={<FlamengoMarquesDeAbrantes16AuctionPage />} />
          <Route path="/assessoria-leiloes-judiciais-imoveis-rio-de-janeiro/flamengo/apartamento/rua-marques-de-abrantes-16/" element={<FlamengoMarquesDeAbrantes16AuctionPage />} />
          <Route path="/assessoria-leiloes-judiciais-imoveis-rio-de-janeiro/flamengo/apartamento/rua-marques-de-abrantes-16" element={<FlamengoMarquesDeAbrantes16AuctionPage />} />

          <Route path="/assessoria-leiloes-judiciais-imoveis-rio-de-janeiro/ipanema/loja/rua-visconde-de-piraja-82-loja-103/" element={<IpanemaViscondePiraja82Loja103AuctionPage />} />
          <Route path="/assessoria-leiloes-judiciais-imoveis-rio-de-janeiro/ipanema/loja/rua-visconde-de-piraja-82-loja-103" element={<IpanemaViscondePiraja82Loja103AuctionPage />} />
          <Route path="/assessoria-leiloes-judiciais-imoveis-rio-de-janeiro/ipanema/loja/rua-visconde-de-piraja-82/" element={<IpanemaViscondePiraja82Loja103AuctionPage />} />
          <Route path="/assessoria-leiloes-judiciais-imoveis-rio-de-janeiro/ipanema/loja/rua-visconde-de-piraja-82" element={<IpanemaViscondePiraja82Loja103AuctionPage />} />
          <Route path="/assessoria-leiloes-judiciais-imoveis-rio-de-janeiro/ipanema/apartamento/rua-visconde-de-piraja-82-loja-103/" element={<IpanemaViscondePiraja82Loja103AuctionPage />} />
          <Route path="/assessoria-leiloes-judiciais-imoveis-rio-de-janeiro/ipanema/apartamento/rua-visconde-de-piraja-82-loja-103" element={<IpanemaViscondePiraja82Loja103AuctionPage />} />
          <Route path="/assessoria-leiloes-judiciais-imoveis-rio-de-janeiro/ipanema/apartamento/rua-visconde-de-piraja-82/" element={<IpanemaViscondePiraja82Loja103AuctionPage />} />
          <Route path="/assessoria-leiloes-judiciais-imoveis-rio-de-janeiro/ipanema/apartamento/rua-visconde-de-piraja-82" element={<IpanemaViscondePiraja82Loja103AuctionPage />} />
          <Route path="/assessoria-leiloes-judiciais-imoveis-rio-de-janeiro/ipanema/imovel/rua-visconde-de-piraja-82-loja-103/" element={<IpanemaViscondePiraja82Loja103AuctionPage />} />
          <Route path="/assessoria-leiloes-judiciais-imoveis-rio-de-janeiro/ipanema/imovel/rua-visconde-de-piraja-82-loja-103" element={<IpanemaViscondePiraja82Loja103AuctionPage />} />

          <Route path="/assessoria-leiloes-judiciais-imoveis-rio-de-janeiro/ipanema/apartamento/rua-visconde-de-piraja-188-apto-602/" element={<IpanemaViscondePiraja188Apto602AuctionPage />} />
          <Route path="/assessoria-leiloes-judiciais-imoveis-rio-de-janeiro/ipanema/apartamento/rua-visconde-de-piraja-188-apto-602" element={<IpanemaViscondePiraja188Apto602AuctionPage />} />
          <Route path="/assessoria-leiloes-judiciais-imoveis-rio-de-janeiro/ipanema/apartamento/rua-visconde-de-piraja-188/" element={<IpanemaViscondePiraja188Apto602AuctionPage />} />
          <Route path="/assessoria-leiloes-judiciais-imoveis-rio-de-janeiro/ipanema/apartamento/rua-visconde-de-piraja-188" element={<IpanemaViscondePiraja188Apto602AuctionPage />} />

          <Route path="/assessoria-leiloes-judiciais-imoveis-rio-de-janeiro/botafogo/apartamento/rua-lauro-muller-36-apto-109/" element={<BotafogoLauroMuller36Apto109AuctionPage />} />
          <Route path="/assessoria-leiloes-judiciais-imoveis-rio-de-janeiro/botafogo/apartamento/rua-lauro-muller-36-apto-109" element={<BotafogoLauroMuller36Apto109AuctionPage />} />

          <Route path="/assessoria-leiloes-judiciais-imoveis-rio-de-janeiro/botafogo/apartamento/rua-alvaro-ramos-405-bloco-1-apto-1804/" element={<BotafogoAlvaroRamos405AuctionPage />} />
          <Route path="/assessoria-leiloes-judiciais-imoveis-rio-de-janeiro/botafogo/apartamento/rua-alvaro-ramos-405-bloco-1-apto-1804" element={<BotafogoAlvaroRamos405AuctionPage />} />
          <Route path="/assessoria-leiloes-judiciais-imoveis-rio-de-janeiro/botafogo/apartamento/rua-alvaro-ramos-405/" element={<BotafogoAlvaroRamos405AuctionPage />} />
          <Route path="/assessoria-leiloes-judiciais-imoveis-rio-de-janeiro/botafogo/apartamento/rua-alvaro-ramos-405" element={<BotafogoAlvaroRamos405AuctionPage />} />

          <Route path="/assessoria-leiloes-judiciais-imoveis-rio-de-janeiro/barra-da-tijuca/apartamento/avenida-jornalista-ricardo-marinho-300-apto-312/" element={<BarraRicardoMarinho300AuctionPage />} />
          <Route path="/assessoria-leiloes-judiciais-imoveis-rio-de-janeiro/barra-da-tijuca/apartamento/avenida-jornalista-ricardo-marinho-300-apto-312" element={<BarraRicardoMarinho300AuctionPage />} />
          <Route path="/assessoria-leiloes-judiciais-imoveis-rio-de-janeiro/barra-da-tijuca/apartamento/avenida-jornalista-ricardo-marinho-300/" element={<BarraRicardoMarinho300AuctionPage />} />
          <Route path="/assessoria-leiloes-judiciais-imoveis-rio-de-janeiro/barra-da-tijuca/apartamento/avenida-jornalista-ricardo-marinho-300" element={<BarraRicardoMarinho300AuctionPage />} />

          <Route path="/assessoria-leiloes-judiciais-imoveis-rio-de-janeiro/botafogo/apartamento/rua-lauro-muller-26-apto-1001/" element={<BotafogoLauroMuller26AuctionPage />} />
          <Route path="/assessoria-leiloes-judiciais-imoveis-rio-de-janeiro/botafogo/apartamento/rua-lauro-muller-26-apto-1001" element={<BotafogoLauroMuller26AuctionPage />} />
          <Route path="/assessoria-leiloes-judiciais-imoveis-rio-de-janeiro/botafogo/apartamento/rua-lauro-muller-26/" element={<BotafogoLauroMuller26AuctionPage />} />
          <Route path="/assessoria-leiloes-judiciais-imoveis-rio-de-janeiro/botafogo/apartamento/rua-lauro-muller-26" element={<BotafogoLauroMuller26AuctionPage />} />

          <Route path="/assessoria-leiloes-judiciais-imoveis-rio-de-janeiro/rio-comprido/apartamento/avenida-presidente-vargas-3555-bloco-e-apto-403/" element={<RioCompridoPresidenteVargas3555AuctionPage />} />
          <Route path="/assessoria-leiloes-judiciais-imoveis-rio-de-janeiro/rio-comprido/apartamento/avenida-presidente-vargas-3555-bloco-e-apto-403" element={<RioCompridoPresidenteVargas3555AuctionPage />} />
          <Route path="/assessoria-leiloes-judiciais-imoveis-rio-de-janeiro/rio-comprido/apartamento/avenida-presidente-vargas-3555/" element={<RioCompridoPresidenteVargas3555AuctionPage />} />
          <Route path="/assessoria-leiloes-judiciais-imoveis-rio-de-janeiro/rio-comprido/apartamento/avenida-presidente-vargas-3555" element={<RioCompridoPresidenteVargas3555AuctionPage />} />

          <Route path="/assessoria-leiloes-judiciais-imoveis-rio-de-janeiro/maracana/apartamento/avenida-maracana-480-apto-902/" element={<MaracanaAvenidaMaracana480AuctionPage />} />
          <Route path="/assessoria-leiloes-judiciais-imoveis-rio-de-janeiro/maracana/apartamento/avenida-maracana-480-apto-902" element={<MaracanaAvenidaMaracana480AuctionPage />} />
          <Route path="/assessoria-leiloes-judiciais-imoveis-rio-de-janeiro/maracana/apartamento/avenida-maracana-480/" element={<MaracanaAvenidaMaracana480AuctionPage />} />
          <Route path="/assessoria-leiloes-judiciais-imoveis-rio-de-janeiro/maracana/apartamento/avenida-maracana-480" element={<MaracanaAvenidaMaracana480AuctionPage />} />

          <Route path="/assessoria-leiloes-judiciais-imoveis-rio-de-janeiro/urca/apartamento/avenida-portugal-584-apto-501/" element={<UrcaPortugal584AuctionPage />} />
          <Route path="/assessoria-leiloes-judiciais-imoveis-rio-de-janeiro/urca/apartamento/avenida-portugal-584-apto-501" element={<UrcaPortugal584AuctionPage />} />
          <Route path="/assessoria-leiloes-judiciais-imoveis-rio-de-janeiro/urca/apartamento/avenida-portugal-584/" element={<UrcaPortugal584AuctionPage />} />
          <Route path="/assessoria-leiloes-judiciais-imoveis-rio-de-janeiro/urca/apartamento/avenida-portugal-584" element={<UrcaPortugal584AuctionPage />} />

          <Route path="/assessoria-leiloes-judiciais-imoveis-rio-de-janeiro/centro/apartamento/rua-leandro-martins-22-apto-620/" element={<CentroLeandroMartins22AuctionPage />} />
          <Route path="/assessoria-leiloes-judiciais-imoveis-rio-de-janeiro/centro/apartamento/rua-leandro-martins-22-apto-620" element={<CentroLeandroMartins22AuctionPage />} />
          <Route path="/assessoria-leiloes-judiciais-imoveis-rio-de-janeiro/centro/apartamento/rua-leandro-martins-22/" element={<CentroLeandroMartins22AuctionPage />} />
          <Route path="/assessoria-leiloes-judiciais-imoveis-rio-de-janeiro/centro/apartamento/rua-leandro-martins-22" element={<CentroLeandroMartins22AuctionPage />} />

          <Route path="/assessoria-leiloes-judiciais-imoveis-rio-de-janeiro/botafogo/apartamento/rua-da-passagem-159-apto-803/" element={<BotafogoPassagem159AuctionPage />} />
          <Route path="/assessoria-leiloes-judiciais-imoveis-rio-de-janeiro/botafogo/apartamento/rua-da-passagem-159-apto-803" element={<BotafogoPassagem159AuctionPage />} />
          <Route path="/assessoria-leiloes-judiciais-imoveis-rio-de-janeiro/botafogo/apartamento/rua-da-passagem-159/" element={<BotafogoPassagem159AuctionPage />} />
          <Route path="/assessoria-leiloes-judiciais-imoveis-rio-de-janeiro/botafogo/apartamento/rua-da-passagem-159" element={<BotafogoPassagem159AuctionPage />} />

          <Route path="/assessoria-leiloes-judiciais-imoveis-rio-de-janeiro/maracana/apartamento/rua-morais-e-silva-51-apto-1401/" element={<MaracanaMoraisSilva51AuctionPage />} />
          <Route path="/assessoria-leiloes-judiciais-imoveis-rio-de-janeiro/maracana/apartamento/rua-morais-e-silva-51-apto-1401" element={<MaracanaMoraisSilva51AuctionPage />} />
          <Route path="/assessoria-leiloes-judiciais-imoveis-rio-de-janeiro/maracana/apartamento/rua-morais-e-silva-51/" element={<MaracanaMoraisSilva51AuctionPage />} />
          <Route path="/assessoria-leiloes-judiciais-imoveis-rio-de-janeiro/maracana/apartamento/rua-morais-e-silva-51" element={<MaracanaMoraisSilva51AuctionPage />} />

          <Route path="/assessoria-leiloes-judiciais-imoveis-rio-de-janeiro/botafogo/apartamento/rua-guilhermina-guinle-18-apto-401/" element={<BotafogoGuilherminaGuinle18AuctionPage />} />
          <Route path="/assessoria-leiloes-judiciais-imoveis-rio-de-janeiro/botafogo/apartamento/rua-guilhermina-guinle-18-apto-401" element={<BotafogoGuilherminaGuinle18AuctionPage />} />
          <Route path="/assessoria-leiloes-judiciais-imoveis-rio-de-janeiro/botafogo/apartamento/rua-guilhermina-guinle-18/" element={<BotafogoGuilherminaGuinle18AuctionPage />} />
          <Route path="/assessoria-leiloes-judiciais-imoveis-rio-de-janeiro/botafogo/apartamento/rua-guilhermina-guinle-18" element={<BotafogoGuilherminaGuinle18AuctionPage />} />

          <Route path="/assessoria-leiloes-judiciais-imoveis-rio-de-janeiro/barra-da-tijuca/apartamento/avenida-lucio-costa-6500-apto-203/" element={<BarraDaTijucaLucioCosta6500AuctionPage />} />
          <Route path="/assessoria-leiloes-judiciais-imoveis-rio-de-janeiro/barra-da-tijuca/apartamento/avenida-lucio-costa-6500-apto-203" element={<BarraDaTijucaLucioCosta6500AuctionPage />} />
          <Route path="/assessoria-leiloes-judiciais-imoveis-rio-de-janeiro/barra-da-tijuca/apartamento/avenida-lucio-costa-6500/" element={<BarraDaTijucaLucioCosta6500AuctionPage />} />
          <Route path="/assessoria-leiloes-judiciais-imoveis-rio-de-janeiro/barra-da-tijuca/apartamento/avenida-lucio-costa-6500" element={<BarraDaTijucaLucioCosta6500AuctionPage />} />

          <Route path="/assessoria-leiloes-judiciais-imoveis-rio-de-janeiro/ipanema/apartamento/rua-barao-da-torre-292-apto-404/" element={<IpanemaBaraoDaTorreAuctionPage />} />
          <Route path="/assessoria-leiloes-judiciais-imoveis-rio-de-janeiro/ipanema/apartamento/rua-barao-da-torre-292-apto-404" element={<IpanemaBaraoDaTorreAuctionPage />} />
          <Route path="/assessoria-leiloes-judiciais-imoveis-rio-de-janeiro/ipanema/apartamento/rua-barao-da-torre-292/" element={<IpanemaBaraoDaTorreAuctionPage />} />
          <Route path="/assessoria-leiloes-judiciais-imoveis-rio-de-janeiro/ipanema/apartamento/rua-barao-da-torre-292" element={<IpanemaBaraoDaTorreAuctionPage />} />

          <Route path="/assessoria-leiloes-judiciais-imoveis-rio-de-janeiro/urca/apartamento/rua-candido-gaffree-166-apto-202/" element={<UrcaCandidoGaffree166AuctionPage />} />
          <Route path="/assessoria-leiloes-judiciais-imoveis-rio-de-janeiro/urca/apartamento/rua-candido-gaffree-166-apto-202" element={<UrcaCandidoGaffree166AuctionPage />} />
          <Route path="/assessoria-leiloes-judiciais-imoveis-rio-de-janeiro/urca/apartamento/rua-candido-gaffree-166/" element={<UrcaCandidoGaffree166AuctionPage />} />
          <Route path="/assessoria-leiloes-judiciais-imoveis-rio-de-janeiro/urca/apartamento/rua-candido-gaffree-166" element={<UrcaCandidoGaffree166AuctionPage />} />

          <Route path="/assessoria-leiloes-judiciais-imoveis-rio-de-janeiro/urca/apartamento/rua-ramon-franco-120-apto-402/" element={<UrcaRamonFranco120AuctionPage />} />
          <Route path="/assessoria-leiloes-judiciais-imoveis-rio-de-janeiro/urca/apartamento/rua-ramon-franco-120-apto-402" element={<UrcaRamonFranco120AuctionPage />} />
          <Route path="/assessoria-leiloes-judiciais-imoveis-rio-de-janeiro/urca/apartamento/rua-ramon-franco-120/" element={<UrcaRamonFranco120AuctionPage />} />
          <Route path="/assessoria-leiloes-judiciais-imoveis-rio-de-janeiro/urca/apartamento/rua-ramon-franco-120" element={<UrcaRamonFranco120AuctionPage />} />
          <Route path="/assessoria-leiloes-judiciais-imoveis-rio-de-janeiro/urca/apartamento/ramon-franco-120-apto-402/" element={<UrcaRamonFranco120AuctionPage />} />
          <Route path="/assessoria-leiloes-judiciais-imoveis-rio-de-janeiro/urca/apartamento/ramon-franco-120-apto-402" element={<UrcaRamonFranco120AuctionPage />} />

          <Route path="/assessoria-leiloes-judiciais-imoveis-rio-de-janeiro/lagoa/cobertura/rua-fonte-da-saudade-270-apto-402/" element={<LagoaFonteDaSaudade270AuctionPage />} />
          <Route path="/assessoria-leiloes-judiciais-imoveis-rio-de-janeiro/lagoa/cobertura/rua-fonte-da-saudade-270-apto-402" element={<LagoaFonteDaSaudade270AuctionPage />} />
          <Route path="/assessoria-leiloes-judiciais-imoveis-rio-de-janeiro/lagoa/cobertura/rua-fonte-da-saudade-270/" element={<LagoaFonteDaSaudade270AuctionPage />} />
          <Route path="/assessoria-leiloes-judiciais-imoveis-rio-de-janeiro/lagoa/cobertura/rua-fonte-da-saudade-270" element={<LagoaFonteDaSaudade270AuctionPage />} />
          <Route path="/assessoria-leiloes-judiciais-imoveis-rio-de-janeiro/lagoa/apartamento/rua-fonte-da-saudade-270-apto-402/" element={<LagoaFonteDaSaudade270AuctionPage />} />
          <Route path="/assessoria-leiloes-judiciais-imoveis-rio-de-janeiro/lagoa/apartamento/rua-fonte-da-saudade-270-apto-402" element={<LagoaFonteDaSaudade270AuctionPage />} />

          <Route path="/assessoria-leiloes-judiciais-imoveis-rio-de-janeiro/lagoa/apartamento/avenida-henrique-dodsworth-133-apto-206/" element={<LagoaHenriqueDodsworth133AuctionPage />} />
          <Route path="/assessoria-leiloes-judiciais-imoveis-rio-de-janeiro/lagoa/apartamento/avenida-henrique-dodsworth-133-apto-206" element={<LagoaHenriqueDodsworth133AuctionPage />} />
          <Route path="/assessoria-leiloes-judiciais-imoveis-rio-de-janeiro/lagoa/apartamento/avenida-henrique-dodsworth-133/" element={<LagoaHenriqueDodsworth133AuctionPage />} />
          <Route path="/assessoria-leiloes-judiciais-imoveis-rio-de-janeiro/lagoa/apartamento/avenida-henrique-dodsworth-133" element={<LagoaHenriqueDodsworth133AuctionPage />} />

          <Route path="/assessoria-leiloes-judiciais-imoveis-rio-de-janeiro/sao-conrado/apartamento/avenida-prefeito-mendes-de-morais-1400-bloco-2-apto-503/" element={<SaoConradoMendesMorais1400AuctionPage />} />
          <Route path="/assessoria-leiloes-judiciais-imoveis-rio-de-janeiro/sao-conrado/apartamento/avenida-prefeito-mendes-de-morais-1400-bloco-2-apto-503" element={<SaoConradoMendesMorais1400AuctionPage />} />
          <Route path="/assessoria-leiloes-judiciais-imoveis-rio-de-janeiro/sao-conrado/apartamento/avenida-prefeito-mendes-de-morais-1400/" element={<SaoConradoMendesMorais1400AuctionPage />} />
          <Route path="/assessoria-leiloes-judiciais-imoveis-rio-de-janeiro/sao-conrado/apartamento/avenida-prefeito-mendes-de-morais-1400" element={<SaoConradoMendesMorais1400AuctionPage />} />

          <Route path="/assessoria-leiloes-judiciais-imoveis-rio-de-janeiro/humaita/apartamento/rua-davi-campista-296-apto-603/" element={<HumaitaDaviCampista296AuctionPage />} />
          <Route path="/assessoria-leiloes-judiciais-imoveis-rio-de-janeiro/humaita/apartamento/rua-davi-campista-296-apto-603" element={<HumaitaDaviCampista296AuctionPage />} />
          <Route path="/assessoria-leiloes-judiciais-imoveis-rio-de-janeiro/humaita/apartamento/rua-davi-campista-296/" element={<HumaitaDaviCampista296AuctionPage />} />
          <Route path="/assessoria-leiloes-judiciais-imoveis-rio-de-janeiro/humaita/apartamento/rua-davi-campista-296" element={<HumaitaDaviCampista296AuctionPage />} />

          <Route path="/assessoria-leiloes-judiciais-imoveis-rio-de-janeiro/humaita/cobertura/rua-engenheiro-marques-porto-77-cobertura-01/" element={<HumaitaMarquesPorto77AuctionPage />} />
          <Route path="/assessoria-leiloes-judiciais-imoveis-rio-de-janeiro/humaita/cobertura/rua-engenheiro-marques-porto-77-cobertura-01" element={<HumaitaMarquesPorto77AuctionPage />} />
          <Route path="/assessoria-leiloes-judiciais-imoveis-rio-de-janeiro/humaita/cobertura/rua-engenheiro-marques-porto-77/" element={<HumaitaMarquesPorto77AuctionPage />} />
          <Route path="/assessoria-leiloes-judiciais-imoveis-rio-de-janeiro/humaita/cobertura/rua-engenheiro-marques-porto-77" element={<HumaitaMarquesPorto77AuctionPage />} />

          <Route path="/assessoria-leiloes-judiciais-imoveis-rio-de-janeiro/jardim-guanabara/apartamento/rua-breno-guimaraes-106-apto-105/" element={<JardimGuanabaraBrenoGuimaraes106AuctionPage />} />
          <Route path="/assessoria-leiloes-judiciais-imoveis-rio-de-janeiro/jardim-guanabara/apartamento/rua-breno-guimaraes-106-apto-105" element={<JardimGuanabaraBrenoGuimaraes106AuctionPage />} />
          <Route path="/assessoria-leiloes-judiciais-imoveis-rio-de-janeiro/jardim-guanabara/apartamento/rua-breno-guimaraes-106/" element={<JardimGuanabaraBrenoGuimaraes106AuctionPage />} />
          <Route path="/assessoria-leiloes-judiciais-imoveis-rio-de-janeiro/jardim-guanabara/apartamento/rua-breno-guimaraes-106" element={<JardimGuanabaraBrenoGuimaraes106AuctionPage />} />

          <Route path="/assessoria-leiloes-judiciais-imoveis-rio-de-janeiro/tijuca/apartamento/rua-barao-de-itapagipe-417-bloco-a-apto-501/" element={<TijucaBaraoDeItapagipe417AuctionPage />} />
          <Route path="/assessoria-leiloes-judiciais-imoveis-rio-de-janeiro/tijuca/apartamento/rua-barao-de-itapagipe-417-bloco-a-apto-501" element={<TijucaBaraoDeItapagipe417AuctionPage />} />
          <Route path="/assessoria-leiloes-judiciais-imoveis-rio-de-janeiro/tijuca/apartamento/rua-barao-de-itapagipe-417/" element={<TijucaBaraoDeItapagipe417AuctionPage />} />
          <Route path="/assessoria-leiloes-judiciais-imoveis-rio-de-janeiro/tijuca/apartamento/rua-barao-de-itapagipe-417" element={<TijucaBaraoDeItapagipe417AuctionPage />} />

          <Route path="/assessoria-leiloes-judiciais-imoveis-rio-de-janeiro/leblon/apartamento/rua-general-urquiza-117-apto-501/" element={<LeblonGeneralUrquiza117AuctionPage />} />
          <Route path="/assessoria-leiloes-judiciais-imoveis-rio-de-janeiro/leblon/apartamento/rua-general-urquiza-117-apto-501" element={<LeblonGeneralUrquiza117AuctionPage />} />
          <Route path="/assessoria-leiloes-judiciais-imoveis-rio-de-janeiro/leblon/apartamento/rua-general-urquiza-117/" element={<LeblonGeneralUrquiza117AuctionPage />} />
          <Route path="/assessoria-leiloes-judiciais-imoveis-rio-de-janeiro/leblon/apartamento/rua-general-urquiza-117" element={<LeblonGeneralUrquiza117AuctionPage />} />

          <Route path="/assessoria-leiloes-judiciais-imoveis-rio-de-janeiro/leblon/apartamento/avenida-ataulfo-de-paiva-50-bloco-c1-apto-404/" element={<LeblonAtaulfoDePaiva50AuctionPage />} />
          <Route path="/assessoria-leiloes-judiciais-imoveis-rio-de-janeiro/leblon/apartamento/avenida-ataulfo-de-paiva-50-bloco-c1-apto-404" element={<LeblonAtaulfoDePaiva50AuctionPage />} />
          <Route path="/assessoria-leiloes-judiciais-imoveis-rio-de-janeiro/leblon/apartamento/avenida-ataulfo-de-paiva-50-apto-404/" element={<LeblonAtaulfoDePaiva50AuctionPage />} />
          <Route path="/assessoria-leiloes-judiciais-imoveis-rio-de-janeiro/leblon/apartamento/avenida-ataulfo-de-paiva-50-apto-404" element={<LeblonAtaulfoDePaiva50AuctionPage />} />
          <Route path="/assessoria-leiloes-judiciais-imoveis-rio-de-janeiro/leblon/apartamento/avenida-ataulfo-de-paiva-50/" element={<LeblonAtaulfoDePaiva50AuctionPage />} />
          <Route path="/assessoria-leiloes-judiciais-imoveis-rio-de-janeiro/leblon/apartamento/avenida-ataulfo-de-paiva-50" element={<LeblonAtaulfoDePaiva50AuctionPage />} />
          <Route path="/assessoria-leiloes-judiciais-imoveis-rio-de-janeiro/leblon/apartamento/ataulfo-de-paiva-50-bloco-c1-apto-404/" element={<LeblonAtaulfoDePaiva50AuctionPage />} />
          <Route path="/assessoria-leiloes-judiciais-imoveis-rio-de-janeiro/leblon/apartamento/ataulfo-de-paiva-50-bloco-c1-apto-404" element={<LeblonAtaulfoDePaiva50AuctionPage />} />

          <Route path="/assessoria-leiloes-judiciais-imoveis-rio-de-janeiro/centro/apartamento/avenida-rio-branco-185-apto-1224/" element={<CentroRioBranco185AuctionPage />} />
          <Route path="/assessoria-leiloes-judiciais-imoveis-rio-de-janeiro/centro/apartamento/avenida-rio-branco-185-apto-1224" element={<CentroRioBranco185AuctionPage />} />
          <Route path="/assessoria-leiloes-judiciais-imoveis-rio-de-janeiro/centro/apartamento/avenida-rio-branco-185/" element={<CentroRioBranco185AuctionPage />} />
          <Route path="/assessoria-leiloes-judiciais-imoveis-rio-de-janeiro/centro/apartamento/avenida-rio-branco-185" element={<CentroRioBranco185AuctionPage />} />

          <Route path="/assessoria-leiloes-judiciais-imoveis-rio-de-janeiro/centro/apartamento/rua-evaristo-da-veiga-21-apto-503/" element={<CentroEvaristoDaVeiga21AuctionPage />} />
          <Route path="/assessoria-leiloes-judiciais-imoveis-rio-de-janeiro/centro/apartamento/rua-evaristo-da-veiga-21-apto-503" element={<CentroEvaristoDaVeiga21AuctionPage />} />
          <Route path="/assessoria-leiloes-judiciais-imoveis-rio-de-janeiro/centro/apartamento/rua-evaristo-da-veiga-21/" element={<CentroEvaristoDaVeiga21AuctionPage />} />
          <Route path="/assessoria-leiloes-judiciais-imoveis-rio-de-janeiro/centro/apartamento/rua-evaristo-da-veiga-21" element={<CentroEvaristoDaVeiga21AuctionPage />} />

          <Route path="/assessoria-leiloes-judiciais-imoveis-rio-de-janeiro/copacabana/apartamento/rua-siqueira-campos-143-apto-740/" element={<CopacabanaSiqueiraCampos143AuctionPage />} />
          <Route path="/assessoria-leiloes-judiciais-imoveis-rio-de-janeiro/copacabana/apartamento/rua-siqueira-campos-143-apto-740" element={<CopacabanaSiqueiraCampos143AuctionPage />} />
          <Route path="/assessoria-leiloes-judiciais-imoveis-rio-de-janeiro/copacabana/apartamento/rua-siqueira-campos-143/" element={<CopacabanaSiqueiraCampos143AuctionPage />} />
          <Route path="/assessoria-leiloes-judiciais-imoveis-rio-de-janeiro/copacabana/apartamento/rua-siqueira-campos-143" element={<CopacabanaSiqueiraCampos143AuctionPage />} />

          <Route path="/assessoria-leiloes-judiciais-imoveis-rio-de-janeiro/copacabana/apartamento/rua-barao-de-ipanema-105-apto-604/" element={<CopacabanaBaraoDeIpanema105AuctionPage />} />
          <Route path="/assessoria-leiloes-judiciais-imoveis-rio-de-janeiro/copacabana/apartamento/rua-barao-de-ipanema-105-apto-604" element={<CopacabanaBaraoDeIpanema105AuctionPage />} />
          <Route path="/assessoria-leiloes-judiciais-imoveis-rio-de-janeiro/copacabana/apartamento/rua-barao-de-ipanema-105/" element={<CopacabanaBaraoDeIpanema105AuctionPage />} />
          <Route path="/assessoria-leiloes-judiciais-imoveis-rio-de-janeiro/copacabana/apartamento/rua-barao-de-ipanema-105" element={<CopacabanaBaraoDeIpanema105AuctionPage />} />

          <Route path="/assessoria-leiloes-judiciais-imoveis-rio-de-janeiro/copacabana/apartamento/rua-raul-pompeia-240-apto-702/" element={<CopacabanaRaulPompeia240AuctionPage />} />
          <Route path="/assessoria-leiloes-judiciais-imoveis-rio-de-janeiro/copacabana/apartamento/rua-raul-pompeia-240-apto-702" element={<CopacabanaRaulPompeia240AuctionPage />} />
          <Route path="/assessoria-leiloes-judiciais-imoveis-rio-de-janeiro/copacabana/apartamento/rua-raul-pompeia-240/" element={<CopacabanaRaulPompeia240AuctionPage />} />
          <Route path="/assessoria-leiloes-judiciais-imoveis-rio-de-janeiro/copacabana/apartamento/rua-raul-pompeia-240" element={<CopacabanaRaulPompeia240AuctionPage />} />

          <Route path="/assessoria-leiloes-judiciais-imoveis-rio-de-janeiro/centro/apartamento/avenida-nossa-senhora-de-fatima-60-apto-501/" element={<CentroNossaSenhoraFatima60AuctionPage />} />
          <Route path="/assessoria-leiloes-judiciais-imoveis-rio-de-janeiro/centro/apartamento/avenida-nossa-senhora-de-fatima-60-apto-501" element={<CentroNossaSenhoraFatima60AuctionPage />} />
          <Route path="/assessoria-leiloes-judiciais-imoveis-rio-de-janeiro/centro/apartamento/avenida-nossa-senhora-de-fatima-60/" element={<CentroNossaSenhoraFatima60AuctionPage />} />
          <Route path="/assessoria-leiloes-judiciais-imoveis-rio-de-janeiro/centro/apartamento/avenida-nossa-senhora-de-fatima-60" element={<CentroNossaSenhoraFatima60AuctionPage />} />

          <Route path="/assessoria-leiloes-judiciais-imoveis-rio-de-janeiro/niteroi/apartamento/rua-vereador-duque-estrada-169-bloco-3-apto-402/" element={<NiteroiDuqueEstrada169AuctionPage />} />
          <Route path="/assessoria-leiloes-judiciais-imoveis-rio-de-janeiro/niteroi/apartamento/rua-vereador-duque-estrada-169-bloco-3-apto-402" element={<NiteroiDuqueEstrada169AuctionPage />} />
          <Route path="/assessoria-leiloes-judiciais-imoveis-rio-de-janeiro/niteroi/apartamento/rua-vereador-duque-estrada-169/" element={<NiteroiDuqueEstrada169AuctionPage />} />
          <Route path="/assessoria-leiloes-judiciais-imoveis-rio-de-janeiro/niteroi/apartamento/rua-vereador-duque-estrada-169" element={<NiteroiDuqueEstrada169AuctionPage />} />

          <Route path="/assessoria-leiloes-judiciais-imoveis-rio-de-janeiro/icarai/apartamento/rua-domingues-de-sa-206-bloco-02-apto-1501/" element={<IcaraiDominguesDeSa206AuctionPage />} />
          <Route path="/assessoria-leiloes-judiciais-imoveis-rio-de-janeiro/icarai/apartamento/rua-domingues-de-sa-206-bloco-02-apto-1501" element={<IcaraiDominguesDeSa206AuctionPage />} />
          <Route path="/assessoria-leiloes-judiciais-imoveis-rio-de-janeiro/niteroi/apartamento/rua-domingues-de-sa-206-bloco-02-apto-1501/" element={<IcaraiDominguesDeSa206AuctionPage />} />
          <Route path="/assessoria-leiloes-judiciais-imoveis-rio-de-janeiro/niteroi/apartamento/rua-domingues-de-sa-206-bloco-02-apto-1501" element={<IcaraiDominguesDeSa206AuctionPage />} />
          <Route path="/assessoria-leiloes-judiciais-imoveis-rio-de-janeiro/icarai/apartamento/rua-domingues-de-sa-206-apto-1501/" element={<IcaraiDominguesDeSa206AuctionPage />} />
          <Route path="/assessoria-leiloes-judiciais-imoveis-rio-de-janeiro/icarai/apartamento/rua-domingues-de-sa-206-apto-1501" element={<IcaraiDominguesDeSa206AuctionPage />} />
          <Route path="/assessoria-leiloes-judiciais-imoveis-rio-de-janeiro/icarai/apartamento/rua-domingues-de-sa-206/" element={<IcaraiDominguesDeSa206AuctionPage />} />
          <Route path="/assessoria-leiloes-judiciais-imoveis-rio-de-janeiro/icarai/apartamento/rua-domingues-de-sa-206" element={<IcaraiDominguesDeSa206AuctionPage />} />

          <Route path="/assessoria-leiloes-judiciais-imoveis-rio-de-janeiro/sao-conrado/apartamento/estrada-das-canoas-722-bloco-2-apto-109/" element={<SaoConradoEstradaDasCanoas722AuctionPage />} />
          <Route path="/assessoria-leiloes-judiciais-imoveis-rio-de-janeiro/sao-conrado/apartamento/estrada-das-canoas-722-bloco-2-apto-109" element={<SaoConradoEstradaDasCanoas722AuctionPage />} />
          <Route path="/assessoria-leiloes-judiciais-imoveis-rio-de-janeiro/sao-conrado/apartamento/estrada-das-canoas-722/" element={<SaoConradoEstradaDasCanoas722AuctionPage />} />
          <Route path="/assessoria-leiloes-judiciais-imoveis-rio-de-janeiro/sao-conrado/apartamento/estrada-das-canoas-722" element={<SaoConradoEstradaDasCanoas722AuctionPage />} />

          <Route path="/assessoria-leiloes-judiciais-imoveis-rio-de-janeiro/barra-da-tijuca/apartamento/avenida-afonso-de-taunay-631-apto-101/" element={<BarraDaTijucaAfonsoDeTaunay631AuctionPage />} />
          <Route path="/assessoria-leiloes-judiciais-imoveis-rio-de-janeiro/barra-da-tijuca/apartamento/avenida-afonso-de-taunay-631-apto-101" element={<BarraDaTijucaAfonsoDeTaunay631AuctionPage />} />
          <Route path="/assessoria-leiloes-judiciais-imoveis-rio-de-janeiro/barra-da-tijuca/apartamento/avenida-afonso-de-taunay-631/" element={<BarraDaTijucaAfonsoDeTaunay631AuctionPage />} />
          <Route path="/assessoria-leiloes-judiciais-imoveis-rio-de-janeiro/barra-da-tijuca/apartamento/avenida-afonso-de-taunay-631" element={<BarraDaTijucaAfonsoDeTaunay631AuctionPage />} />

          <Route path="/assessoria-leiloes-judiciais-imoveis-rio-de-janeiro/leme/apartamento/rua-gustavo-sampaio-723-apto-601/" element={<LemeGustavoSampaio723AuctionPage />} />
          <Route path="/assessoria-leiloes-judiciais-imoveis-rio-de-janeiro/leme/apartamento/rua-gustavo-sampaio-723-apto-601" element={<LemeGustavoSampaio723AuctionPage />} />
          <Route path="/assessoria-leiloes-judiciais-imoveis-rio-de-janeiro/leme/apartamento/rua-gustavo-sampaio-723/" element={<LemeGustavoSampaio723AuctionPage />} />
          <Route path="/assessoria-leiloes-judiciais-imoveis-rio-de-janeiro/leme/apartamento/rua-gustavo-sampaio-723" element={<LemeGustavoSampaio723AuctionPage />} />

          <Route path="/assessoria-leiloes-judiciais-imoveis-rio-de-janeiro/botafogo/apartamento/rua-general-goes-monteiro-8-bloco-f-apto-203/" element={<BotafogoGeneralGoesMonteiro8AuctionPage />} />
          <Route path="/assessoria-leiloes-judiciais-imoveis-rio-de-janeiro/botafogo/apartamento/rua-general-goes-monteiro-8-bloco-f-apto-203" element={<BotafogoGeneralGoesMonteiro8AuctionPage />} />
          <Route path="/assessoria-leiloes-judiciais-imoveis-rio-de-janeiro/botafogo/apartamento/rua-general-goes-monteiro-8/" element={<BotafogoGeneralGoesMonteiro8AuctionPage />} />
          <Route path="/assessoria-leiloes-judiciais-imoveis-rio-de-janeiro/botafogo/apartamento/rua-general-goes-monteiro-8" element={<BotafogoGeneralGoesMonteiro8AuctionPage />} />

          <Route path="/assessoria-leiloes-judiciais-imoveis-rio-de-janeiro/laranjeiras/apartamento/rua-das-laranjeiras-336-bloco-1-apto-826/" element={<Laranjeiras336AuctionPage />} />
          <Route path="/assessoria-leiloes-judiciais-imoveis-rio-de-janeiro/laranjeiras/apartamento/rua-das-laranjeiras-336-bloco-1-apto-826" element={<Laranjeiras336AuctionPage />} />
          <Route path="/assessoria-leiloes-judiciais-imoveis-rio-de-janeiro/laranjeiras/apartamento/rua-das-laranjeiras-336/" element={<Laranjeiras336AuctionPage />} />
          <Route path="/assessoria-leiloes-judiciais-imoveis-rio-de-janeiro/laranjeiras/apartamento/rua-das-laranjeiras-336" element={<Laranjeiras336AuctionPage />} />

          <Route path="/assessoria-leiloes-judiciais-imoveis-rio-de-janeiro/copacabana/apartamento/rua-barata-ribeiro-334-apto-303/" element={<CopacabanaBarataRibeiro334AuctionPage />} />
          <Route path="/assessoria-leiloes-judiciais-imoveis-rio-de-janeiro/copacabana/apartamento/rua-barata-ribeiro-334-apto-303" element={<CopacabanaBarataRibeiro334AuctionPage />} />
          <Route path="/assessoria-leiloes-judiciais-imoveis-rio-de-janeiro/copacabana/apartamento/rua-barata-ribeiro-334/" element={<CopacabanaBarataRibeiro334AuctionPage />} />
          <Route path="/assessoria-leiloes-judiciais-imoveis-rio-de-janeiro/copacabana/apartamento/rua-barata-ribeiro-334" element={<CopacabanaBarataRibeiro334AuctionPage />} />

          <Route path="/assessoria-leiloes-judiciais-imoveis-rio-de-janeiro/copacabana/apartamento/rua-duvivier-50-apto-201/" element={<CopacabanaDuvivier50AuctionPage />} />
          <Route path="/assessoria-leiloes-judiciais-imoveis-rio-de-janeiro/copacabana/apartamento/rua-duvivier-50-apto-201" element={<CopacabanaDuvivier50AuctionPage />} />
          <Route path="/assessoria-leiloes-judiciais-imoveis-rio-de-janeiro/copacabana/apartamento/rua-duvivier-50/" element={<CopacabanaDuvivier50AuctionPage />} />
          <Route path="/assessoria-leiloes-judiciais-imoveis-rio-de-janeiro/copacabana/apartamento/rua-duvivier-50" element={<CopacabanaDuvivier50AuctionPage />} />

          <Route path="/assessoria-leiloes-judiciais-imoveis-rio-de-janeiro/ipanema/apartamento/rua-vinicius-de-moraes-71-apto-402/" element={<IpanemaVinicius71AuctionPage />} />
          <Route path="/assessoria-leiloes-judiciais-imoveis-rio-de-janeiro/ipanema/apartamento/rua-vinicius-de-moraes-71-apto-402" element={<IpanemaVinicius71AuctionPage />} />
          <Route path="/assessoria-leiloes-judiciais-imoveis-rio-de-janeiro/ipanema/apartamento/rua-vinicius-de-moraes-71/" element={<IpanemaVinicius71AuctionPage />} />
          <Route path="/assessoria-leiloes-judiciais-imoveis-rio-de-janeiro/ipanema/apartamento/rua-vinicius-de-moraes-71" element={<IpanemaVinicius71AuctionPage />} />

          <Route path="/assessoria-leiloes-judiciais-imoveis-rio-de-janeiro/botafogo/apartamento/rua-voluntarios-da-patria-166-apto-203/" element={<BotafogoVoluntarios166AuctionPage />} />
          <Route path="/assessoria-leiloes-judiciais-imoveis-rio-de-janeiro/botafogo/apartamento/rua-voluntarios-da-patria-166-apto-203" element={<BotafogoVoluntarios166AuctionPage />} />
          <Route path="/assessoria-leiloes-judiciais-imoveis-rio-de-janeiro/botafogo/apartamento/rua-voluntarios-da-patria-166/" element={<BotafogoVoluntarios166AuctionPage />} />
          <Route path="/assessoria-leiloes-judiciais-imoveis-rio-de-janeiro/botafogo/apartamento/rua-voluntarios-da-patria-166" element={<BotafogoVoluntarios166AuctionPage />} />

          <Route path="/assessoria-leiloes-judiciais-imoveis-rio-de-janeiro/tijuca/apartamento/rua-enes-de-souza-45-apto-204/" element={<TijucaEnesDeSouza45AuctionPage />} />
          <Route path="/assessoria-leiloes-judiciais-imoveis-rio-de-janeiro/tijuca/apartamento/rua-enes-de-souza-45-apto-204" element={<TijucaEnesDeSouza45AuctionPage />} />
          <Route path="/assessoria-leiloes-judiciais-imoveis-rio-de-janeiro/tijuca/apartamento/rua-enes-de-souza-45/" element={<TijucaEnesDeSouza45AuctionPage />} />
          <Route path="/assessoria-leiloes-judiciais-imoveis-rio-de-janeiro/tijuca/apartamento/rua-enes-de-souza-45" element={<TijucaEnesDeSouza45AuctionPage />} />

          <Route path="/assessoria-leiloes-judiciais-imoveis-rio-de-janeiro/copacabana/apartamento/rua-sa-ferreira-188-apto-804/" element={<CopacabanaSaFerreira188AuctionPage />} />
          <Route path="/assessoria-leiloes-judiciais-imoveis-rio-de-janeiro/copacabana/apartamento/rua-sa-ferreira-188-apto-804" element={<CopacabanaSaFerreira188AuctionPage />} />
          <Route path="/assessoria-leiloes-judiciais-imoveis-rio-de-janeiro/copacabana/apartamento/rua-sa-ferreira-188/" element={<CopacabanaSaFerreira188AuctionPage />} />
          <Route path="/assessoria-leiloes-judiciais-imoveis-rio-de-janeiro/copacabana/apartamento/rua-sa-ferreira-188" element={<CopacabanaSaFerreira188AuctionPage />} />

          <Route path="/assessoria-leiloes-judiciais-imoveis-rio-de-janeiro/flamengo/apartamento/avenida-rui-barbosa-408-apto-201/" element={<FlamengoRuiBarbosa408AuctionPage />} />
          <Route path="/assessoria-leiloes-judiciais-imoveis-rio-de-janeiro/flamengo/apartamento/avenida-rui-barbosa-408-apto-201" element={<FlamengoRuiBarbosa408AuctionPage />} />
          <Route path="/assessoria-leiloes-judiciais-imoveis-rio-de-janeiro/flamengo/apartamento/avenida-rui-barbosa-408/" element={<FlamengoRuiBarbosa408AuctionPage />} />
          <Route path="/assessoria-leiloes-judiciais-imoveis-rio-de-janeiro/flamengo/apartamento/avenida-rui-barbosa-408" element={<FlamengoRuiBarbosa408AuctionPage />} />

          <Route path="/assessoria-leiloes-judiciais-imoveis-rio-de-janeiro/gavea/apartamento/rua-major-rubens-vaz-97-apto-201/" element={<GaveaMajorRubensVaz97AuctionPage />} />
          <Route path="/assessoria-leiloes-judiciais-imoveis-rio-de-janeiro/gavea/apartamento/rua-major-rubens-vaz-97-apto-201" element={<GaveaMajorRubensVaz97AuctionPage />} />
          <Route path="/assessoria-leiloes-judiciais-imoveis-rio-de-janeiro/gavea/apartamento/rua-major-rubens-vaz-97/" element={<GaveaMajorRubensVaz97AuctionPage />} />
          <Route path="/assessoria-leiloes-judiciais-imoveis-rio-de-janeiro/gavea/apartamento/rua-major-rubens-vaz-97" element={<GaveaMajorRubensVaz97AuctionPage />} />

          <Route path="/assessoria-leiloes-judiciais-imoveis-rio-de-janeiro/jardim-botanico/casa/rua-euclides-figueiredo-91/" element={<JardimBotanicoEuclidesFigueiredo91AuctionPage />} />
          <Route path="/assessoria-leiloes-judiciais-imoveis-rio-de-janeiro/jardim-botanico/casa/rua-euclides-figueiredo-91" element={<JardimBotanicoEuclidesFigueiredo91AuctionPage />} />

          <Route path="/assessoria-leiloes-judiciais-imoveis-rio-de-janeiro/botafogo/apartamento/rua-sao-clemente-262-bloco-2-apto-1009/" element={<BotafogoSaoClemente262AuctionPage />} />
          <Route path="/assessoria-leiloes-judiciais-imoveis-rio-de-janeiro/botafogo/apartamento/rua-sao-clemente-262-bloco-2-apto-1009" element={<BotafogoSaoClemente262AuctionPage />} />
          <Route path="/assessoria-leiloes-judiciais-imoveis-rio-de-janeiro/botafogo/apartamento/rua-sao-clemente-262/" element={<BotafogoSaoClemente262AuctionPage />} />
          <Route path="/assessoria-leiloes-judiciais-imoveis-rio-de-janeiro/botafogo/apartamento/rua-sao-clemente-262" element={<BotafogoSaoClemente262AuctionPage />} />

          <Route path="/assessoria-leiloes-judiciais-imoveis-rio-de-janeiro/copacabana/apartamento/rua-francisco-sa-38-apto-205/" element={<CopacabanaFranciscoSa38AuctionPage />} />
          <Route path="/assessoria-leiloes-judiciais-imoveis-rio-de-janeiro/copacabana/apartamento/rua-francisco-sa-38-apto-205" element={<CopacabanaFranciscoSa38AuctionPage />} />
          <Route path="/assessoria-leiloes-judiciais-imoveis-rio-de-janeiro/copacabana/apartamento/rua-francisco-sa-38/" element={<CopacabanaFranciscoSa38AuctionPage />} />
          <Route path="/assessoria-leiloes-judiciais-imoveis-rio-de-janeiro/copacabana/apartamento/rua-francisco-sa-38" element={<CopacabanaFranciscoSa38AuctionPage />} />

          <Route path="/assessoria-leiloes-judiciais-imoveis-rio-de-janeiro/botafogo/apartamento/rua-muniz-barreto-525-apto-301/" element={<BotafogoMunizBarreto525AuctionPage />} />
          <Route path="/assessoria-leiloes-judiciais-imoveis-rio-de-janeiro/botafogo/apartamento/rua-muniz-barreto-525-apto-301" element={<BotafogoMunizBarreto525AuctionPage />} />
          <Route path="/assessoria-leiloes-judiciais-imoveis-rio-de-janeiro/botafogo/apartamento/rua-muniz-barreto-525/" element={<BotafogoMunizBarreto525AuctionPage />} />
          <Route path="/assessoria-leiloes-judiciais-imoveis-rio-de-janeiro/botafogo/apartamento/rua-muniz-barreto-525" element={<BotafogoMunizBarreto525AuctionPage />} />

          <Route path="/assessoria-leiloes-judiciais-imoveis-rio-de-janeiro/humaita/apartamento/rua-desembargador-burle-55-apto-302/" element={<HumaitaDesembargadorBurle55AuctionPage />} />
          <Route path="/assessoria-leiloes-judiciais-imoveis-rio-de-janeiro/humaita/apartamento/rua-desembargador-burle-55-apto-302" element={<HumaitaDesembargadorBurle55AuctionPage />} />
          <Route path="/assessoria-leiloes-judiciais-imoveis-rio-de-janeiro/humaita/apartamento/rua-desembargador-burle-55/" element={<HumaitaDesembargadorBurle55AuctionPage />} />
          <Route path="/assessoria-leiloes-judiciais-imoveis-rio-de-janeiro/humaita/apartamento/rua-desembargador-burle-55" element={<HumaitaDesembargadorBurle55AuctionPage />} />

          <Route path="/assessoria-leiloes-judiciais-imoveis-rio-de-janeiro/laranjeiras/casa/rua-senador-correia-37/" element={<LaranjeirasSenadorCorreia37AuctionPage />} />
          <Route path="/assessoria-leiloes-judiciais-imoveis-rio-de-janeiro/laranjeiras/casa/rua-senador-correia-37" element={<LaranjeirasSenadorCorreia37AuctionPage />} />

          <Route path="/assessoria-leiloes-judiciais-imoveis-rio-de-janeiro/flamengo/apartamento/praca-jose-de-alencar-5-apto-215/" element={<FlamengoPracaJoseDeAlencar5AuctionPage />} />
          <Route path="/assessoria-leiloes-judiciais-imoveis-rio-de-janeiro/flamengo/apartamento/praca-jose-de-alencar-5-apto-215" element={<FlamengoPracaJoseDeAlencar5AuctionPage />} />
          <Route path="/assessoria-leiloes-judiciais-imoveis-rio-de-janeiro/flamengo/apartamento/praca-jose-de-alencar-5/" element={<FlamengoPracaJoseDeAlencar5AuctionPage />} />
          <Route path="/assessoria-leiloes-judiciais-imoveis-rio-de-janeiro/flamengo/apartamento/praca-jose-de-alencar-5" element={<FlamengoPracaJoseDeAlencar5AuctionPage />} />

          <Route path="/assessoria-leiloes-judiciais-imoveis-rio-de-janeiro/copacabana/sala/rua-figueiredo-magalhaes-286-sala-612/" element={<CopacabanaFigueiredoMagalhaes286AuctionPage />} />
          <Route path="/assessoria-leiloes-judiciais-imoveis-rio-de-janeiro/copacabana/sala/rua-figueiredo-magalhaes-286-sala-612" element={<CopacabanaFigueiredoMagalhaes286AuctionPage />} />
          <Route path="/assessoria-leiloes-judiciais-imoveis-rio-de-janeiro/copacabana/sala/rua-figueiredo-magalhaes-286/" element={<CopacabanaFigueiredoMagalhaes286AuctionPage />} />
          <Route path="/assessoria-leiloes-judiciais-imoveis-rio-de-janeiro/copacabana/sala/rua-figueiredo-magalhaes-286" element={<CopacabanaFigueiredoMagalhaes286AuctionPage />} />
          <Route path="/assessoria-leiloes-judiciais-imoveis-rio-de-janeiro/copacabana/apartamento/rua-figueiredo-magalhaes-286-sala-612/" element={<CopacabanaFigueiredoMagalhaes286AuctionPage />} />
          <Route path="/assessoria-leiloes-judiciais-imoveis-rio-de-janeiro/copacabana/apartamento/rua-figueiredo-magalhaes-286-sala-612" element={<CopacabanaFigueiredoMagalhaes286AuctionPage />} />

          <Route path="/assessoria-leiloes-judiciais-imoveis-rio-de-janeiro/tijuca/apartamento/rua-sao-miguel-335-bloco-2-apto-205/" element={<TijucaSaoMiguel335AuctionPage />} />
          <Route path="/assessoria-leiloes-judiciais-imoveis-rio-de-janeiro/tijuca/apartamento/rua-sao-miguel-335-bloco-2-apto-205" element={<TijucaSaoMiguel335AuctionPage />} />
          <Route path="/assessoria-leiloes-judiciais-imoveis-rio-de-janeiro/tijuca/apartamento/rua-sao-miguel-335/" element={<TijucaSaoMiguel335AuctionPage />} />
          <Route path="/assessoria-leiloes-judiciais-imoveis-rio-de-janeiro/tijuca/apartamento/rua-sao-miguel-335" element={<TijucaSaoMiguel335AuctionPage />} />

          <Route path="/assessoria-leiloes-judiciais-imoveis-rio-de-janeiro/leblon/apartamento/rua-capitao-cesar-de-andrade-168-apto-1104/" element={<LeblonCapitaoCesarDeAndrade168AuctionPage />} />
          <Route path="/assessoria-leiloes-judiciais-imoveis-rio-de-janeiro/leblon/apartamento/rua-capitao-cesar-de-andrade-168-apto-1104" element={<LeblonCapitaoCesarDeAndrade168AuctionPage />} />
          <Route path="/assessoria-leiloes-judiciais-imoveis-rio-de-janeiro/leblon/apartamento/rua-capitao-cesar-de-andrade-168/" element={<LeblonCapitaoCesarDeAndrade168AuctionPage />} />
          <Route path="/assessoria-leiloes-judiciais-imoveis-rio-de-janeiro/leblon/apartamento/rua-capitao-cesar-de-andrade-168" element={<LeblonCapitaoCesarDeAndrade168AuctionPage />} />

          <Route path="/assessoria-leiloes-judiciais-imoveis-rio-de-janeiro/flamengo/apartamento/rua-correa-dutra-99-apto-803/" element={<FlamengoCorreaDutra99AuctionPage />} />
          <Route path="/assessoria-leiloes-judiciais-imoveis-rio-de-janeiro/flamengo/apartamento/rua-correa-dutra-99-apto-803" element={<FlamengoCorreaDutra99AuctionPage />} />
          <Route path="/assessoria-leiloes-judiciais-imoveis-rio-de-janeiro/flamengo/apartamento/rua-correa-dutra-99/" element={<FlamengoCorreaDutra99AuctionPage />} />
          <Route path="/assessoria-leiloes-judiciais-imoveis-rio-de-janeiro/flamengo/apartamento/rua-correa-dutra-99" element={<FlamengoCorreaDutra99AuctionPage />} />

          <Route path="/assessoria-leiloes-judiciais-imoveis-rio-de-janeiro/centro/apartamento/avenida-treze-de-maio-47-apto-1808/" element={<CentroTrezeDeMaio47AuctionPage />} />
          <Route path="/assessoria-leiloes-judiciais-imoveis-rio-de-janeiro/centro/apartamento/avenida-treze-de-maio-47-apto-1808" element={<CentroTrezeDeMaio47AuctionPage />} />
          <Route path="/assessoria-leiloes-judiciais-imoveis-rio-de-janeiro/centro/apartamento/avenida-treze-de-maio-47/" element={<CentroTrezeDeMaio47AuctionPage />} />
          <Route path="/assessoria-leiloes-judiciais-imoveis-rio-de-janeiro/centro/apartamento/avenida-treze-de-maio-47" element={<CentroTrezeDeMaio47AuctionPage />} />

          {/* Alias da rota de assessoria em leilões */}
          <Route path="/assessoria-leiloes-judiciais-imoveis-rio-de-janeiro/" element={<ServiceDetail />} />
          <Route path="/assessoria-leiloes-judiciais-imoveis-rio-de-janeiro" element={<ServiceDetail />} />
          <Route path="/assessoria-leiloes-judiciais/" element={<ServiceDetail />} />
          <Route path="/assessoria-leiloes-judiciais" element={<ServiceDetail />} />

          {/* Páginas de serviços (com e sem prefixo /servicos/ e com/sem barra final) */}
          <Route path="/servicos/:slug/" element={<ServiceDetail />} />
          <Route path="/servicos/:slug" element={<ServiceDetail />} />
          <Route path="/:slug/" element={<ServiceDetail />} />
          <Route path="/:slug" element={<ServiceDetail />} />
        </Routes>
      </main>

      <Footer />

      {isAIModalOpen && (
        <AIDiagnosticModal 
          initialInput={initialAIInput}
          onClose={() => {
            setIsAIModalOpen(false);
            setInitialAIInput('');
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
