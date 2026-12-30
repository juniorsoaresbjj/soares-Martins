import React, { createContext, useContext, Suspense, lazy } from 'react';

export type RouteKey =
  | 'AIDiagnosticModal'
  | 'HistoryPage'
  | 'ServicesPage'
  | 'TeamPage'
  | 'ContactPage'
  | 'BlogPage'
  | 'ServiceDetail'
  | 'CopacabanaAuctionPage'
  | 'AtlanticaAuctionPage'
  | 'UrcaAuctionPage'
  | 'PradoJuniorAuctionPage'
  | 'NossaSenhoraCopacabanaAuctionPage'
  | 'SilveiraMartinsAuctionPage'
  | 'SilveiraMartins503AuctionPage'
  | 'VoluntariosPatriaAuctionPage'
  | 'HaddockLoboAuctionPage'
  | 'LeblonAuctionPage'
  | 'LeblonAtaulfoDePaiva50AuctionPage'
  | 'SiqueiraCamposAuctionPage'
  | 'LauroMullerAuctionPage'
  | 'GaveaAuctionPage'
  | 'PraiaBotafogo356AuctionPage'
  | 'SantaTeresaCostaBastos8AuctionPage'
  | 'SantaTeresaFranciscoMuratori30AuctionPage'
  | 'CentroRiachuelo220AuctionPage'
  | 'CentroGomesFreire740AuctionPage'
  | 'CopacabanaBarataRibeiro54AuctionPage'
  | 'CopacabanaBarataRibeiro105AuctionPage'
  | 'CopacabanaAtlantica3806AuctionPage'
  | 'CopacabanaHilarioDeGouveia132AuctionPage'
  | 'CopacabanaNossaSenhora903AuctionPage'
  | 'CopacabanaDomingosFerreira10AuctionPage'
  | 'CopacabanaDecioVilares265AuctionPage'
  | 'JardimBotanicoPenaChaves36AuctionPage'
  | 'GloriaSantoAmaro172AuctionPage'
  | 'CateteAndradePertence28AuctionPage'
  | 'CopacabanaPrincesaIsabel134AuctionPage'
  | 'IcaraiAlbertoTorres237AuctionPage'
  | 'LeblonSaboyaRibeiro60AuctionPage'
  | 'GaveaMarquesSaoVicente86AuctionPage'
  | 'FlamengoAlmiranteTamandare21AuctionPage'
  | 'TijucaSaoFranciscoXavier90AuctionPage'
  | 'TijucaDelgadoCarvalho75AuctionPage'
  | 'CopacabanaTonelero202AuctionPage'
  | 'CopacabanaSantaClara431AuctionPage'
  | 'LaranjeirasAuctionPage'
  | 'RioCompridoHaddockLobo117AuctionPage'
  | 'TijucaUruguai94AuctionPage'
  | 'CosmeVelhoSaoJudasTadeu6AuctionPage'
  | 'MaracanaDonaZulmira19AuctionPage'
  | 'CopacabanaMascarenhasMorais124AuctionPage'
  | 'CopacabanaNossaSenhoraCopacabana314AuctionPage'
  | 'CopacabanaMascarenhasMorais190AuctionPage'
  | 'CopacabanaSilvaCastro44AuctionPage'
  | 'SantaTeresaJoaquimMurtinho587AuctionPage'
  | 'SantaTeresaJulioOtoni254AuctionPage'
  | 'BarraDaTijucaLucioCosta6500AuctionPage'
  | 'BotafogoGuilherminaGuinle18AuctionPage'
  | 'FlamengoHonorioDeBarros23AuctionPage'
  | 'UrcaPortugal584AuctionPage'
  | 'MaracanaMoraisSilva51AuctionPage'
  | 'BotafogoPassagem159AuctionPage'
  | 'CentroLeandroMartins22AuctionPage'
  | 'FlamengoPraiaDoFlamengo284AuctionPage'
  | 'BarraRicardoMarinho300AuctionPage'
  | 'MaracanaAvenidaMaracana480AuctionPage'
  | 'BotafogoLauroMuller26AuctionPage'
  | 'RioCompridoPresidenteVargas3555AuctionPage'
  | 'IpanemaBaraoDaTorreAuctionPage'
  | 'UrcaCandidoGaffree166AuctionPage'
  | 'UrcaRamonFranco120AuctionPage'
  | 'LagoaFonteDaSaudade270AuctionPage'
  | 'LagoaHenriqueDodsworth133AuctionPage'
  | 'SaoConradoMendesMorais1400AuctionPage'
  | 'TijucaEnesDeSouza45AuctionPage'
  | 'BotafogoVoluntarios166AuctionPage'
  | 'HumaitaDaviCampista296AuctionPage'
  | 'HumaitaMarquesPorto77AuctionPage'
  | 'CopacabanaDuvivier50AuctionPage'
  | 'CopacabanaBarataRibeiro334AuctionPage'
  | 'CentroRioBranco185AuctionPage'
  | 'CentroEvaristoDaVeiga21AuctionPage'
  | 'CopacabanaSiqueiraCampos143AuctionPage'
  | 'CopacabanaBaraoDeIpanema105AuctionPage'
  | 'CopacabanaRaulPompeia240AuctionPage'
  | 'CentroNossaSenhoraFatima60AuctionPage'
  | 'FlamengoPraiaDoFlamengo12AuctionPage'
  | 'FlamengoMarquesDeAbrantes16AuctionPage'
  | 'BotafogoAlvaroRamos405AuctionPage'
  | 'BotafogoLauroMuller36Apto109AuctionPage'
  | 'IpanemaViscondePiraja188Apto602AuctionPage'
  | 'IpanemaViscondePiraja82Loja103AuctionPage'
  | 'NiteroiDuqueEstrada169AuctionPage'
  | 'IcaraiDominguesDeSa206AuctionPage'
  | 'BotafogoGeneralGoesMonteiro8AuctionPage'
  | 'LemeGustavoSampaio723AuctionPage'
  | 'SaoConradoEstradaDasCanoas722AuctionPage'
  | 'BarraDaTijucaAfonsoDeTaunay631AuctionPage'
  | 'Laranjeiras336AuctionPage'
  | 'LeblonGeneralUrquiza117AuctionPage'
  | 'TijucaBaraoDeItapagipe417AuctionPage'
  | 'JardimGuanabaraBrenoGuimaraes106AuctionPage'
  | 'IpanemaVinicius71AuctionPage'
  | 'CopacabanaSaFerreira188AuctionPage'
  | 'FlamengoRuiBarbosa408AuctionPage'
  | 'GaveaMajorRubensVaz97AuctionPage'
  | 'JardimBotanicoEuclidesFigueiredo91AuctionPage'
  | 'BotafogoSaoClemente262AuctionPage'
  | 'CopacabanaFranciscoSa38AuctionPage'
  | 'BotafogoMunizBarreto525AuctionPage'
  | 'HumaitaDesembargadorBurle55AuctionPage'
  | 'LaranjeirasSenadorCorreia37AuctionPage'
  | 'FlamengoPracaJoseDeAlencar5AuctionPage'
  | 'CopacabanaFigueiredoMagalhaes286AuctionPage'
  | 'TijucaSaoMiguel335AuctionPage'
  | 'LeblonCapitaoCesarDeAndrade168AuctionPage'
  | 'FlamengoCorreaDutra99AuctionPage'
  | 'CentroTrezeDeMaio47AuctionPage';

export type RouteComponentMap = Partial<Record<RouteKey, React.ComponentType<any>>>;

