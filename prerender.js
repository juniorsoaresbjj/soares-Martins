import fs from 'node:fs'
import path from 'node:path'
import { fileURLToPath } from 'node:url'

const __filename = fileURLToPath(import.meta.url)
const __dirname = path.dirname(__filename)
const toAbsolute = (p) => path.resolve(__dirname, p)

// Routes to pre-render
const routesToPrerender = [
  '/',
  '/historia/',
  '/servicos/',
  '/equipe/',
  '/contato/',
  '/blog/',
  // Services
  '/direito-condominial/',
  '/assessoria-juridica-para-sindicos/',
  '/cobranca-condominial/',
  '/assembleias-convencao-regimento/',
  '/direito-patrimonial-sucessorio/',
  '/direito-imobiliario/',
  '/contencioso-civel-imobiliario/',
  '/compliance-condominial-penal/',
  '/assessoria-leiloes-judiciais-imoveis-rio-de-janeiro/',
  '/assessoria-leiloes-judiciais-imoveis-rio-de-janeiro/copacabana/apartamento/rua-ministro-viveiros-de-castro-32/',
  '/assessoria-leiloes-judiciais-imoveis-rio-de-janeiro/copacabana/apartamento/avenida-atlantica-2376/',
  '/assessoria-leiloes-judiciais-imoveis-rio-de-janeiro/urca/casa/rua-marechal-cantuaria-75/',
  '/assessoria-leiloes-judiciais-imoveis-rio-de-janeiro/copacabana/apartamento/avenida-prado-junior-298/',
  '/assessoria-leiloes-judiciais-imoveis-rio-de-janeiro/copacabana/apartamento/avenida-nossa-senhora-de-copacabana-1003/',
  '/assessoria-leiloes-judiciais-imoveis-rio-de-janeiro/catete/apartamento/rua-silveira-martins-140/',
  '/assessoria-leiloes-judiciais-imoveis-rio-de-janeiro/catete/apartamento/rua-silveira-martins-140-apto-503/',
  '/assessoria-leiloes-judiciais-imoveis-rio-de-janeiro/botafogo/apartamento/rua-voluntarios-da-patria-381-apto-305/',
  '/assessoria-leiloes-judiciais-imoveis-rio-de-janeiro/tijuca/apartamento/rua-haddock-lobo-191-apto-405/',
  '/assessoria-leiloes-judiciais-imoveis-rio-de-janeiro/laranjeiras/apartamento/rua-das-laranjeiras-347/',
  '/assessoria-leiloes-judiciais-imoveis-rio-de-janeiro/rio-comprido/apartamento/rua-haddock-lobo-117-apto-301/',
  '/assessoria-leiloes-judiciais-imoveis-rio-de-janeiro/tijuca/apartamento/rua-uruguai-94-apto-104/',
  '/assessoria-leiloes-judiciais-imoveis-rio-de-janeiro/cosme-velho/cobertura/praca-sao-judas-tadeu-6-apto-601/',
  '/assessoria-leiloes-judiciais-imoveis-rio-de-janeiro/maracana/apartamento/rua-dona-zulmira-19-apto-101/',
  '/assessoria-leiloes-judiciais-imoveis-rio-de-janeiro/copacabana/cobertura/rua-silva-castro-44-apto-1001/',
  '/assessoria-leiloes-judiciais-imoveis-rio-de-janeiro/copacabana/apartamento/rua-marechal-mascarenhas-de-morais-190-apto-703/',
  '/assessoria-leiloes-judiciais-imoveis-rio-de-janeiro/copacabana/apartamento/rua-hilario-de-gouveia-132-apto-502/',
  '/assessoria-leiloes-judiciais-imoveis-rio-de-janeiro/copacabana/apartamento/avenida-nossa-senhora-de-copacabana-903-apto-301/',
  '/assessoria-leiloes-judiciais-imoveis-rio-de-janeiro/copacabana/apartamento/rua-domingos-ferreira-10-apto-1002/',
  '/assessoria-leiloes-judiciais-imoveis-rio-de-janeiro/humaita/cobertura/rua-engenheiro-marques-porto-77-cobertura-01/',
  '/assessoria-leiloes-judiciais-imoveis-rio-de-janeiro/ipanema/apartamento/rua-visconde-de-piraja-188-apto-602/',
  '/assessoria-leiloes-judiciais-imoveis-rio-de-janeiro/ipanema/loja/rua-visconde-de-piraja-82-loja-103/',
  '/assessoria-leiloes-judiciais-imoveis-rio-de-janeiro/flamengo/apartamento/rua-marques-de-abrantes-16-apto-203/',
  '/assessoria-leiloes-judiciais-imoveis-rio-de-janeiro/copacabana/apartamento/rua-decio-vilares-265-apto-304/',
  '/assessoria-leiloes-judiciais-imoveis-rio-de-janeiro/jardim-botanico/apartamento/rua-engenheiro-pena-chaves-36-apto-402/',
  '/assessoria-leiloes-judiciais-imoveis-rio-de-janeiro/gloria/apartamento/rua-santo-amaro-172-apto-205/',
  '/assessoria-leiloes-judiciais-imoveis-rio-de-janeiro/gavea/apartamento/rua-marques-de-sao-vicente-86-apto-104/',
  '/assessoria-leiloes-judiciais-imoveis-rio-de-janeiro/flamengo/apartamento/rua-almirante-tamandare-21-apto-1101/',
  '/assessoria-leiloes-judiciais-imoveis-rio-de-janeiro/catete/apartamento/rua-andrade-pertence-28-apto-704/',
  '/assessoria-leiloes-judiciais-imoveis-rio-de-janeiro/copacabana/apartamento/avenida-princesa-isabel-134-apto-801/',
  '/assessoria-leiloes-judiciais-imoveis-rio-de-janeiro/icarai/apartamento/avenida-jornalista-alberto-francisco-torres-237-apto-1004/',
  // Blog Posts (Portuguese)
  '/blog/lgpd-condominios-portaria-cameras/',
  '/blog/stj-regras-animais-condominios-o-que-mudou/',
  '/blog/inadimplencia-recorde-recuperacao-caixa/',
  '/blog/gestao-condominial-previsao-orcamentaria/',
  '/blog/tecnologia-condominios-portaria-remota/',
  '/blog/direito-imobiliario-due-diligence-compra/',
  '/blog/convivencia-condominios-barulho-areas-comuns/',
  '/blog/cobranca-judicial-inadimplente-condominio-rj/',
  '/blog/sindico-morador-barulhento/',
  '/blog/lgpd-condominios-guia-sindico/',
  '/blog/como-analisar-imovel-em-leilao-antes-de-dar-um-lance-guia-completo/',
  '/blog/quais-dividas-acompanham-imovel-adquirido-em-leilao/',
  '/blog/e-possivel-visitar-imovel-de-leilao-antes-de-dar-o-lance/',
  '/blog/qual-bairro-rio-de-janeiro-vale-mais-a-pena-comprar-em-leilao/',
  '/blog/leilao-judicial-ou-compra-direta-qual-vale-mais-a-pena/',
  '/blog/carro-eletrico-condominio-pode-proibir-instalacao-carregador/',
  '/blog/cao-de-servico-condominio-pode-proibir/',
  '/blog/inquilino-inadimplente-o-que-fazer-quando-cabe-despejo-como-cobrar/',
  '/blog/infiltracao-no-apartamento-como-identificar-origem-quem-paga-reparo-indenizacao/',
  '/blog/construtora-atrasou-entrega-do-apartamento-o-que-fazer-quando-cabe-indenizacao/',
  '/blog/advogado-condominial-no-rio-de-janeiro-guia-completo-sindicos-condominios-condominos/',
  '/blog/assembleia-condominial-o-que-e-como-funciona-regras/',
  '/blog/sindico-morador-ou-sindico-profissional-qual-a-diferenca/',
  '/blog/vaga-de-garagem-em-condominio-regras-uso-aluguel-conflitos/',
  '/blog/bicicleta-eletrica-em-condominio-regras-de-uso-o-que-diz-a-lei/',
  '/blog/benfeitorias-no-imovel-alugado-quais-sao-os-direitos/',
  '/blog/estrangeiro-pode-comprar-imovel-em-leilao-no-brasil/',
  '/blog/responsabilidade-por-reparos-no-imovel-alugado-locador-inquilino/',
  '/blog/contrato-de-aluguel-ativo-quando-proprietario-pode-pedir-imovel-de-volta/',
  '/blog/comprar-imovel-para-alugar-vale-a-pena-em-2026/',
  '/blog/usucapiao-de-imovel-requisitos-prazos-documentos-como-funciona/',
  '/blog/usucapiao-extrajudicial-como-funciona-requisitos-documentos-etapas/',
  '/blog/problemas-enfrentados-sindicos-rio-de-janeiro/',
  '/blog/problemas-juridico-administradora-condominio/',
  '/blog/apartamento-leilao-debito-condominial/',
  '/blog/guia-compra-venda-segura-imoveis-rj/',
  '/blog/planejamento-patrimonial-sucessorio-como-proteger-patrimonio/',
  '/blog/airbnb-condominio-rio-de-janeiro-proibir/',
  '/blog/recebi-ordem-de-despejo-rio-de-janeiro-o-que-fazer/',
  '/blog/assembleia-virtual-condominio-rio-de-janeiro-valida/',
  '/blog/inventario-extrajudicial-rio-de-janeiro-como-funciona-custo/',
  '/blog/reajuste-abusivo-aluguel-rio-de-janeiro-como-contestar/',
  '/blog/garantia-locaticia-melhor-opcao/',
  '/blog/clausulas-fundamentais-contrato-locacao/',
  '/blog/isencao-multa-rescisoria-locacao/',
  '/blog/entrega-chaves-vistoria-final-locacao/',
  '/blog/quando-sindico-responde-prejuizos-condominio/',
  '/blog/destituicao-do-sindico-motivos-legais/',
  '/blog/quorum-em-assembleia-de-condominio-obrigatorio/',
  '/blog/como-anular-assembleia-condominio-vicios/',
  '/blog/responsabilidade-civil-do-sindico-limites-riscos/',
  '/blog/horario-de-silencio-no-condominio-leis-regras/',
  '/blog/reforma-em-condominio-regras-normas/',
  '/blog/responsabilidade-por-obra-em-condominio-danos/',
  '/blog/condominio-pode-impedir-reforma-limites/',
  '/blog/multa-em-condominio-quando-valida/',
  '/blog/sindico-pode-aplicar-multa-sozinho/',
  '/blog/advertencia-e-multa-no-regimento-interno-regras/',
  '/blog/multa-condominial-abusiva-como-recorrer/',
  '/blog/quem-responde-por-furto-no-condominio-lei/',
  // New Auction routes
  '/assessoria-leiloes-judiciais-imoveis-rio-de-janeiro/jardim-guanabara/apartamento/rua-breno-guimaraes-106-apto-105/',
  '/assessoria-leiloes-judiciais-imoveis-rio-de-janeiro/tijuca/apartamento/rua-barao-de-itapagipe-417-bloco-a-apto-501/',
  '/assessoria-leiloes-judiciais-imoveis-rio-de-janeiro/leblon/apartamento/rua-general-urquiza-117-apto-501/',
  '/assessoria-leiloes-judiciais-imoveis-rio-de-janeiro/laranjeiras/apartamento/rua-das-laranjeiras-336-bloco-1-apto-826/',
  '/assessoria-leiloes-judiciais-imoveis-rio-de-janeiro/centro/apartamento/avenida-rio-branco-185-apto-1224/',
  '/assessoria-leiloes-judiciais-imoveis-rio-de-janeiro/centro/apartamento/rua-evaristo-da-veiga-21-apto-503/',
  '/assessoria-leiloes-judiciais-imoveis-rio-de-janeiro/copacabana/apartamento/rua-barata-ribeiro-334-apto-303/',
  '/assessoria-leiloes-judiciais-imoveis-rio-de-janeiro/ipanema/apartamento/rua-vinicius-de-moraes-71-apto-402/',
  '/assessoria-leiloes-judiciais-imoveis-rio-de-janeiro/copacabana/apartamento/rua-duvivier-50-apto-201/',
  '/assessoria-leiloes-judiciais-imoveis-rio-de-janeiro/humaita/apartamento/rua-davi-campista-296-apto-603/',
  '/assessoria-leiloes-judiciais-imoveis-rio-de-janeiro/botafogo/apartamento/rua-voluntarios-da-patria-166-apto-203/',
  '/assessoria-leiloes-judiciais-imoveis-rio-de-janeiro/tijuca/apartamento/rua-enes-de-souza-45-apto-204/',
  '/assessoria-leiloes-judiciais-imoveis-rio-de-janeiro/sao-conrado/apartamento/avenida-prefeito-mendes-de-morais-1400-bloco-2-apto-503/',
  '/assessoria-leiloes-judiciais-imoveis-rio-de-janeiro/lagoa/cobertura/rua-fonte-da-saudade-270-apto-402/',
  '/assessoria-leiloes-judiciais-imoveis-rio-de-janeiro/urca/apartamento/rua-candido-gaffree-166-apto-202/',
  '/assessoria-leiloes-judiciais-imoveis-rio-de-janeiro/ipanema/apartamento/rua-barao-da-torre-292-apto-404/',
  '/assessoria-leiloes-judiciais-imoveis-rio-de-janeiro/rio-comprido/apartamento/avenida-presidente-vargas-3555-bloco-e-apto-403/',
  '/assessoria-leiloes-judiciais-imoveis-rio-de-janeiro/botafogo/apartamento/rua-lauro-muller-26-apto-1001/',
  '/assessoria-leiloes-judiciais-imoveis-rio-de-janeiro/maracana/apartamento/avenida-maracana-480-apto-902/',
  '/assessoria-leiloes-judiciais-imoveis-rio-de-janeiro/barra-da-tijuca/apartamento/avenida-jornalista-ricardo-marinho-300-apto-312/',
  '/assessoria-leiloes-judiciais-imoveis-rio-de-janeiro/flamengo/apartamento/praia-do-flamengo-284-apto-301/',
  '/assessoria-leiloes-judiciais-imoveis-rio-de-janeiro/centro/apartamento/rua-leandro-martins-22-apto-620/',
  '/assessoria-leiloes-judiciais-imoveis-rio-de-janeiro/botafogo/apartamento/rua-da-passagem-159-apto-803/',
  '/assessoria-leiloes-judiciais-imoveis-rio-de-janeiro/maracana/apartamento/rua-morais-e-silva-51-apto-1401/',
  '/assessoria-leiloes-judiciais-imoveis-rio-de-janeiro/urca/apartamento/avenida-portugal-584-apto-501/',
  '/assessoria-leiloes-judiciais-imoveis-rio-de-janeiro/flamengo/apartamento/rua-honorio-de-barros-23-apto-601/',
  '/assessoria-leiloes-judiciais-imoveis-rio-de-janeiro/barra-da-tijuca/apartamento/avenida-lucio-costa-6500-apto-203/',
  '/assessoria-leiloes-judiciais-imoveis-rio-de-janeiro/botafogo/apartamento/rua-guilhermina-guinle-18-apto-401/',
  '/assessoria-leiloes-judiciais-imoveis-rio-de-janeiro/leblon/apartamento/rua-professor-saboya-ribeiro-60-apto-104/',
  '/assessoria-leiloes-judiciais-imoveis-rio-de-janeiro/copacabana/apartamento/rua-marechal-mascarenhas-de-moraes-124-apto-102/',
  '/assessoria-leiloes-judiciais-imoveis-rio-de-janeiro/lagoa/apartamento/avenida-henrique-dodsworth-133-apto-206/',
  '/assessoria-leiloes-judiciais-imoveis-rio-de-janeiro/copacabana/apartamento/avenida-nossa-senhora-de-copacabana-314-apto-1101/',
  '/assessoria-leiloes-judiciais-imoveis-rio-de-janeiro/copacabana/apartamento/rua-sa-ferreira-188-apto-804/',
  '/assessoria-leiloes-judiciais-imoveis-rio-de-janeiro/flamengo/apartamento/avenida-rui-barbosa-408-apto-201/',
  '/assessoria-leiloes-judiciais-imoveis-rio-de-janeiro/gavea/apartamento/rua-major-rubens-vaz-97-apto-201/',
  '/assessoria-leiloes-judiciais-imoveis-rio-de-janeiro/jardim-botanico/casa/rua-euclides-figueiredo-91/',
  '/assessoria-leiloes-judiciais-imoveis-rio-de-janeiro/botafogo/apartamento/rua-sao-clemente-262-bloco-2-apto-1009/',
  '/assessoria-leiloes-judiciais-imoveis-rio-de-janeiro/copacabana/apartamento/rua-francisco-sa-38-apto-205/',
  '/assessoria-leiloes-judiciais-imoveis-rio-de-janeiro/botafogo/apartamento/rua-muniz-barreto-525-apto-301/',
  '/assessoria-leiloes-judiciais-imoveis-rio-de-janeiro/humaita/apartamento/rua-desembargador-burle-55-apto-302/',
  '/assessoria-leiloes-judiciais-imoveis-rio-de-janeiro/laranjeiras/casa/rua-senador-correia-37/',
  '/assessoria-leiloes-judiciais-imoveis-rio-de-janeiro/flamengo/apartamento/praca-jose-de-alencar-5-apto-215/',
  '/assessoria-leiloes-judiciais-imoveis-rio-de-janeiro/copacabana/sala/rua-figueiredo-magalhaes-286-sala-612/',
  '/assessoria-leiloes-judiciais-imoveis-rio-de-janeiro/tijuca/apartamento/rua-sao-miguel-335-bloco-2-apto-205/',
  '/assessoria-leiloes-judiciais-imoveis-rio-de-janeiro/leblon/apartamento/rua-capitao-cesar-de-andrade-168-apto-1104/',
  '/assessoria-leiloes-judiciais-imoveis-rio-de-janeiro/flamengo/apartamento/rua-correa-dutra-99-apto-803/',
  '/assessoria-leiloes-judiciais-imoveis-rio-de-janeiro/centro/apartamento/avenida-treze-de-maio-47-apto-1808/',
  // Previously unprerendered individual property routes (33)
  '/assessoria-leiloes-judiciais-imoveis-rio-de-janeiro/barra-da-tijuca/apartamento/avenida-afonso-de-taunay-631-apto-101/',
  '/assessoria-leiloes-judiciais-imoveis-rio-de-janeiro/botafogo/apartamento/rua-alvaro-ramos-405-bloco-1-apto-1804/',
  '/assessoria-leiloes-judiciais-imoveis-rio-de-janeiro/botafogo/apartamento/rua-general-goes-monteiro-8-bloco-f-apto-203/',
  '/assessoria-leiloes-judiciais-imoveis-rio-de-janeiro/botafogo/apartamento/rua-lauro-muller-36-apto-109/',
  '/assessoria-leiloes-judiciais-imoveis-rio-de-janeiro/centro/apartamento/avenida-gomes-freire-740-apto-202/',
  '/assessoria-leiloes-judiciais-imoveis-rio-de-janeiro/centro/apartamento/avenida-nossa-senhora-de-fatima-60-apto-501/',
  '/assessoria-leiloes-judiciais-imoveis-rio-de-janeiro/centro/apartamento/rua-riachuelo-220/',
  '/assessoria-leiloes-judiciais-imoveis-rio-de-janeiro/copacabana/apartamento/avenida-atlantica-3806-apto-312/',
  '/assessoria-leiloes-judiciais-imoveis-rio-de-janeiro/copacabana/apartamento/rua-barao-de-ipanema-105-apto-604/',
  '/assessoria-leiloes-judiciais-imoveis-rio-de-janeiro/copacabana/apartamento/rua-barata-ribeiro-105-apto-801/',
  '/assessoria-leiloes-judiciais-imoveis-rio-de-janeiro/copacabana/apartamento/rua-barata-ribeiro-54-apto-301/',
  '/assessoria-leiloes-judiciais-imoveis-rio-de-janeiro/copacabana/apartamento/rua-raul-pompeia-240-apto-702/',
  '/assessoria-leiloes-judiciais-imoveis-rio-de-janeiro/copacabana/apartamento/rua-santa-clara-431-apto-704/',
  '/assessoria-leiloes-judiciais-imoveis-rio-de-janeiro/copacabana/apartamento/rua-siqueira-campos-143-apto-740/',
  '/assessoria-leiloes-judiciais-imoveis-rio-de-janeiro/copacabana/hotel/rua-tonelero-202/',
  '/assessoria-leiloes-judiciais-imoveis-rio-de-janeiro/flamengo/apartamento/praia-do-flamengo-12-apto-306/',
  '/assessoria-leiloes-judiciais-imoveis-rio-de-janeiro/gavea/apartamento/rua-vice-governador-rubens-berardo-175/',
  '/assessoria-leiloes-judiciais-imoveis-rio-de-janeiro/icarai/apartamento/rua-domingues-de-sa-206-bloco-02-apto-1501/',
  '/assessoria-leiloes-judiciais-imoveis-rio-de-janeiro/botafogo/apartamento/rua-lauro-muller-36/',
  '/assessoria-leiloes-judiciais-imoveis-rio-de-janeiro/leblon/apartamento/avenida-ataulfo-de-paiva-50-bloco-c1-apto-404/',
  '/assessoria-leiloes-judiciais-imoveis-rio-de-janeiro/leblon/apartamento/rua-general-urquiza-263/',
  '/assessoria-leiloes-judiciais-imoveis-rio-de-janeiro/leme/apartamento/rua-gustavo-sampaio-723-apto-601/',
  '/assessoria-leiloes-judiciais-imoveis-rio-de-janeiro/niteroi/apartamento/rua-vereador-duque-estrada-169-bloco-3-apto-402/',
  '/assessoria-leiloes-judiciais-imoveis-rio-de-janeiro/botafogo/apartamento/praia-de-botafogo-356/',
  '/assessoria-leiloes-judiciais-imoveis-rio-de-janeiro/santa-teresa/apartamento/rua-costa-bastos-8/',
  '/assessoria-leiloes-judiciais-imoveis-rio-de-janeiro/santa-teresa/apartamento/rua-francisco-muratori-30-apto-301/',
  '/assessoria-leiloes-judiciais-imoveis-rio-de-janeiro/santa-teresa/pousada-casarao/rua-joaquim-murtinho-587/',
  '/assessoria-leiloes-judiciais-imoveis-rio-de-janeiro/santa-teresa/casa/rua-julio-otoni-254/',
  '/assessoria-leiloes-judiciais-imoveis-rio-de-janeiro/sao-conrado/apartamento/estrada-das-canoas-722-bloco-2-apto-109/',
  '/assessoria-leiloes-judiciais-imoveis-rio-de-janeiro/copacabana/apartamento/rua-siqueira-campos-43/',
  '/assessoria-leiloes-judiciais-imoveis-rio-de-janeiro/tijuca/cobertura/rua-delgado-de-carvalho-75-cobertura-01/',
  '/assessoria-leiloes-judiciais-imoveis-rio-de-janeiro/tijuca/apartamento/rua-sao-francisco-xavier-90-apto-503/',
  '/assessoria-leiloes-judiciais-imoveis-rio-de-janeiro/urca/apartamento/rua-ramon-franco-120-apto-402/',
  '/blog/comprei-paguei-nao-consigo-escritura-imovel/'
]

