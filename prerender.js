import fs from 'node:fs'
import path from 'node:path'
import { fileURLToPath } from 'node:url'

const __dirname = path.dirname(fileURLToPath(import.meta.url))
const toAbsolute = (p) => path.resolve(__dirname, p)

const template = fs.readFileSync(toAbsolute('dist/index.html'), 'utf-8')
const { render } = await import('./dist/server/entry-server.js')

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
  '/assessoria-leiloes-judiciais/',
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
  // Blog Posts (English)
  '/blog/lgpd-condominiums-concierge-cameras/',
  '/blog/stj-rules-animals-condominiums-what-changed/',
  '/blog/delinquency-recovery-legal-strategies/',
  '/blog/condominium-management-budget-forecast/',
  '/blog/technology-condominiums-remote-concierge/',
  '/blog/real-estate-law-due-diligence-property-purchase/',
  '/blog/coexistence-condominiums-noise-common-areas/',
  // Blog Posts (Spanish)
  '/blog/lgpd-condominios-porteria-camaras/',
  '/blog/stj-reglas-animals-condominios-que-ha-cambiado/',
  '/blog/morosidad-estrategias-recuperacion-caja/',
  '/blog/gestion-condominios-prevision-presupuestaria/',
  '/blog/tecnologia-condominios-porteria-remota/',
  '/blog/derecho-inmobiliario-due-diligence-compra/',
  '/blog/convivencia-condominios-ruido-areas-comunes/',
  '/blog/comprei-paguei-nao-consigo-escritura-imovel/'
]

async function start() {
  console.log('--- Starting Pre-rendering ---')
  
  // Render routes in parallel batches to minimize build time without altering SSR output
  const CONCURRENCY = 10;
  for (let i = 0; i < routesToPrerender.length; i += CONCURRENCY) {
    const batch = routesToPrerender.slice(i, i + CONCURRENCY);
    await Promise.all(batch.map(async (url) => {
      try {
        const { html: appHtml, helmet } = await render(url)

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

        let baseTemplate = template;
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

        // Construct file path
        let filePath;
        if (url === '/') {
          filePath = '/index.html'
        } else {
          const cleanUrl = url.endsWith('/') ? url.slice(0, -1) : url
          filePath = `${cleanUrl}/index.html`
        }

        const fullPath = toAbsolute(`dist${filePath}`)
        const dirPath = path.dirname(fullPath)
        
        if (!fs.existsSync(dirPath)) {
          fs.mkdirSync(dirPath, { recursive: true })
        }
        
        fs.writeFileSync(fullPath, html)
        console.log(`✓ Generated: ${fullPath}`)
      } catch (err) {
        console.warn(`⚠️ Warning: Failed to pre-render route ${url}:`, err.message)
      }
    }));
  }

  console.log('--- Pre-rendering Complete ---')
  
  console.log('--- Cleaning up Temporary SSR Build ---')
  try {
    fs.rmSync(toAbsolute('dist/server'), { recursive: true, force: true })
    console.log('✓ Temporary SSR folder removed successfully.')
  } catch (err) {
    console.error('Warning: Failed to clean up temporary SSR build:', err)
  }
}

start().catch((err) => {
  console.error('Pre-rendering encountered top-level error:', err)
})