export const clientRouteLoaders: Record<RouteKey, () => Promise<{ default: React.ComponentType<any> }>> = {
  AIDiagnosticModal: () => import('../components/AIDiagnosticModal'),
  HistoryPage: () => import('../components/HistoryPage'),
  ServicesPage: () => import('../components/ServicesPage'),
  TeamPage: () => import('../components/TeamPage'),
  ContactPage: () => import('../components/ContactPage'),
  BlogPage: () => import('../components/BlogPage'),
  ServiceDetail: () => import('../components/ServiceDetail'),
  CopacabanaAuctionPage: () => import('../components/CopacabanaAuctionPage'),
  AtlanticaAuctionPage: () => import('../components/AtlanticaAuctionPage'),
  UrcaAuctionPage: () => import('../components/UrcaAuctionPage'),
  PradoJuniorAuctionPage: () => import('../components/PradoJuniorAuctionPage'),
  NossaSenhoraCopacabanaAuctionPage: () => import('../components/NossaSenhoraCopacabanaAuctionPage'),
  SilveiraMartinsAuctionPage: () => import('../components/SilveiraMartinsAuctionPage'),
  SilveiraMartins503AuctionPage: () => import('../components/SilveiraMartins503AuctionPage'),
  VoluntariosPatriaAuctionPage: () => import('../components/VoluntariosPatriaAuctionPage'),
  HaddockLoboAuctionPage: () => import('../components/HaddockLoboAuctionPage'),
  LeblonAuctionPage: () => import('../components/LeblonAuctionPage'),
  LeblonAtaulfoDePaiva50AuctionPage: () => import('../components/LeblonAtaulfoDePaiva50AuctionPage'),
  SiqueiraCamposAuctionPage: () => import('../components/SiqueiraCamposAuctionPage'),
  LauroMullerAuctionPage: () => import('../components/LauroMullerAuctionPage'),
  GaveaAuctionPage: () => import('../components/GaveaAuctionPage'),
  PraiaBotafogo356AuctionPage: () => import('../components/PraiaBotafogo356AuctionPage'),
  SantaTeresaCostaBastos8AuctionPage: () => import('../components/SantaTeresaCostaBastos8AuctionPage'),
  SantaTeresaFranciscoMuratori30AuctionPage: () => import('../components/SantaTeresaFranciscoMuratori30AuctionPage'),
  CentroRiachuelo220AuctionPage: () => import('../components/CentroRiachuelo220AuctionPage'),
  CentroGomesFreire740AuctionPage: () => import('../components/CentroGomesFreire740AuctionPage'),
  CopacabanaBarataRibeiro54AuctionPage: () => import('../components/CopacabanaBarataRibeiro54AuctionPage'),
  CopacabanaBarataRibeiro105AuctionPage: () => import('../components/CopacabanaBarataRibeiro105AuctionPage'),
  CopacabanaAtlantica3806AuctionPage: () => import('../components/CopacabanaAtlantica3806AuctionPage'),
  CopacabanaHilarioDeGouveia132AuctionPage: () => import('../components/CopacabanaHilarioDeGouveia132AuctionPage'),
  CopacabanaNossaSenhora903AuctionPage: () => import('../components/CopacabanaNossaSenhora903AuctionPage'),
  CopacabanaDomingosFerreira10AuctionPage: () => import('../components/CopacabanaDomingosFerreira10AuctionPage'),
  CopacabanaDecioVilares265AuctionPage: () => import('../components/CopacabanaDecioVilares265AuctionPage'),
  JardimBotanicoPenaChaves36AuctionPage: () => import('../components/JardimBotanicoPenaChaves36AuctionPage'),
  GloriaSantoAmaro172AuctionPage: () => import('../components/GloriaSantoAmaro172AuctionPage'),
  CateteAndradePertence28AuctionPage: () => import('../components/CateteAndradePertence28AuctionPage'),
  CopacabanaPrincesaIsabel134AuctionPage: () => import('../components/CopacabanaPrincesaIsabel134AuctionPage'),
  IcaraiAlbertoTorres237AuctionPage: () => import('../components/IcaraiAlbertoTorres237AuctionPage'),
  LeblonSaboyaRibeiro60AuctionPage: () => import('../components/LeblonSaboyaRibeiro60AuctionPage'),
  GaveaMarquesSaoVicente86AuctionPage: () => import('../components/GaveaMarquesSaoVicente86AuctionPage'),
  FlamengoAlmiranteTamandare21AuctionPage: () => import('../components/FlamengoAlmiranteTamandare21AuctionPage'),
  TijucaSaoFranciscoXavier90AuctionPage: () => import('../components/TijucaSaoFranciscoXavier90AuctionPage'),
  TijucaDelgadoCarvalho75AuctionPage: () => import('../components/TijucaDelgadoCarvalho75AuctionPage'),
  CopacabanaTonelero202AuctionPage: () => import('../components/CopacabanaTonelero202AuctionPage'),
  CopacabanaSantaClara431AuctionPage: () => import('../components/CopacabanaSantaClara431AuctionPage'),
  LaranjeirasAuctionPage: () => import('../components/LaranjeirasAuctionPage'),
  RioCompridoHaddockLobo117AuctionPage: () => import('../components/RioCompridoHaddockLobo117AuctionPage'),
  TijucaUruguai94AuctionPage: () => import('../components/TijucaUruguai94AuctionPage'),
  CosmeVelhoSaoJudasTadeu6AuctionPage: () => import('../components/CosmeVelhoSaoJudasTadeu6AuctionPage'),
  MaracanaDonaZulmira19AuctionPage: () => import('../components/MaracanaDonaZulmira19AuctionPage'),
  CopacabanaMascarenhasMorais124AuctionPage: () => import('../components/CopacabanaMascarenhasMorais124AuctionPage'),
  CopacabanaNossaSenhoraCopacabana314AuctionPage: () => import('../components/CopacabanaNossaSenhoraCopacabana314AuctionPage'),
  CopacabanaMascarenhasMorais190AuctionPage: () => import('../components/CopacabanaMascarenhasMorais190AuctionPage'),
  CopacabanaSilvaCastro44AuctionPage: () => import('../components/CopacabanaSilvaCastro44AuctionPage'),
  SantaTeresaJoaquimMurtinho587AuctionPage: () => import('../components/SantaTeresaJoaquimMurtinho587AuctionPage'),
  SantaTeresaJulioOtoni254AuctionPage: () => import('../components/SantaTeresaJulioOtoni254AuctionPage'),
  BarraDaTijucaLucioCosta6500AuctionPage: () => import('../components/BarraDaTijucaLucioCosta6500AuctionPage'),
  BotafogoGuilherminaGuinle18AuctionPage: () => import('../components/BotafogoGuilherminaGuinle18AuctionPage'),
  FlamengoHonorioDeBarros23AuctionPage: () => import('../components/FlamengoHonorioDeBarros23AuctionPage'),
  UrcaPortugal584AuctionPage: () => import('../components/UrcaPortugal584AuctionPage'),
  MaracanaMoraisSilva51AuctionPage: () => import('../components/MaracanaMoraisSilva51AuctionPage'),
  BotafogoPassagem159AuctionPage: () => import('../components/BotafogoPassagem159AuctionPage'),
  CentroLeandroMartins22AuctionPage: () => import('../components/CentroLeandroMartins22AuctionPage'),
  FlamengoPraiaDoFlamengo284AuctionPage: () => import('../components/FlamengoPraiaDoFlamengo284AuctionPage'),
  BarraRicardoMarinho300AuctionPage: () => import('../components/BarraRicardoMarinho300AuctionPage'),
  MaracanaAvenidaMaracana480AuctionPage: () => import('../components/MaracanaAvenidaMaracana480AuctionPage'),
  BotafogoLauroMuller26AuctionPage: () => import('../components/BotafogoLauroMuller26AuctionPage'),
  RioCompridoPresidenteVargas3555AuctionPage: () => import('../components/RioCompridoPresidenteVargas3555AuctionPage'),
  IpanemaBaraoDaTorreAuctionPage: () => import('../components/IpanemaBaraoDaTorreAuctionPage'),
  UrcaCandidoGaffree166AuctionPage: () => import('../components/UrcaCandidoGaffree166AuctionPage'),
  UrcaRamonFranco120AuctionPage: () => import('../components/UrcaRamonFranco120AuctionPage'),
  LagoaFonteDaSaudade270AuctionPage: () => import('../components/LagoaFonteDaSaudade270AuctionPage'),
  LagoaHenriqueDodsworth133AuctionPage: () => import('../components/LagoaHenriqueDodsworth133AuctionPage'),
  SaoConradoMendesMorais1400AuctionPage: () => import('../components/SaoConradoMendesMorais1400AuctionPage'),
  TijucaEnesDeSouza45AuctionPage: () => import('../components/TijucaEnesDeSouza45AuctionPage'),
  BotafogoVoluntarios166AuctionPage: () => import('../components/BotafogoVoluntarios166AuctionPage'),
  HumaitaDaviCampista296AuctionPage: () => import('../components/HumaitaDaviCampista296AuctionPage'),
  HumaitaMarquesPorto77AuctionPage: () => import('../components/HumaitaMarquesPorto77AuctionPage'),
  CopacabanaDuvivier50AuctionPage: () => import('../components/CopacabanaDuvivier50AuctionPage'),
  CopacabanaBarataRibeiro334AuctionPage: () => import('../components/CopacabanaBarataRibeiro334AuctionPage'),
  CentroRioBranco185AuctionPage: () => import('../components/CentroRioBranco185AuctionPage'),
  CentroEvaristoDaVeiga21AuctionPage: () => import('../components/CentroEvaristoDaVeiga21AuctionPage'),
  CopacabanaSiqueiraCampos143AuctionPage: () => import('../components/CopacabanaSiqueiraCampos143AuctionPage'),
  CopacabanaBaraoDeIpanema105AuctionPage: () => import('../components/CopacabanaBaraoDeIpanema105AuctionPage'),
  CopacabanaRaulPompeia240AuctionPage: () => import('../components/CopacabanaRaulPompeia240AuctionPage'),
  CentroNossaSenhoraFatima60AuctionPage: () => import('../components/CentroNossaSenhoraFatima60AuctionPage'),
  FlamengoPraiaDoFlamengo12AuctionPage: () => import('../components/FlamengoPraiaDoFlamengo12AuctionPage'),
  FlamengoMarquesDeAbrantes16AuctionPage: () => import('../components/FlamengoMarquesDeAbrantes16AuctionPage'),
  BotafogoAlvaroRamos405AuctionPage: () => import('../components/BotafogoAlvaroRamos405AuctionPage'),
  BotafogoLauroMuller36Apto109AuctionPage: () => import('../components/BotafogoLauroMuller36Apto109AuctionPage'),
  IpanemaViscondePiraja188Apto602AuctionPage: () => import('../components/IpanemaViscondePiraja188Apto602AuctionPage'),
  IpanemaViscondePiraja82Loja103AuctionPage: () => import('../components/IpanemaViscondePiraja82Loja103AuctionPage'),
  NiteroiDuqueEstrada169AuctionPage: () => import('../components/NiteroiDuqueEstrada169AuctionPage'),
  IcaraiDominguesDeSa206AuctionPage: () => import('../components/IcaraiDominguesDeSa206AuctionPage'),
  BotafogoGeneralGoesMonteiro8AuctionPage: () => import('../components/BotafogoGeneralGoesMonteiro8AuctionPage'),
  LemeGustavoSampaio723AuctionPage: () => import('../components/LemeGustavoSampaio723AuctionPage'),
  SaoConradoEstradaDasCanoas722AuctionPage: () => import('../components/SaoConradoEstradaDasCanoas722AuctionPage'),
  BarraDaTijucaAfonsoDeTaunay631AuctionPage: () => import('../components/BarraDaTijucaAfonsoDeTaunay631AuctionPage'),
  Laranjeiras336AuctionPage: () => import('../components/Laranjeiras336AuctionPage'),
  LeblonGeneralUrquiza117AuctionPage: () => import('../components/LeblonGeneralUrquiza117AuctionPage'),
  TijucaBaraoDeItapagipe417AuctionPage: () => import('../components/TijucaBaraoDeItapagipe417AuctionPage'),
  JardimGuanabaraBrenoGuimaraes106AuctionPage: () => import('../components/JardimGuanabaraBrenoGuimaraes106AuctionPage'),
  IpanemaVinicius71AuctionPage: () => import('../components/IpanemaVinicius71AuctionPage'),
  CopacabanaSaFerreira188AuctionPage: () => import('../components/CopacabanaSaFerreira188AuctionPage'),
  FlamengoRuiBarbosa408AuctionPage: () => import('../components/FlamengoRuiBarbosa408AuctionPage'),
  GaveaMajorRubensVaz97AuctionPage: () => import('../components/GaveaMajorRubensVaz97AuctionPage'),
  JardimBotanicoEuclidesFigueiredo91AuctionPage: () => import('../components/JardimBotanicoEuclidesFigueiredo91AuctionPage'),
  BotafogoSaoClemente262AuctionPage: () => import('../components/BotafogoSaoClemente262AuctionPage'),
  CopacabanaFranciscoSa38AuctionPage: () => import('../components/CopacabanaFranciscoSa38AuctionPage'),
  BotafogoMunizBarreto525AuctionPage: () => import('../components/BotafogoMunizBarreto525AuctionPage'),
  HumaitaDesembargadorBurle55AuctionPage: () => import('../components/HumaitaDesembargadorBurle55AuctionPage'),
  LaranjeirasSenadorCorreia37AuctionPage: () => import('../components/LaranjeirasSenadorCorreia37AuctionPage'),
  FlamengoPracaJoseDeAlencar5AuctionPage: () => import('../components/FlamengoPracaJoseDeAlencar5AuctionPage'),
  CopacabanaFigueiredoMagalhaes286AuctionPage: () => import('../components/CopacabanaFigueiredoMagalhaes286AuctionPage'),
  TijucaSaoMiguel335AuctionPage: () => import('../components/TijucaSaoMiguel335AuctionPage'),
  LeblonCapitaoCesarDeAndrade168AuctionPage: () => import('../components/LeblonCapitaoCesarDeAndrade168AuctionPage'),
  FlamengoCorreaDutra99AuctionPage: () => import('../components/FlamengoCorreaDutra99AuctionPage'),
  CentroTrezeDeMaio47AuctionPage: () => import('../components/CentroTrezeDeMaio47AuctionPage'),
};