const technicalPaginationRoutes = [
  // Paginação rastreável do Blog (61 artigos / 6 por página = 11 páginas; página 1 é /blog/)
  '/blog/pagina/2/',
  '/blog/pagina/3/',
  '/blog/pagina/4/',
  '/blog/pagina/5/',
  '/blog/pagina/6/',
  '/blog/pagina/7/',
  '/blog/pagina/8/',
  '/blog/pagina/9/',
  '/blog/pagina/10/',
  '/blog/pagina/11/',
  // Paginação rastreável de Imóveis em Leilão ativos (105 imóveis / 12 por página = 9 páginas; página 1 é o hub)
  '/assessoria-leiloes-judiciais-imoveis-rio-de-janeiro/pagina/2/',
  '/assessoria-leiloes-judiciais-imoveis-rio-de-janeiro/pagina/3/',
  '/assessoria-leiloes-judiciais-imoveis-rio-de-janeiro/pagina/4/',
  '/assessoria-leiloes-judiciais-imoveis-rio-de-janeiro/pagina/5/',
  '/assessoria-leiloes-judiciais-imoveis-rio-de-janeiro/pagina/6/',
  '/assessoria-leiloes-judiciais-imoveis-rio-de-janeiro/pagina/7/',
  '/assessoria-leiloes-judiciais-imoveis-rio-de-janeiro/pagina/8/',
  '/assessoria-leiloes-judiciais-imoveis-rio-de-janeiro/pagina/9/',
  // Arquivo rastreável dos imóveis com status Arrematado (6 imóveis)
  '/assessoria-leiloes-judiciais-imoveis-rio-de-janeiro/arrematados/'
]

const DIST_ROOT = path.resolve(toAbsolute('dist'))
const MALFORMED_PERCENT_RE = /%(?![0-9a-fA-F]{2})/
const ENCODED_SEPARATOR_RE = /%(?:2f|5c)/i
const DOT_OR_ENCODED_DOT_SEGMENT_RE = /^(?:\.|%2e){1,2}$/i
const EXTERNAL_OR_PROTOCOL_RE = /^[a-zA-Z][a-zA-Z0-9+.-]*:/
const WHITESPACE_OR_CONTROL_RE = /[\s\u0000-\u001f\u007f]/
const SITE_ORIGIN = 'https://soaresmartinsadv.com'

export function hasUnsafeOutputSegment(rawUrl) {
  if (typeof rawUrl !== 'string' || rawUrl.length === 0) return true
  if (!rawUrl.startsWith('/') || rawUrl.startsWith('//')) return true
  if (EXTERNAL_OR_PROTOCOL_RE.test(rawUrl)) return true
  if (rawUrl.includes('?') || rawUrl.includes('#') || rawUrl.includes('\\')) return true
  if (WHITESPACE_OR_CONTROL_RE.test(rawUrl)) return true
  if (MALFORMED_PERCENT_RE.test(rawUrl)) return true
  if (ENCODED_SEPARATOR_RE.test(rawUrl)) return true
  if (rawUrl.includes('//')) return true
  const segments = rawUrl.split('/')
  for (const segment of segments) {
    if (segment === '.' || segment === '..') return true
    if (DOT_OR_ENCODED_DOT_SEGMENT_RE.test(segment)) return true
  }
  return false
}