const lazyComponentCache: Partial<Record<RouteKey, React.LazyExoticComponent<React.ComponentType<any>>>> = {};

function getLazyComponent(key: RouteKey) {
  if (!lazyComponentCache[key]) {
    lazyComponentCache[key] = lazy(clientRouteLoaders[key]);
  }
  return lazyComponentCache[key]!;
}

const RouteComponentsContext = createContext<RouteComponentMap>({});

export const RouteComponentsProvider: React.FC<{
  value: RouteComponentMap;
  children: React.ReactNode;
}> = ({ value, children }) => (
  <RouteComponentsContext.Provider value={value}>
    {children}
  </RouteComponentsContext.Provider>
);

export const RouteFallback: React.FC = () => (
  <div className="min-h-screen bg-midnight" aria-hidden="true" />
);

export const AsyncRoute: React.FC<{
  routeKey: RouteKey;
  componentProps?: Record<string, any>;
  fallback?: React.ReactNode;
}> = ({ routeKey, componentProps = {}, fallback }) => {
  const preloaded = useContext(RouteComponentsContext);
  const SyncComp = preloaded[routeKey];
  if (SyncComp) {
    return <SyncComp {...componentProps} />;
  }
  const LazyComp = getLazyComponent(routeKey);
  return (
    <Suspense fallback={fallback ?? <RouteFallback />}>
      <LazyComp {...componentProps} />
    </Suspense>
  );
};