export function resolveSafeOutputPath(url, distRoot = DIST_ROOT) {
  if (hasUnsafeOutputSegment(url)) {
    throw new Error(`Unsafe SSG output route rejected: ${String(url)}`)
  }
  const relativeFile =
    url === '/'
      ? 'index.html'
      : path.join((url.endsWith('/') ? url.slice(0, -1) : url).slice(1), 'index.html')
  const fullPath = path.resolve(distRoot, relativeFile)
  if (!fullPath.startsWith(distRoot + path.sep)) {
    throw new Error(`SSG output path escaped dist root: ${fullPath}`)
  }
  return fullPath
}

export function resolveValidatedForeignSSGRoutes(getEligibleFn) {
  if (typeof getEligibleFn !== 'function') {
    throw new Error(
      'SSG integration contract violation: getEligibleForeignSSGPaths export is missing or not a function'
    )
  }
  const result = getEligibleFn()
  if (!Array.isArray(result)) {
    throw new Error(
      'SSG integration contract violation: getEligibleForeignSSGPaths must return an array of foreign paths'
    )
  }
  const validated = []
  for (const item of result) {
    if (typeof item !== 'string' || item.length === 0) {
      throw new Error(
        `SSG integration contract violation: invalid route entry returned (${String(item)})`
      )
    }
    if (hasUnsafeOutputSegment(item)) {
      throw new Error(
        `SSG integration contract violation: unsafe foreign route returned (${item})`
      )
    }
    if (!item.startsWith('/en/') && !item.startsWith('/es/')) {
      throw new Error(
        `SSG integration contract violation: non-foreign route returned (${item})`
      )
    }
    validated.push(item)
  }
  return validated
}

const isPlainObject = (value) =>
  typeof value === 'object' && value !== null && !Array.isArray(value)

const hasOwn = (obj, key) => Object.prototype.hasOwnProperty.call(obj, key)

export function validateLanguageMetadataExports(exportsObj) {
  if (!isPlainObject(exportsObj)) {
    throw new Error('SSG metadata contract violation: server entry exports must be a non-null object')
  }

  const {
    DEFAULT_LANGUAGE: defaultLanguage,
    SUPPORTED_LANGUAGES: supportedLanguages,
    LANGUAGE_METADATA: languageMetadata,
    getLanguageMetadata,
  } = exportsObj

  if (!Array.isArray(supportedLanguages) || supportedLanguages.length === 0) {
    throw new Error(
      'SSG metadata contract violation: SUPPORTED_LANGUAGES must be a non-empty array'
    )
  }

  if (!isPlainObject(languageMetadata)) {
    throw new Error(
      'SSG metadata contract violation: LANGUAGE_METADATA must be a non-null plain object'
    )
  }

  if (typeof getLanguageMetadata !== 'function') {
    throw new Error(
      'SSG metadata contract violation: getLanguageMetadata export is missing or not a function'
    )
  }

  if (
    typeof defaultLanguage !== 'string' ||
    defaultLanguage.length === 0 ||
    !supportedLanguages.includes(defaultLanguage)
  ) {
    throw new Error(
      `SSG metadata contract violation: DEFAULT_LANGUAGE '${String(defaultLanguage)}' must be listed in SUPPORTED_LANGUAGES`
    )
  }

  const allowedHtmlLangs = new Set()
  const metadataByLang = Object.create(null)
  const seenCodes = new Set()

  for (const lang of supportedLanguages) {
    if (typeof lang !== 'string' || lang.length === 0) {
      throw new Error(
        `SSG metadata contract violation: SUPPORTED_LANGUAGES contains invalid code '${String(lang)}'`
      )
    }
    if (seenCodes.has(lang)) {
      throw new Error(
        `SSG metadata contract violation: SUPPORTED_LANGUAGES contains duplicate code '${lang}'`
      )
    }
    seenCodes.add(lang)

    if (!hasOwn(languageMetadata, lang)) {
      throw new Error(
        `SSG metadata contract violation: LANGUAGE_METADATA is missing entry for '${lang}'`
      )
    }
    const staticEntry = languageMetadata[lang]
    if (!isPlainObject(staticEntry)) {
      throw new Error(
        `SSG metadata contract violation: LANGUAGE_METADATA['${lang}'] must be a non-null object`
      )
    }
    if (staticEntry.code !== lang) {
      throw new Error(
        `SSG metadata contract violation: LANGUAGE_METADATA['${lang}'].code '${String(staticEntry.code)}' !== '${lang}'`
      )
    }
    if (typeof staticEntry.htmlLang !== 'string' || staticEntry.htmlLang.trim().length === 0) {
      throw new Error(
        `SSG metadata contract violation: LANGUAGE_METADATA['${lang}'].htmlLang must be a non-empty string`
      )
    }
    if (typeof staticEntry.ogLocale !== 'string' || staticEntry.ogLocale.trim().length === 0) {
      throw new Error(
        `SSG metadata contract violation: LANGUAGE_METADATA['${lang}'].ogLocale must be a non-empty string`
      )
    }

    const fnEntry = getLanguageMetadata(lang)
    if (!isPlainObject(fnEntry)) {
      throw new Error(
        `SSG metadata contract violation: getLanguageMetadata('${lang}') must return a non-null object`
      )
    }
    if (
      fnEntry.code !== staticEntry.code ||
      fnEntry.htmlLang !== staticEntry.htmlLang ||
      fnEntry.ogLocale !== staticEntry.ogLocale
    ) {
      throw new Error(
        `SSG metadata contract violation: LANGUAGE_METADATA and getLanguageMetadata disagree for '${lang}'`
      )
    }

    allowedHtmlLangs.add(staticEntry.htmlLang)
    metadataByLang[lang] = Object.freeze({
      code: staticEntry.code,
      htmlLang: staticEntry.htmlLang,
      ogLocale: staticEntry.ogLocale,
    })
  }

  return Object.freeze({
    defaultLanguage,
    supportedLanguages: Object.freeze([...supportedLanguages]),
    languageMetadata: Object.freeze(metadataByLang),
    getLanguageMetadata,
    allowedHtmlLangs,
  })
}