const EXACT_ROUTE_KEYS: Record<string, RouteKey> = {
  '/assessoria-leiloes-judiciais-imoveis-rio-de-janeiro': 'ServiceDetail',
  '/assessoria-leiloes-judiciais-imoveis-rio-de-janeiro/arrematados': 'ServiceDetail',
  '/assessoria-leiloes-judiciais-imoveis-rio-de-janeiro/barra-da-tijuca/apartamento/avenida-afonso-de-taunay-631': 'BarraDaTijucaAfonsoDeTaunay631AuctionPage',
  '/assessoria-leiloes-judiciais-imoveis-rio-de-janeiro/barra-da-tijuca/apartamento/avenida-afonso-de-taunay-631-apto-101': 'BarraDaTijucaAfonsoDeTaunay631AuctionPage',
  '/assessoria-leiloes-judiciais-imoveis-rio-de-janeiro/barra-da-tijuca/apartamento/avenida-jornalista-ricardo-marinho-300': 'BarraRicardoMarinho300AuctionPage',
  '/assessoria-leiloes-judiciais-imoveis-rio-de-janeiro/barra-da-tijuca/apartamento/avenida-jornalista-ricardo-marinho-300-apto-312': 'BarraRicardoMarinho300AuctionPage',
  '/assessoria-leiloes-judiciais-imoveis-rio-de-janeiro/barra-da-tijuca/apartamento/avenida-lucio-costa-6500': 'BarraDaTijucaLucioCosta6500AuctionPage',
  '/assessoria-leiloes-judiciais-imoveis-rio-de-janeiro/barra-da-tijuca/apartamento/avenida-lucio-costa-6500-apto-203': 'BarraDaTijucaLucioCosta6500AuctionPage',
  '/assessoria-leiloes-judiciais-imoveis-rio-de-janeiro/botafogo/apartamento/praia-de-botafogo-356': 'PraiaBotafogo356AuctionPage',
  '/assessoria-leiloes-judiciais-imoveis-rio-de-janeiro/botafogo/apartamento/rua-alvaro-ramos-405': 'BotafogoAlvaroRamos405AuctionPage',
  '/assessoria-leiloes-judiciais-imoveis-rio-de-janeiro/botafogo/apartamento/rua-alvaro-ramos-405-bloco-1-apto-1804': 'BotafogoAlvaroRamos405AuctionPage',
  '/assessoria-leiloes-judiciais-imoveis-rio-de-janeiro/botafogo/apartamento/rua-da-passagem-159': 'BotafogoPassagem159AuctionPage',
  '/assessoria-leiloes-judiciais-imoveis-rio-de-janeiro/botafogo/apartamento/rua-da-passagem-159-apto-803': 'BotafogoPassagem159AuctionPage',
  '/assessoria-leiloes-judiciais-imoveis-rio-de-janeiro/botafogo/apartamento/rua-general-goes-monteiro-8': 'BotafogoGeneralGoesMonteiro8AuctionPage',
  '/assessoria-leiloes-judiciais-imoveis-rio-de-janeiro/botafogo/apartamento/rua-general-goes-monteiro-8-bloco-f-apto-203': 'BotafogoGeneralGoesMonteiro8AuctionPage',
  '/assessoria-leiloes-judiciais-imoveis-rio-de-janeiro/botafogo/apartamento/rua-guilhermina-guinle-18': 'BotafogoGuilherminaGuinle18AuctionPage',
  '/assessoria-leiloes-judiciais-imoveis-rio-de-janeiro/botafogo/apartamento/rua-guilhermina-guinle-18-apto-401': 'BotafogoGuilherminaGuinle18AuctionPage',
  '/assessoria-leiloes-judiciais-imoveis-rio-de-janeiro/botafogo/apartamento/rua-lauro-muller-26': 'BotafogoLauroMuller26AuctionPage',
  '/assessoria-leiloes-judiciais-imoveis-rio-de-janeiro/botafogo/apartamento/rua-lauro-muller-26-apto-1001': 'BotafogoLauroMuller26AuctionPage',
  '/assessoria-leiloes-judiciais-imoveis-rio-de-janeiro/botafogo/apartamento/rua-lauro-muller-36': 'LauroMullerAuctionPage',
  '/assessoria-leiloes-judiciais-imoveis-rio-de-janeiro/botafogo/apartamento/rua-lauro-muller-36-apto-109': 'BotafogoLauroMuller36Apto109AuctionPage',
  '/assessoria-leiloes-judiciais-imoveis-rio-de-janeiro/botafogo/apartamento/rua-muniz-barreto-525': 'BotafogoMunizBarreto525AuctionPage',
  '/assessoria-leiloes-judiciais-imoveis-rio-de-janeiro/botafogo/apartamento/rua-muniz-barreto-525-apto-301': 'BotafogoMunizBarreto525AuctionPage',
  '/assessoria-leiloes-judiciais-imoveis-rio-de-janeiro/botafogo/apartamento/rua-sao-clemente-262': 'BotafogoSaoClemente262AuctionPage',
  '/assessoria-leiloes-judiciais-imoveis-rio-de-janeiro/botafogo/apartamento/rua-sao-clemente-262-bloco-2-apto-1009': 'BotafogoSaoClemente262AuctionPage',
  '/assessoria-leiloes-judiciais-imoveis-rio-de-janeiro/botafogo/apartamento/rua-voluntarios-da-patria-166': 'BotafogoVoluntarios166AuctionPage',
  '/assessoria-leiloes-judiciais-imoveis-rio-de-janeiro/botafogo/apartamento/rua-voluntarios-da-patria-166-apto-203': 'BotafogoVoluntarios166AuctionPage',
  '/assessoria-leiloes-judiciais-imoveis-rio-de-janeiro/botafogo/apartamento/rua-voluntarios-da-patria-381-apto-305': 'VoluntariosPatriaAuctionPage',
  '/assessoria-leiloes-judiciais-imoveis-rio-de-janeiro/catete/apartamento/rua-andrade-pertence-28': 'CateteAndradePertence28AuctionPage',
  '/assessoria-leiloes-judiciais-imoveis-rio-de-janeiro/catete/apartamento/rua-andrade-pertence-28-apto-704': 'CateteAndradePertence28AuctionPage',
  '/assessoria-leiloes-judiciais-imoveis-rio-de-janeiro/catete/apartamento/rua-silveira-martins-140': 'SilveiraMartinsAuctionPage',
  '/assessoria-leiloes-judiciais-imoveis-rio-de-janeiro/catete/apartamento/rua-silveira-martins-140-apto-503': 'SilveiraMartins503AuctionPage',
  '/assessoria-leiloes-judiciais-imoveis-rio-de-janeiro/centro/apartamento/av-gomes-freire-740-apto-202': 'CentroGomesFreire740AuctionPage',
  '/assessoria-leiloes-judiciais-imoveis-rio-de-janeiro/centro/apartamento/avenida-gomes-freire-740': 'CentroGomesFreire740AuctionPage',
  '/assessoria-leiloes-judiciais-imoveis-rio-de-janeiro/centro/apartamento/avenida-gomes-freire-740-apto-202': 'CentroGomesFreire740AuctionPage',
  '/assessoria-leiloes-judiciais-imoveis-rio-de-janeiro/centro/apartamento/avenida-nossa-senhora-de-fatima-60': 'CentroNossaSenhoraFatima60AuctionPage',
  '/assessoria-leiloes-judiciais-imoveis-rio-de-janeiro/centro/apartamento/avenida-nossa-senhora-de-fatima-60-apto-501': 'CentroNossaSenhoraFatima60AuctionPage',
  '/assessoria-leiloes-judiciais-imoveis-rio-de-janeiro/centro/apartamento/avenida-rio-branco-185': 'CentroRioBranco185AuctionPage',
  '/assessoria-leiloes-judiciais-imoveis-rio-de-janeiro/centro/apartamento/avenida-rio-branco-185-apto-1224': 'CentroRioBranco185AuctionPage',
  '/assessoria-leiloes-judiciais-imoveis-rio-de-janeiro/centro/apartamento/avenida-treze-de-maio-47': 'CentroTrezeDeMaio47AuctionPage',
  '/assessoria-leiloes-judiciais-imoveis-rio-de-janeiro/centro/apartamento/avenida-treze-de-maio-47-apto-1808': 'CentroTrezeDeMaio47AuctionPage',
  '/assessoria-leiloes-judiciais-imoveis-rio-de-janeiro/centro/apartamento/gomes-freire-740-apto-202': 'CentroGomesFreire740AuctionPage',
  '/assessoria-leiloes-judiciais-imoveis-rio-de-janeiro/centro/apartamento/rua-evaristo-da-veiga-21': 'CentroEvaristoDaVeiga21AuctionPage',
  '/assessoria-leiloes-judiciais-imoveis-rio-de-janeiro/centro/apartamento/rua-evaristo-da-veiga-21-apto-503': 'CentroEvaristoDaVeiga21AuctionPage',
  '/assessoria-leiloes-judiciais-imoveis-rio-de-janeiro/centro/apartamento/rua-leandro-martins-22': 'CentroLeandroMartins22AuctionPage',
  '/assessoria-leiloes-judiciais-imoveis-rio-de-janeiro/centro/apartamento/rua-leandro-martins-22-apto-620': 'CentroLeandroMartins22AuctionPage',
  '/assessoria-leiloes-judiciais-imoveis-rio-de-janeiro/centro/apartamento/rua-riachuelo-220': 'CentroRiachuelo220AuctionPage',
  '/assessoria-leiloes-judiciais-imoveis-rio-de-janeiro/copacabana/apartamento/avenida-atlantica-2376': 'AtlanticaAuctionPage',
  '/assessoria-leiloes-judiciais-imoveis-rio-de-janeiro/copacabana/apartamento/avenida-atlantica-3806': 'CopacabanaAtlantica3806AuctionPage',
  '/assessoria-leiloes-judiciais-imoveis-rio-de-janeiro/copacabana/apartamento/avenida-atlantica-3806-apto-312': 'CopacabanaAtlantica3806AuctionPage',
  '/assessoria-leiloes-judiciais-imoveis-rio-de-janeiro/copacabana/apartamento/avenida-nossa-senhora-de-copacabana-1003': 'NossaSenhoraCopacabanaAuctionPage',
  '/assessoria-leiloes-judiciais-imoveis-rio-de-janeiro/copacabana/apartamento/avenida-nossa-senhora-de-copacabana-314': 'CopacabanaNossaSenhoraCopacabana314AuctionPage',
  '/assessoria-leiloes-judiciais-imoveis-rio-de-janeiro/copacabana/apartamento/avenida-nossa-senhora-de-copacabana-314-apto-1101': 'CopacabanaNossaSenhoraCopacabana314AuctionPage',
  '/assessoria-leiloes-judiciais-imoveis-rio-de-janeiro/copacabana/apartamento/avenida-nossa-senhora-de-copacabana-903': 'CopacabanaNossaSenhora903AuctionPage',
  '/assessoria-leiloes-judiciais-imoveis-rio-de-janeiro/copacabana/apartamento/avenida-nossa-senhora-de-copacabana-903-apto-301': 'CopacabanaNossaSenhora903AuctionPage',
  '/assessoria-leiloes-judiciais-imoveis-rio-de-janeiro/copacabana/apartamento/avenida-prado-junior-298': 'PradoJuniorAuctionPage',
  '/assessoria-leiloes-judiciais-imoveis-rio-de-janeiro/copacabana/apartamento/avenida-princesa-isabel-134': 'CopacabanaPrincesaIsabel134AuctionPage',
  '/assessoria-leiloes-judiciais-imoveis-rio-de-janeiro/copacabana/apartamento/avenida-princesa-isabel-134-apto-801': 'CopacabanaPrincesaIsabel134AuctionPage',
  '/assessoria-leiloes-judiciais-imoveis-rio-de-janeiro/copacabana/apartamento/barata-ribeiro-105-apto-801': 'CopacabanaBarataRibeiro105AuctionPage',
  '/assessoria-leiloes-judiciais-imoveis-rio-de-janeiro/copacabana/apartamento/barata-ribeiro-54-apto-301': 'CopacabanaBarataRibeiro54AuctionPage',
  '/assessoria-leiloes-judiciais-imoveis-rio-de-janeiro/copacabana/apartamento/rua-barao-de-ipanema-105': 'CopacabanaBaraoDeIpanema105AuctionPage',
  '/assessoria-leiloes-judiciais-imoveis-rio-de-janeiro/copacabana/apartamento/rua-barao-de-ipanema-105-apto-604': 'CopacabanaBaraoDeIpanema105AuctionPage',
  '/assessoria-leiloes-judiciais-imoveis-rio-de-janeiro/copacabana/apartamento/rua-barata-ribeiro-105': 'CopacabanaBarataRibeiro105AuctionPage',
  '/assessoria-leiloes-judiciais-imoveis-rio-de-janeiro/copacabana/apartamento/rua-barata-ribeiro-105-apto-801': 'CopacabanaBarataRibeiro105AuctionPage',
  '/assessoria-leiloes-judiciais-imoveis-rio-de-janeiro/copacabana/apartamento/rua-barata-ribeiro-334': 'CopacabanaBarataRibeiro334AuctionPage',
  '/assessoria-leiloes-judiciais-imoveis-rio-de-janeiro/copacabana/apartamento/rua-barata-ribeiro-334-apto-303': 'CopacabanaBarataRibeiro334AuctionPage',
  '/assessoria-leiloes-judiciais-imoveis-rio-de-janeiro/copacabana/apartamento/rua-barata-ribeiro-54': 'CopacabanaBarataRibeiro54AuctionPage',
  '/assessoria-leiloes-judiciais-imoveis-rio-de-janeiro/copacabana/apartamento/rua-barata-ribeiro-54-apto-301': 'CopacabanaBarataRibeiro54AuctionPage',
  '/assessoria-leiloes-judiciais-imoveis-rio-de-janeiro/copacabana/apartamento/rua-decio-vilares-265': 'CopacabanaDecioVilares265AuctionPage',
  '/assessoria-leiloes-judiciais-imoveis-rio-de-janeiro/copacabana/apartamento/rua-decio-vilares-265-apto-304': 'CopacabanaDecioVilares265AuctionPage',
  '/assessoria-leiloes-judiciais-imoveis-rio-de-janeiro/copacabana/apartamento/rua-domingos-ferreira-10': 'CopacabanaDomingosFerreira10AuctionPage',
  '/assessoria-leiloes-judiciais-imoveis-rio-de-janeiro/copacabana/apartamento/rua-domingos-ferreira-10-apto-1002': 'CopacabanaDomingosFerreira10AuctionPage',
  '/assessoria-leiloes-judiciais-imoveis-rio-de-janeiro/copacabana/apartamento/rua-duvivier-50': 'CopacabanaDuvivier50AuctionPage',
  '/assessoria-leiloes-judiciais-imoveis-rio-de-janeiro/copacabana/apartamento/rua-duvivier-50-apto-201': 'CopacabanaDuvivier50AuctionPage',
  '/assessoria-leiloes-judiciais-imoveis-rio-de-janeiro/copacabana/apartamento/rua-figueiredo-magalhaes-286-sala-612': 'CopacabanaFigueiredoMagalhaes286AuctionPage',
  '/assessoria-leiloes-judiciais-imoveis-rio-de-janeiro/copacabana/apartamento/rua-francisco-sa-38': 'CopacabanaFranciscoSa38AuctionPage',
  '/assessoria-leiloes-judiciais-imoveis-rio-de-janeiro/copacabana/apartamento/rua-francisco-sa-38-apto-205': 'CopacabanaFranciscoSa38AuctionPage',
  '/assessoria-leiloes-judiciais-imoveis-rio-de-janeiro/copacabana/apartamento/rua-hilario-de-gouveia-132': 'CopacabanaHilarioDeGouveia132AuctionPage',
  '/assessoria-leiloes-judiciais-imoveis-rio-de-janeiro/copacabana/apartamento/rua-hilario-de-gouveia-132-apto-502': 'CopacabanaHilarioDeGouveia132AuctionPage',
  '/assessoria-leiloes-judiciais-imoveis-rio-de-janeiro/copacabana/apartamento/rua-marechal-mascarenhas-de-moraes-124': 'CopacabanaMascarenhasMorais124AuctionPage',
  '/assessoria-leiloes-judiciais-imoveis-rio-de-janeiro/copacabana/apartamento/rua-marechal-mascarenhas-de-moraes-124-apto-102': 'CopacabanaMascarenhasMorais124AuctionPage',
  '/assessoria-leiloes-judiciais-imoveis-rio-de-janeiro/copacabana/apartamento/rua-marechal-mascarenhas-de-morais-124-apto-102': 'CopacabanaMascarenhasMorais124AuctionPage',
  '/assessoria-leiloes-judiciais-imoveis-rio-de-janeiro/copacabana/apartamento/rua-marechal-mascarenhas-de-morais-190': 'CopacabanaMascarenhasMorais190AuctionPage',
  '/assessoria-leiloes-judiciais-imoveis-rio-de-janeiro/copacabana/apartamento/rua-marechal-mascarenhas-de-morais-190-apto-703': 'CopacabanaMascarenhasMorais190AuctionPage',
  '/assessoria-leiloes-judiciais-imoveis-rio-de-janeiro/copacabana/apartamento/rua-ministro-viveiros-de-castro-32': 'CopacabanaAuctionPage',
  '/assessoria-leiloes-judiciais-imoveis-rio-de-janeiro/copacabana/apartamento/rua-raul-pompeia-240': 'CopacabanaRaulPompeia240AuctionPage',
  '/assessoria-leiloes-judiciais-imoveis-rio-de-janeiro/copacabana/apartamento/rua-raul-pompeia-240-apto-702': 'CopacabanaRaulPompeia240AuctionPage',
  '/assessoria-leiloes-judiciais-imoveis-rio-de-janeiro/copacabana/apartamento/rua-sa-ferreira-188': 'CopacabanaSaFerreira188AuctionPage',
  '/assessoria-leiloes-judiciais-imoveis-rio-de-janeiro/copacabana/apartamento/rua-sa-ferreira-188-apto-804': 'CopacabanaSaFerreira188AuctionPage',
  '/assessoria-leiloes-judiciais-imoveis-rio-de-janeiro/copacabana/apartamento/rua-santa-clara-431-apto-704': 'CopacabanaSantaClara431AuctionPage',
  '/assessoria-leiloes-judiciais-imoveis-rio-de-janeiro/copacabana/apartamento/rua-siqueira-campos-143': 'CopacabanaSiqueiraCampos143AuctionPage',
  '/assessoria-leiloes-judiciais-imoveis-rio-de-janeiro/copacabana/apartamento/rua-siqueira-campos-143-apto-740': 'CopacabanaSiqueiraCampos143AuctionPage',
  '/assessoria-leiloes-judiciais-imoveis-rio-de-janeiro/copacabana/apartamento/rua-siqueira-campos-43': 'SiqueiraCamposAuctionPage',
  '/assessoria-leiloes-judiciais-imoveis-rio-de-janeiro/copacabana/cobertura/rua-silva-castro-44': 'CopacabanaSilvaCastro44AuctionPage',
  '/assessoria-leiloes-judiciais-imoveis-rio-de-janeiro/copacabana/cobertura/rua-silva-castro-44-apto-1001': 'CopacabanaSilvaCastro44AuctionPage',
  '/assessoria-leiloes-judiciais-imoveis-rio-de-janeiro/copacabana/hotel/rua-tonelero-202': 'CopacabanaTonelero202AuctionPage',
  '/assessoria-leiloes-judiciais-imoveis-rio-de-janeiro/copacabana/predio-comercial/rua-tonelero-202': 'CopacabanaTonelero202AuctionPage',
  '/assessoria-leiloes-judiciais-imoveis-rio-de-janeiro/copacabana/sala/rua-figueiredo-magalhaes-286': 'CopacabanaFigueiredoMagalhaes286AuctionPage',
  '/assessoria-leiloes-judiciais-imoveis-rio-de-janeiro/copacabana/sala/rua-figueiredo-magalhaes-286-sala-612': 'CopacabanaFigueiredoMagalhaes286AuctionPage',
  '/assessoria-leiloes-judiciais-imoveis-rio-de-janeiro/cosme-velho/cobertura/praca-sao-judas-tadeu-6': 'CosmeVelhoSaoJudasTadeu6AuctionPage',
  '/assessoria-leiloes-judiciais-imoveis-rio-de-janeiro/cosme-velho/cobertura/praca-sao-judas-tadeu-6-apto-601': 'CosmeVelhoSaoJudasTadeu6AuctionPage',
  '/assessoria-leiloes-judiciais-imoveis-rio-de-janeiro/flamengo/apartamento/avenida-rui-barbosa-408': 'FlamengoRuiBarbosa408AuctionPage',
  '/assessoria-leiloes-judiciais-imoveis-rio-de-janeiro/flamengo/apartamento/avenida-rui-barbosa-408-apto-201': 'FlamengoRuiBarbosa408AuctionPage',
  '/assessoria-leiloes-judiciais-imoveis-rio-de-janeiro/flamengo/apartamento/praca-jose-de-alencar-5': 'FlamengoPracaJoseDeAlencar5AuctionPage',
  '/assessoria-leiloes-judiciais-imoveis-rio-de-janeiro/flamengo/apartamento/praca-jose-de-alencar-5-apto-215': 'FlamengoPracaJoseDeAlencar5AuctionPage',
  '/assessoria-leiloes-judiciais-imoveis-rio-de-janeiro/flamengo/apartamento/praia-do-flamengo-12': 'FlamengoPraiaDoFlamengo12AuctionPage',
  '/assessoria-leiloes-judiciais-imoveis-rio-de-janeiro/flamengo/apartamento/praia-do-flamengo-12-apto-306': 'FlamengoPraiaDoFlamengo12AuctionPage',
  '/assessoria-leiloes-judiciais-imoveis-rio-de-janeiro/flamengo/apartamento/praia-do-flamengo-284': 'FlamengoPraiaDoFlamengo284AuctionPage',
  '/assessoria-leiloes-judiciais-imoveis-rio-de-janeiro/flamengo/apartamento/praia-do-flamengo-284-apto-301': 'FlamengoPraiaDoFlamengo284AuctionPage',
  '/assessoria-leiloes-judiciais-imoveis-rio-de-janeiro/flamengo/apartamento/rua-almirante-tamandare-21': 'FlamengoAlmiranteTamandare21AuctionPage',
  '/assessoria-leiloes-judiciais-imoveis-rio-de-janeiro/flamengo/apartamento/rua-almirante-tamandare-21-apto-1101': 'FlamengoAlmiranteTamandare21AuctionPage',
  '/assessoria-leiloes-judiciais-imoveis-rio-de-janeiro/flamengo/apartamento/rua-correa-dutra-99': 'FlamengoCorreaDutra99AuctionPage',
  '/assessoria-leiloes-judiciais-imoveis-rio-de-janeiro/flamengo/apartamento/rua-correa-dutra-99-apto-803': 'FlamengoCorreaDutra99AuctionPage',
  '/assessoria-leiloes-judiciais-imoveis-rio-de-janeiro/flamengo/apartamento/rua-honorio-de-barros-23': 'FlamengoHonorioDeBarros23AuctionPage',
  '/assessoria-leiloes-judiciais-imoveis-rio-de-janeiro/flamengo/apartamento/rua-honorio-de-barros-23-apto-601': 'FlamengoHonorioDeBarros23AuctionPage',
  '/assessoria-leiloes-judiciais-imoveis-rio-de-janeiro/flamengo/apartamento/rua-marques-de-abrantes-16': 'FlamengoMarquesDeAbrantes16AuctionPage',
  '/assessoria-leiloes-judiciais-imoveis-rio-de-janeiro/flamengo/apartamento/rua-marques-de-abrantes-16-apto-203': 'FlamengoMarquesDeAbrantes16AuctionPage',
  '/assessoria-leiloes-judiciais-imoveis-rio-de-janeiro/gavea/apartamento/rua-major-rubens-vaz-97': 'GaveaMajorRubensVaz97AuctionPage',
  '/assessoria-leiloes-judiciais-imoveis-rio-de-janeiro/gavea/apartamento/rua-major-rubens-vaz-97-apto-201': 'GaveaMajorRubensVaz97AuctionPage',
  '/assessoria-leiloes-judiciais-imoveis-rio-de-janeiro/gavea/apartamento/rua-marques-de-sao-vicente-86': 'GaveaMarquesSaoVicente86AuctionPage',
  '/assessoria-leiloes-judiciais-imoveis-rio-de-janeiro/gavea/apartamento/rua-marques-de-sao-vicente-86-apto-104': 'GaveaMarquesSaoVicente86AuctionPage',
  '/assessoria-leiloes-judiciais-imoveis-rio-de-janeiro/gavea/apartamento/rua-vice-governador-rubens-berardo-175': 'GaveaAuctionPage',
  '/assessoria-leiloes-judiciais-imoveis-rio-de-janeiro/gloria/apartamento/rua-santo-amaro-172': 'GloriaSantoAmaro172AuctionPage',
  '/assessoria-leiloes-judiciais-imoveis-rio-de-janeiro/gloria/apartamento/rua-santo-amaro-172-apto-205': 'GloriaSantoAmaro172AuctionPage',
  '/assessoria-leiloes-judiciais-imoveis-rio-de-janeiro/humaita/apartamento/rua-davi-campista-296': 'HumaitaDaviCampista296AuctionPage',
  '/assessoria-leiloes-judiciais-imoveis-rio-de-janeiro/humaita/apartamento/rua-davi-campista-296-apto-603': 'HumaitaDaviCampista296AuctionPage',
  '/assessoria-leiloes-judiciais-imoveis-rio-de-janeiro/humaita/apartamento/rua-desembargador-burle-55': 'HumaitaDesembargadorBurle55AuctionPage',
  '/assessoria-leiloes-judiciais-imoveis-rio-de-janeiro/humaita/apartamento/rua-desembargador-burle-55-apto-302': 'HumaitaDesembargadorBurle55AuctionPage',
  '/assessoria-leiloes-judiciais-imoveis-rio-de-janeiro/humaita/cobertura/rua-engenheiro-marques-porto-77': 'HumaitaMarquesPorto77AuctionPage',
  '/assessoria-leiloes-judiciais-imoveis-rio-de-janeiro/humaita/cobertura/rua-engenheiro-marques-porto-77-cobertura-01': 'HumaitaMarquesPorto77AuctionPage',
  '/assessoria-leiloes-judiciais-imoveis-rio-de-janeiro/icarai/apartamento/avenida-jornalista-alberto-francisco-torres-237': 'IcaraiAlbertoTorres237AuctionPage',
  '/assessoria-leiloes-judiciais-imoveis-rio-de-janeiro/icarai/apartamento/avenida-jornalista-alberto-francisco-torres-237-apto-1004': 'IcaraiAlbertoTorres237AuctionPage',
  '/assessoria-leiloes-judiciais-imoveis-rio-de-janeiro/icarai/apartamento/rua-domingues-de-sa-206': 'IcaraiDominguesDeSa206AuctionPage',
  '/assessoria-leiloes-judiciais-imoveis-rio-de-janeiro/icarai/apartamento/rua-domingues-de-sa-206-apto-1501': 'IcaraiDominguesDeSa206AuctionPage',
  '/assessoria-leiloes-judiciais-imoveis-rio-de-janeiro/icarai/apartamento/rua-domingues-de-sa-206-bloco-02-apto-1501': 'IcaraiDominguesDeSa206AuctionPage',
  '/assessoria-leiloes-judiciais-imoveis-rio-de-janeiro/ipanema/apartamento/rua-barao-da-torre-292': 'IpanemaBaraoDaTorreAuctionPage',
  '/assessoria-leiloes-judiciais-imoveis-rio-de-janeiro/ipanema/apartamento/rua-barao-da-torre-292-apto-404': 'IpanemaBaraoDaTorreAuctionPage',
  '/assessoria-leiloes-judiciais-imoveis-rio-de-janeiro/ipanema/apartamento/rua-vinicius-de-moraes-71': 'IpanemaVinicius71AuctionPage',
  '/assessoria-leiloes-judiciais-imoveis-rio-de-janeiro/ipanema/apartamento/rua-vinicius-de-moraes-71-apto-402': 'IpanemaVinicius71AuctionPage',
  '/assessoria-leiloes-judiciais-imoveis-rio-de-janeiro/ipanema/apartamento/rua-visconde-de-piraja-188': 'IpanemaViscondePiraja188Apto602AuctionPage',
  '/assessoria-leiloes-judiciais-imoveis-rio-de-janeiro/ipanema/apartamento/rua-visconde-de-piraja-188-apto-602': 'IpanemaViscondePiraja188Apto602AuctionPage',
  '/assessoria-leiloes-judiciais-imoveis-rio-de-janeiro/ipanema/apartamento/rua-visconde-de-piraja-82': 'IpanemaViscondePiraja82Loja103AuctionPage',
  '/assessoria-leiloes-judiciais-imoveis-rio-de-janeiro/ipanema/apartamento/rua-visconde-de-piraja-82-loja-103': 'IpanemaViscondePiraja82Loja103AuctionPage',
  '/assessoria-leiloes-judiciais-imoveis-rio-de-janeiro/ipanema/imovel/rua-visconde-de-piraja-82-loja-103': 'IpanemaViscondePiraja82Loja103AuctionPage',
  '/assessoria-leiloes-judiciais-imoveis-rio-de-janeiro/ipanema/loja/rua-visconde-de-piraja-82': 'IpanemaViscondePiraja82Loja103AuctionPage',
  '/assessoria-leiloes-judiciais-imoveis-rio-de-janeiro/ipanema/loja/rua-visconde-de-piraja-82-loja-103': 'IpanemaViscondePiraja82Loja103AuctionPage',
  '/assessoria-leiloes-judiciais-imoveis-rio-de-janeiro/jardim-botanico/apartamento/rua-engenheiro-pena-chaves-36': 'JardimBotanicoPenaChaves36AuctionPage',
  '/assessoria-leiloes-judiciais-imoveis-rio-de-janeiro/jardim-botanico/apartamento/rua-engenheiro-pena-chaves-36-apto-402': 'JardimBotanicoPenaChaves36AuctionPage',
  '/assessoria-leiloes-judiciais-imoveis-rio-de-janeiro/jardim-botanico/casa/rua-euclides-figueiredo-91': 'JardimBotanicoEuclidesFigueiredo91AuctionPage',
  '/assessoria-leiloes-judiciais-imoveis-rio-de-janeiro/jardim-guanabara/apartamento/rua-breno-guimaraes-106': 'JardimGuanabaraBrenoGuimaraes106AuctionPage',
  '/assessoria-leiloes-judiciais-imoveis-rio-de-janeiro/jardim-guanabara/apartamento/rua-breno-guimaraes-106-apto-105': 'JardimGuanabaraBrenoGuimaraes106AuctionPage',
  '/assessoria-leiloes-judiciais-imoveis-rio-de-janeiro/lagoa/apartamento/avenida-henrique-dodsworth-133': 'LagoaHenriqueDodsworth133AuctionPage',
  '/assessoria-leiloes-judiciais-imoveis-rio-de-janeiro/lagoa/apartamento/avenida-henrique-dodsworth-133-apto-206': 'LagoaHenriqueDodsworth133AuctionPage',
  '/assessoria-leiloes-judiciais-imoveis-rio-de-janeiro/lagoa/apartamento/rua-fonte-da-saudade-270-apto-402': 'LagoaFonteDaSaudade270AuctionPage',
  '/assessoria-leiloes-judiciais-imoveis-rio-de-janeiro/lagoa/cobertura/rua-fonte-da-saudade-270': 'LagoaFonteDaSaudade270AuctionPage',
  '/assessoria-leiloes-judiciais-imoveis-rio-de-janeiro/lagoa/cobertura/rua-fonte-da-saudade-270-apto-402': 'LagoaFonteDaSaudade270AuctionPage',
  '/assessoria-leiloes-judiciais-imoveis-rio-de-janeiro/laranjeiras/apartamento/rua-das-laranjeiras-336': 'Laranjeiras336AuctionPage',
  '/assessoria-leiloes-judiciais-imoveis-rio-de-janeiro/laranjeiras/apartamento/rua-das-laranjeiras-336-bloco-1-apto-826': 'Laranjeiras336AuctionPage',
  '/assessoria-leiloes-judiciais-imoveis-rio-de-janeiro/laranjeiras/apartamento/rua-das-laranjeiras-347': 'LaranjeirasAuctionPage',
  '/assessoria-leiloes-judiciais-imoveis-rio-de-janeiro/laranjeiras/apartamento/rua-das-laranjeiras-347-407': 'LaranjeirasAuctionPage',
  '/assessoria-leiloes-judiciais-imoveis-rio-de-janeiro/laranjeiras/casa/rua-senador-correia-37': 'LaranjeirasSenadorCorreia37AuctionPage',
  '/assessoria-leiloes-judiciais-imoveis-rio-de-janeiro/leblon/apartamento/ataulfo-de-paiva-50-bloco-c1-apto-404': 'LeblonAtaulfoDePaiva50AuctionPage',
  '/assessoria-leiloes-judiciais-imoveis-rio-de-janeiro/leblon/apartamento/avenida-ataulfo-de-paiva-50': 'LeblonAtaulfoDePaiva50AuctionPage',
  '/assessoria-leiloes-judiciais-imoveis-rio-de-janeiro/leblon/apartamento/avenida-ataulfo-de-paiva-50-apto-404': 'LeblonAtaulfoDePaiva50AuctionPage',
  '/assessoria-leiloes-judiciais-imoveis-rio-de-janeiro/leblon/apartamento/avenida-ataulfo-de-paiva-50-bloco-c1-apto-404': 'LeblonAtaulfoDePaiva50AuctionPage',
  '/assessoria-leiloes-judiciais-imoveis-rio-de-janeiro/leblon/apartamento/rua-capitao-cesar-de-andrade-168': 'LeblonCapitaoCesarDeAndrade168AuctionPage',
  '/assessoria-leiloes-judiciais-imoveis-rio-de-janeiro/leblon/apartamento/rua-capitao-cesar-de-andrade-168-apto-1104': 'LeblonCapitaoCesarDeAndrade168AuctionPage',
  '/assessoria-leiloes-judiciais-imoveis-rio-de-janeiro/leblon/apartamento/rua-general-urquiza-117': 'LeblonGeneralUrquiza117AuctionPage',
  '/assessoria-leiloes-judiciais-imoveis-rio-de-janeiro/leblon/apartamento/rua-general-urquiza-117-apto-501': 'LeblonGeneralUrquiza117AuctionPage',
  '/assessoria-leiloes-judiciais-imoveis-rio-de-janeiro/leblon/apartamento/rua-general-urquiza-263': 'LeblonAuctionPage',
  '/assessoria-leiloes-judiciais-imoveis-rio-de-janeiro/leblon/apartamento/rua-professor-saboya-ribeiro-60': 'LeblonSaboyaRibeiro60AuctionPage',
  '/assessoria-leiloes-judiciais-imoveis-rio-de-janeiro/leblon/apartamento/rua-professor-saboya-ribeiro-60-apto-104': 'LeblonSaboyaRibeiro60AuctionPage',
  '/assessoria-leiloes-judiciais-imoveis-rio-de-janeiro/leme/apartamento/rua-gustavo-sampaio-723': 'LemeGustavoSampaio723AuctionPage',
  '/assessoria-leiloes-judiciais-imoveis-rio-de-janeiro/leme/apartamento/rua-gustavo-sampaio-723-apto-601': 'LemeGustavoSampaio723AuctionPage',
  '/assessoria-leiloes-judiciais-imoveis-rio-de-janeiro/maracana/apartamento/avenida-maracana-480': 'MaracanaAvenidaMaracana480AuctionPage',
  '/assessoria-leiloes-judiciais-imoveis-rio-de-janeiro/maracana/apartamento/avenida-maracana-480-apto-902': 'MaracanaAvenidaMaracana480AuctionPage',
  '/assessoria-leiloes-judiciais-imoveis-rio-de-janeiro/maracana/apartamento/rua-dona-zulmira-19': 'MaracanaDonaZulmira19AuctionPage',
  '/assessoria-leiloes-judiciais-imoveis-rio-de-janeiro/maracana/apartamento/rua-dona-zulmira-19-apto-101': 'MaracanaDonaZulmira19AuctionPage',
  '/assessoria-leiloes-judiciais-imoveis-rio-de-janeiro/maracana/apartamento/rua-morais-e-silva-51': 'MaracanaMoraisSilva51AuctionPage',
  '/assessoria-leiloes-judiciais-imoveis-rio-de-janeiro/maracana/apartamento/rua-morais-e-silva-51-apto-1401': 'MaracanaMoraisSilva51AuctionPage',
  '/assessoria-leiloes-judiciais-imoveis-rio-de-janeiro/niteroi-icarai/apartamento/avenida-jornalista-alberto-francisco-torres-237-apto-1004': 'IcaraiAlbertoTorres237AuctionPage',
  '/assessoria-leiloes-judiciais-imoveis-rio-de-janeiro/niteroi/apartamento/rua-domingues-de-sa-206-bloco-02-apto-1501': 'IcaraiDominguesDeSa206AuctionPage',
  '/assessoria-leiloes-judiciais-imoveis-rio-de-janeiro/niteroi/apartamento/rua-vereador-duque-estrada-169': 'NiteroiDuqueEstrada169AuctionPage',
  '/assessoria-leiloes-judiciais-imoveis-rio-de-janeiro/niteroi/apartamento/rua-vereador-duque-estrada-169-bloco-3-apto-402': 'NiteroiDuqueEstrada169AuctionPage',
  '/assessoria-leiloes-judiciais-imoveis-rio-de-janeiro/rio-comprido/apartamento/avenida-presidente-vargas-3555': 'RioCompridoPresidenteVargas3555AuctionPage',
  '/assessoria-leiloes-judiciais-imoveis-rio-de-janeiro/rio-comprido/apartamento/avenida-presidente-vargas-3555-bloco-e-apto-403': 'RioCompridoPresidenteVargas3555AuctionPage',
  '/assessoria-leiloes-judiciais-imoveis-rio-de-janeiro/rio-comprido/apartamento/rua-haddock-lobo-117': 'RioCompridoHaddockLobo117AuctionPage',
  '/assessoria-leiloes-judiciais-imoveis-rio-de-janeiro/rio-comprido/apartamento/rua-haddock-lobo-117-apto-301': 'RioCompridoHaddockLobo117AuctionPage',
  '/assessoria-leiloes-judiciais-imoveis-rio-de-janeiro/santa-teresa/apartamento/francisco-muratori-30-apto-301': 'SantaTeresaFranciscoMuratori30AuctionPage',
  '/assessoria-leiloes-judiciais-imoveis-rio-de-janeiro/santa-teresa/apartamento/rua-costa-bastos-8': 'SantaTeresaCostaBastos8AuctionPage',
  '/assessoria-leiloes-judiciais-imoveis-rio-de-janeiro/santa-teresa/apartamento/rua-francisco-muratori-30': 'SantaTeresaFranciscoMuratori30AuctionPage',
  '/assessoria-leiloes-judiciais-imoveis-rio-de-janeiro/santa-teresa/apartamento/rua-francisco-muratori-30-apto-301': 'SantaTeresaFranciscoMuratori30AuctionPage',
  '/assessoria-leiloes-judiciais-imoveis-rio-de-janeiro/santa-teresa/casa/rua-julio-otoni-254': 'SantaTeresaJulioOtoni254AuctionPage',
  '/assessoria-leiloes-judiciais-imoveis-rio-de-janeiro/santa-teresa/casarao/rua-joaquim-murtinho-587': 'SantaTeresaJoaquimMurtinho587AuctionPage',
  '/assessoria-leiloes-judiciais-imoveis-rio-de-janeiro/santa-teresa/imovel-residencial/rua-julio-otoni-254': 'SantaTeresaJulioOtoni254AuctionPage',
  '/assessoria-leiloes-judiciais-imoveis-rio-de-janeiro/santa-teresa/pousada-casarao/rua-joaquim-murtinho-587': 'SantaTeresaJoaquimMurtinho587AuctionPage',
  '/assessoria-leiloes-judiciais-imoveis-rio-de-janeiro/sao-conrado/apartamento/avenida-prefeito-mendes-de-morais-1400': 'SaoConradoMendesMorais1400AuctionPage',
  '/assessoria-leiloes-judiciais-imoveis-rio-de-janeiro/sao-conrado/apartamento/avenida-prefeito-mendes-de-morais-1400-bloco-2-apto-503': 'SaoConradoMendesMorais1400AuctionPage',
  '/assessoria-leiloes-judiciais-imoveis-rio-de-janeiro/sao-conrado/apartamento/estrada-das-canoas-722': 'SaoConradoEstradaDasCanoas722AuctionPage',
  '/assessoria-leiloes-judiciais-imoveis-rio-de-janeiro/sao-conrado/apartamento/estrada-das-canoas-722-bloco-2-apto-109': 'SaoConradoEstradaDasCanoas722AuctionPage',
  '/assessoria-leiloes-judiciais-imoveis-rio-de-janeiro/tijuca/apartamento/rua-barao-de-itapagipe-417': 'TijucaBaraoDeItapagipe417AuctionPage',
  '/assessoria-leiloes-judiciais-imoveis-rio-de-janeiro/tijuca/apartamento/rua-barao-de-itapagipe-417-bloco-a-apto-501': 'TijucaBaraoDeItapagipe417AuctionPage',
  '/assessoria-leiloes-judiciais-imoveis-rio-de-janeiro/tijuca/apartamento/rua-enes-de-souza-45': 'TijucaEnesDeSouza45AuctionPage',
  '/assessoria-leiloes-judiciais-imoveis-rio-de-janeiro/tijuca/apartamento/rua-enes-de-souza-45-apto-204': 'TijucaEnesDeSouza45AuctionPage',
  '/assessoria-leiloes-judiciais-imoveis-rio-de-janeiro/tijuca/apartamento/rua-haddock-lobo-191-apto-405': 'HaddockLoboAuctionPage',
  '/assessoria-leiloes-judiciais-imoveis-rio-de-janeiro/tijuca/apartamento/rua-sao-francisco-xavier-90': 'TijucaSaoFranciscoXavier90AuctionPage',
  '/assessoria-leiloes-judiciais-imoveis-rio-de-janeiro/tijuca/apartamento/rua-sao-francisco-xavier-90-apto-503': 'TijucaSaoFranciscoXavier90AuctionPage',
  '/assessoria-leiloes-judiciais-imoveis-rio-de-janeiro/tijuca/apartamento/rua-sao-miguel-335': 'TijucaSaoMiguel335AuctionPage',
  '/assessoria-leiloes-judiciais-imoveis-rio-de-janeiro/tijuca/apartamento/rua-sao-miguel-335-bloco-2-apto-205': 'TijucaSaoMiguel335AuctionPage',
  '/assessoria-leiloes-judiciais-imoveis-rio-de-janeiro/tijuca/apartamento/rua-uruguai-94': 'TijucaUruguai94AuctionPage',
  '/assessoria-leiloes-judiciais-imoveis-rio-de-janeiro/tijuca/apartamento/rua-uruguai-94-apto-104': 'TijucaUruguai94AuctionPage',
  '/assessoria-leiloes-judiciais-imoveis-rio-de-janeiro/tijuca/cobertura/rua-delgado-de-carvalho-75': 'TijucaDelgadoCarvalho75AuctionPage',
  '/assessoria-leiloes-judiciais-imoveis-rio-de-janeiro/tijuca/cobertura/rua-delgado-de-carvalho-75-cobertura-01': 'TijucaDelgadoCarvalho75AuctionPage',
  '/assessoria-leiloes-judiciais-imoveis-rio-de-janeiro/urca/apartamento/avenida-portugal-584': 'UrcaPortugal584AuctionPage',
  '/assessoria-leiloes-judiciais-imoveis-rio-de-janeiro/urca/apartamento/avenida-portugal-584-apto-501': 'UrcaPortugal584AuctionPage',
  '/assessoria-leiloes-judiciais-imoveis-rio-de-janeiro/urca/apartamento/ramon-franco-120-apto-402': 'UrcaRamonFranco120AuctionPage',
  '/assessoria-leiloes-judiciais-imoveis-rio-de-janeiro/urca/apartamento/rua-candido-gaffree-166': 'UrcaCandidoGaffree166AuctionPage',
  '/assessoria-leiloes-judiciais-imoveis-rio-de-janeiro/urca/apartamento/rua-candido-gaffree-166-apto-202': 'UrcaCandidoGaffree166AuctionPage',
  '/assessoria-leiloes-judiciais-imoveis-rio-de-janeiro/urca/apartamento/rua-ramon-franco-120': 'UrcaRamonFranco120AuctionPage',
  '/assessoria-leiloes-judiciais-imoveis-rio-de-janeiro/urca/apartamento/rua-ramon-franco-120-apto-402': 'UrcaRamonFranco120AuctionPage',
  '/assessoria-leiloes-judiciais-imoveis-rio-de-janeiro/urca/casa/rua-marechal-cantuaria-75': 'UrcaAuctionPage',
  '/blog': 'BlogPage',
  '/contato': 'ContactPage',
  '/equipe': 'TeamPage',
  '/historia': 'HistoryPage',
  '/servicos': 'ServicesPage',
};