export function applyHtmlLangAttribute(htmlTemplate, htmlLang, allowedHtmlLangs) {
  if (typeof htmlTemplate !== 'string' || htmlTemplate.length === 0) {
    throw new Error('SSG template error: invalid HTML template provided to applyHtmlLangAttribute')
  }
  if (!(allowedHtmlLangs instanceof Set) || allowedHtmlLangs.size === 0) {
    throw new Error(
      'SSG html lang error: allowedHtmlLangs must be a non-empty Set derived from LANGUAGE_METADATA'
    )
  }
  if (!allowedHtmlLangs.has(htmlLang)) {
    throw new Error(`SSG html lang error: unsupported html lang '${String(htmlLang)}'`)
  }
  const openHtmlRe = /<html\b[^>]*>/i
  if (!openHtmlRe.test(htmlTemplate)) {
    throw new Error('SSG template error: opening <html> tag not found')
  }
  return htmlTemplate.replace(openHtmlRe, (openTag) => {
    if (/\blang\s*=\s*(?:"[^"]*"|'[^']*'|[^\s>]+)/i.test(openTag)) {
      return openTag.replace(/\blang\s*=\s*(?:"[^"]*"|'[^']*'|[^\s>]+)/i, `lang="${htmlLang}"`)
    }
    return openTag.replace(/^<html\b/i, `<html lang="${htmlLang}"`)
  })
}

export function validateForeignRenderedPage({
  url,
  effectiveLanguage,
  htmlLang,
  ogLocale,
  finalHeadContent,
  cleanAppHtml,
  verifiedPageContract,
  metadataContract,
}) {
  if (!isPlainObject(metadataContract)) {
    throw new Error(
      'SSG metadata contract violation: metadataContract is required for validateForeignRenderedPage'
    )
  }

  const normalizedContract = validateLanguageMetadataExports({
    DEFAULT_LANGUAGE: metadataContract.defaultLanguage,
    SUPPORTED_LANGUAGES: metadataContract.supportedLanguages,
    LANGUAGE_METADATA: metadataContract.languageMetadata,
    getLanguageMetadata: metadataContract.getLanguageMetadata,
  })

  const unmet = []
  const foreignLanguages = normalizedContract.supportedLanguages.filter(
    (lang) => lang !== normalizedContract.defaultLanguage
  )
  const expectedLang = foreignLanguages.find((lang) => url.startsWith(`/${lang}/`)) ?? null
  let expectedMeta = null

  if (!expectedLang) {
    unmet.push(
      `URL '${url}' does not start with any supported foreign prefix (${foreignLanguages
        .map((l) => `'/${l}/'`)
        .join(', ')})`
    )
  } else {
    expectedMeta = normalizedContract.getLanguageMetadata(expectedLang)
    if (effectiveLanguage !== expectedLang) {
      unmet.push(`effectiveLanguage '${String(effectiveLanguage)}' !== '${expectedLang}'`)
    }
    if (htmlLang !== expectedMeta.htmlLang) {
      unmet.push(`htmlLang '${String(htmlLang)}' !== '${expectedMeta.htmlLang}'`)
    }
    if (ogLocale !== expectedMeta.ogLocale) {
      unmet.push(`ogLocale '${String(ogLocale)}' !== '${expectedMeta.ogLocale}'`)
    }
  }

  // Mandatory explicit contract proving real React route & approved translated content.
  // All flags MUST be own properties with exact primitive boolean values.
  const contractValid =
    isPlainObject(verifiedPageContract) &&
    hasOwn(verifiedPageContract, 'routePath') &&
    hasOwn(verifiedPageContract, 'hasMatchedRoute') &&
    hasOwn(verifiedPageContract, 'hasApprovedContent') &&
    hasOwn(verifiedPageContract, 'isFallback') &&
    hasOwn(verifiedPageContract, 'isErrorPage') &&
    verifiedPageContract.routePath === url &&
    verifiedPageContract.hasMatchedRoute === true &&
    verifiedPageContract.hasApprovedContent === true &&
    verifiedPageContract.isFallback === false &&
    verifiedPageContract.isErrorPage === false

  if (!contractValid) {
    unmet.push(
      'missing or invalid explicit verified route/content contract (requires plain object with own properties routePath===url, hasMatchedRoute===true, hasApprovedContent===true, isFallback===false, isErrorPage===false)'
    )
  }

  const head = typeof finalHeadContent === 'string' ? finalHeadContent : ''
  const body = typeof cleanAppHtml === 'string' ? cleanAppHtml : ''
  const expectedCanonical = `${SITE_ORIGIN}${url.endsWith('/') ? url : `${url}/`}`

  const canonicalMatch = head.match(/<link\b[^>]*\brel\s*=\s*"canonical"[^>]*>/i)
  const canonicalHref = canonicalMatch?.[0]?.match(/\bhref\s*=\s*"([^"]*)"/i)?.[1]
  if (canonicalHref !== expectedCanonical) {
    unmet.push(`canonical '${String(canonicalHref)}' !== '${expectedCanonical}'`)
  }

  const ogLocaleMatch = head.match(/<meta\b[^>]*\bproperty\s*=\s*"og:locale"[^>]*>/i)
  const headOgLocale = ogLocaleMatch?.[0]?.match(/\bcontent\s*=\s*"([^"]*)"/i)?.[1]
  if (expectedMeta && headOgLocale !== expectedMeta.ogLocale) {
    unmet.push(`head og:locale '${String(headOgLocale)}' !== '${expectedMeta.ogLocale}'`)
  }

  const titleMatch = head.match(/<title[^>]*>([^<]+)<\/title>/i)
  if (!titleMatch || !titleMatch[1].trim()) {
    unmet.push('missing non-empty <title>')
  }

  const descMatch = head.match(/<meta\b[^>]*\bname\s*=\s*"description"[^>]*>/i)
  const descContent = descMatch?.[0]?.match(/\bcontent\s*=\s*"([^"]*)"/i)?.[1]
  if (!descContent || !descContent.trim()) {
    unmet.push('missing non-empty meta description')
  }

  if (/Página não encontrada/i.test(body)) {
    unmet.push('rendered content contains Portuguese 404/fallback marker')
  }

  if (unmet.length > 0) {
    throw new Error(
      `Foreign SSG validation blocked for '${url}': ${unmet.join('; ')}`
    )
  }
  return true
}

export function buildEffectivePrerenderList(baseRoutes, foreignEligibleRoutes, distRoot = DIST_ROOT) {
  const effective = []
  const seenUrls = new Map()
  const seenFiles = new Map()

  const addRoute = (url, isForeign) => {
    const outPath = resolveSafeOutputPath(url, distRoot)
    const normalizedUrl = url === '/' ? '/' : (url.endsWith('/') ? url : `${url}/`)
    const existingByUrl = seenUrls.get(normalizedUrl)
    const existingByFile = seenFiles.get(outPath)

    if (existingByUrl || existingByFile) {
      if (isForeign) {
        const existing = existingByUrl || existingByFile
        let collisionType
        if (existingByUrl) {
          if (existingByUrl.isForeign) {
            collisionType =
              existingByUrl.url === url
                ? 'duplicate_foreign_url'
                : 'duplicate_foreign_normalized_url'
          } else {
            collisionType =
              existingByUrl.url === url
                ? 'collision_with_base_route'
                : 'collision_with_base_route_normalized'
          }
        } else {
          collisionType = existingByFile.isForeign
            ? 'output_file_collision_with_foreign'
            : 'output_file_collision_with_base'
        }
        throw new Error(
          `Foreign SSG route collision [${collisionType}]: conflicting='${url}', existing='${existing.url}', outputPath='${outPath}'`
        )
      }
      console.warn(`⚠️ Skipping duplicate or colliding SSG route: ${url}`)
      return
    }

    const record = { url, fullPath: outPath, isForeign }
    seenUrls.set(normalizedUrl, record)
    seenFiles.set(outPath, record)
    effective.push(record)
  }

  for (const url of baseRoutes) {
    addRoute(url, false)
  }
  for (const url of foreignEligibleRoutes) {
    addRoute(url, true)
  }
  return effective
}