export function resolveRouteKeysForPath(pathname: string): RouteKey[] {
  const clean = (pathname || '/').split('?')[0].split('#')[0].replace(/\/+$/, '') || '/';
  if (clean === '/') return [];
  const exact = EXACT_ROUTE_KEYS[clean];
  if (exact) return [exact];
  if (clean === '/blog' || clean.startsWith('/blog/')) return ['BlogPage'];
  if (
    clean.startsWith('/assessoria-leiloes-judiciais-imoveis-rio-de-janeiro/pagina/') ||
    clean === '/assessoria-leiloes-judiciais-imoveis-rio-de-janeiro/arrematados'
  ) {
    return ['ServiceDetail'];
  }
  // Fallback service slug routes (/servicos/:slug and /:slug)
  const segs = clean.split('/').filter(Boolean);
  if (segs.length === 1 || (segs.length === 2 && segs[0] === 'servicos')) {
    return ['ServiceDetail'];
  }
  return [];
}

export async function preloadRouteComponentsForPath(pathname: string): Promise<RouteComponentMap> {
  const keys = resolveRouteKeysForPath(pathname);
  if (keys.length === 0) return {};
  const loaded: RouteComponentMap = {};
  await Promise.all(
    keys.map(async (key) => {
      try {
        const mod = await clientRouteLoaders[key]();
        loaded[key] = mod.default;
      } catch {
        // Fallback gracefully to lazy Suspense if preload fails
      }
    })
  );
  return loaded;
}