async function start() {
  console.log('--- Starting Pre-rendering ---')

  const template = fs.readFileSync(toAbsolute('dist/index.html'), 'utf-8')
  const serverEntry = await import('./dist/server/entry-server.js')
  const { render, getEligibleForeignSSGPaths } = serverEntry

  if (typeof render !== 'function') {
    throw new Error('SSG integration contract violation: render export is missing from entry-server.js')
  }

  const metadataContract = validateLanguageMetadataExports(serverEntry)
  const defaultHtmlLang = metadataContract.getLanguageMetadata(
    metadataContract.defaultLanguage
  ).htmlLang
  const eligibleForeignRoutes = resolveValidatedForeignSSGRoutes(getEligibleForeignSSGPaths)
  const effectiveRoutes = buildEffectivePrerenderList(
    [...routesToPrerender, ...technicalPaginationRoutes],
    eligibleForeignRoutes
  )
  const foreignFailures = []

  // Render routes in parallel batches to minimize build time without altering SSR output
  const CONCURRENCY = 10;
  for (let i = 0; i < effectiveRoutes.length; i += CONCURRENCY) {
    const batch = effectiveRoutes.slice(i, i + CONCURRENCY);
    await Promise.all(batch.map(async ({ url, fullPath, isForeign }) => {
      try {
        const renderResult = await render(url)
        const { html: appHtml, helmet } = renderResult

        // Combine helmet data ensuring strings
        const helmetContent = `
          ${helmet.title?.toString() || ''}
          ${helmet.meta?.toString() || ''}
          ${helmet.link?.toString() || ''}
        `.trim();

        // Scrap from body as fallback - only if NOT in helmet
        const headTagsRegex = /<(title|meta|link)[^>]*>(.*?<\/\1>)?/g;
        const bodyTags = appHtml.match(headTagsRegex) || [];
        
        // Deduplicate and process tags
        const processHeadTags = (helmetStr, bodyTagsArray) => {
          const helmetTags = helmetStr.match(/<(title|meta|link|script)[^>]*>(.*?<\/\1>)?/g) || [];
          const seen = new Set();
          const result = [];
          
          const addTag = (tag) => {
            let key;
            if (tag.startsWith('<title>')) {
              key = 'title';
            } else if (tag.includes('name=')) {
              key = 'name:' + tag.match(/name="([^"]*)"/)?.[1]?.toLowerCase();
            } else if (tag.includes('property=')) {
              key = 'property:' + tag.match(/property="([^"]*)"/)?.[1]?.toLowerCase();
            } else if (tag.includes('rel="canonical"')) {
              key = 'canonical';
            } else if (tag.includes('rel=')) {
              key = 'rel:' + tag.match(/rel="([^"]*)"/)?.[1]?.toLowerCase();
            } else {
              key = tag.replace(/\s+/g, ' ').trim();
            }

            if (key && !seen.has(key)) {
              seen.add(key);
              result.push(tag);
              return true;
            }
            return false;
          };

          // Priority 1: Helmet tags
          helmetTags.forEach(addTag);
          
          // Priority 2: Body leaked tags (only if not seen)
          bodyTagsArray.forEach(addTag);

          return result.join('\n    ');
        };
        
        const finalHeadContent = processHeadTags(helmetContent, bodyTags);
        
        // Aggressively remove these from body
        const cleanAppHtml = appHtml.replace(headTagsRegex, '');

        const hasPageTitle = /<title[\s>]/i.test(finalHeadContent);
        const hasPageLegalService = /"@type"\s*:\s*"LegalService"[^}]*"(?:address|streetAddress|postalCode|name)"/i.test(cleanAppHtml);

        const targetHtmlLang = isForeign
          ? renderResult.htmlLang
          : metadataContract.allowedHtmlLangs.has(renderResult.htmlLang)
            ? renderResult.htmlLang
            : defaultHtmlLang

        if (isForeign) {
          validateForeignRenderedPage({
            url,
            effectiveLanguage: renderResult.effectiveLanguage,
            htmlLang: renderResult.htmlLang,
            ogLocale: renderResult.ogLocale,
            finalHeadContent,
            cleanAppHtml,
            verifiedPageContract: renderResult.verifiedPageContract,
            metadataContract,
          });
        }

        let baseTemplate = applyHtmlLangAttribute(
          template,
          targetHtmlLang,
          metadataContract.allowedHtmlLangs
        );
        if (hasPageTitle) {
          baseTemplate = baseTemplate.replace(/<title>[\s\S]*?<\/title>\s*/i, '');
        }
        if (hasPageLegalService) {
          baseTemplate = baseTemplate.replace(
            /<!--\s*Structured Data \(Schema\.org\)\s*-->\s*<script type="application\/ld\+json">[\s\S]*?<\/script>\s*/i,
            ''
          );
        }

        let html = baseTemplate
          .replace(`<!--app-html-->`, cleanAppHtml)
          .replace(`<script id="seo-head"></script>`, finalHeadContent)

        // Construct directory safely from pre-validated output path
        const dirPath = path.dirname(fullPath)
        
        if (!fs.existsSync(dirPath)) {
          fs.mkdirSync(dirPath, { recursive: true })
        }
        
        fs.writeFileSync(fullPath, html)
        console.log(`✓ Generated: ${fullPath}`)
      } catch (err) {
        if (isForeign) {
          foreignFailures.push({ url, message: err.message })
          console.error(`✗ Foreign SSG failed for ${url}: ${err.message}`)
          return
        }
        console.warn(`⚠️ Warning: Failed to pre-render route ${url}:`, err.message)
      }
    }));
  }

  // Generate institutional 404.html (noindex, follow; no canonical) for real HTTP 404 responses (P0-1)
  const stylesheetTags = (template.match(/<link[^>]*rel="stylesheet"[^>]*>/gi) || [])
    .filter((tag) => !/fonts\.googleapis\.com/i.test(tag))
    .join('\n    ')
  const notFoundHtml = `<!DOCTYPE html>
<html lang="pt-BR">
  <head>
    <meta charset="UTF-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1.0" />
    <title>Página não encontrada | Soares Martins Advogados</title>
    <meta name="robots" content="noindex, follow" />
    <meta name="description" content="A página solicitada não foi encontrada. Acesse a página inicial, áreas de atuação, blog jurídico ou contato de Soares Martins Advogados." />
    <link rel="icon" type="image/svg+xml" href="/favicon.svg" />
    <link rel="preconnect" href="https://fonts.googleapis.com" />
    <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin />
    <link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700&family=Playfair+Display:wght@700&display=swap" />
    ${stylesheetTags}
  </head>
  <body class="bg-midnight text-white min-h-screen flex flex-col items-center justify-center px-6 py-16 font-sans">
    <main class="max-w-xl w-full text-center space-y-6 bg-midnight-light/60 border border-white/10 rounded-2xl p-8 md:p-12">
      <p class="text-bronze text-sm font-bold tracking-widest uppercase">Erro 404</p>
      <h1 class="font-serif text-3xl md:text-4xl font-bold text-white">Página não encontrada</h1>
      <p class="text-gray-300 text-base leading-relaxed">
        O endereço acessado não existe ou não está disponível no momento. Você pode retornar à página inicial ou acessar diretamente nossas principais áreas.
      </p>
      <div class="flex flex-wrap justify-center gap-3 pt-2">
        <a href="/" class="px-5 py-2.5 rounded-lg bg-bronze text-midnight font-semibold hover:opacity-90 transition">Página inicial</a>
        <a href="/servicos/" class="px-5 py-2.5 rounded-lg border border-white/20 text-white hover:border-bronze hover:text-bronze transition">Áreas de Atuação</a>
        <a href="/blog/" class="px-5 py-2.5 rounded-lg border border-white/20 text-white hover:border-bronze hover:text-bronze transition">Blog Jurídico</a>
        <a href="/contato/" class="px-5 py-2.5 rounded-lg border border-white/20 text-white hover:border-bronze hover:text-bronze transition">Contato</a>
      </div>
      <p class="text-xs text-gray-400 pt-4">
        Soares Martins Advogados — Rua Visconde de Pirajá, 414, Sala 718, Ipanema, Rio de Janeiro/RJ
      </p>
    </main>
  </body>
</html>
`
  fs.writeFileSync(path.resolve(DIST_ROOT, '404.html'), notFoundHtml)
  console.log(`✓ Generated: ${path.resolve(DIST_ROOT, '404.html')}`)

  console.log('--- Pre-rendering Complete ---')
  
  console.log('--- Cleaning up Temporary SSR Build ---')
  try {
    fs.rmSync(toAbsolute('dist/server'), { recursive: true, force: true })
    console.log('✓ Temporary SSR folder removed successfully.')
  } catch (err) {
    console.error('Warning: Failed to clean up temporary SSR build:', err)
  }

  if (foreignFailures.length > 0) {
    throw new Error(
      `Foreign SSG aborted with ${foreignFailures.length} failure(s): ${foreignFailures
        .map((f) => `[${f.url}] ${f.message}`)
        .join(' | ')}`
    )
  }
}

const isDirectExecution =
  Boolean(process.argv[1]) && path.resolve(process.argv[1]) === __filename

if (isDirectExecution) {
  start().catch((err) => {
    console.error('Pre-rendering encountered top-level error:', err)
    process.exitCode = 1
  })
}
