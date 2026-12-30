/**
 * Suíte de testes SSR/SSG (node:test + node:assert/strict) exercitando diretamente
 * as funções exportadas por entry-server.tsx (render, getEligibleForeignSSGPaths,
 * resolveEffectiveLanguage) com a árvore React real (<App />).
 *
 * Executar com: ./node_modules/.bin/tsx --test --test-reporter=spec utils/i18n/i18n.ssr.test.tsx
 * Zero dependências externas adicionadas ao projeto.
 *
 * Limitação documentada:
 * Este teste comprova execução SSR determinística, consistência linguística servidor-cliente
 * na resolução do idioma efetivo e ausência de ativação prematura de páginas estrangeiras.
 * Não comprova hidratação executada no DOM do navegador nem ausência de hydration mismatch
 * em runtime real (validação pendente em navegador com libXtst.so.6 disponível).
 */

import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import * as nodeModule from 'node:module';
import { ROUTE_MAP, resolveLanguageNavigationDecision } from './routeMap.ts';
import { resolveLanguageFromPath } from './language.ts';
import { translations } from '../../translations/index.ts';

// Stub exclusivamente em memória para ativos binários/CSS durante importação SSR via tsx.
const assetExts = [
  '.png', '.jpg', '.jpeg', '.webp', '.avif', '.svg', '.gif', '.ico',
  '.css', '.scss', '.woff', '.woff2', '.ttf', '.eot',
];
const assetExtPattern = new RegExp(`(${assetExts.map((e) => e.replace('.', '\\.')).join('|')})(\\?.*)?$`, 'i');
const registerHooksFn = (
  nodeModule as unknown as {
    registerHooks?: (hooks: {
      load?: (
        url: string,
        context: Record<string, unknown>,
        nextLoad: (url: string, context: Record<string, unknown>) => unknown,
      ) => unknown;
    }) => { deregister?: () => void };
  }
).registerHooks;

const hookHandle =
  typeof registerHooksFn === 'function'
    ? registerHooksFn({
        load(url, context, nextLoad) {
          if (url.startsWith('file:') && assetExtPattern.test(url)) {
            const cleanUrl = url.split('?')[0];
            const isStyle = /\.(css|scss)$/i.test(cleanUrl);
            const source = isStyle
              ? 'export default {};'
              : `export default ${JSON.stringify(`/stub-asset/${path.basename(cleanUrl)}`)};`;
            return { format: 'module', shortCircuit: true, source };
          }
          if (url.includes('/node_modules/react-helmet-async/')) {
            const source = `
              import { createRequire } from 'node:module';
              const req = createRequire(import.meta.url);
              const mod = req(${JSON.stringify(new URL(url).pathname)});
              export const Helmet = mod.Helmet;
              export const HelmetProvider = mod.HelmetProvider;
              export const HelmetData = mod.HelmetData;
              export default mod;
            `;
            return { format: 'module', shortCircuit: true, source };
          }
          return nextLoad(url, context);
        },
      })
    : null;

const entryServer = await import('../../entry-server.tsx');
const { render, getEligibleForeignSSGPaths, resolveEffectiveLanguage } = entryServer;

function stripTags(html: string): string {
  return html
    .replace(/<script[\s\S]*?<\/script>/gi, ' ')
    .replace(/<style[\s\S]*?<\/style>/gi, ' ')
    .replace(/<[^>]+>/g, ' ')
    .replace(/\s+/g, ' ')
    .trim();
}

const LEGACY_23_URLS: readonly string[] = [
  '/blog/lgpd-condominiums-concierge-cameras/',
  '/blog/stj-rules-animals-condominiums-what-changed/',
  '/blog/delinquency-recovery-legal-strategies/',
  '/blog/condominium-management-budget-forecast/',
  '/blog/technology-condominiums-remote-concierge/',
  '/blog/real-estate-law-due-diligence-property-purchase/',
  '/blog/coexistence-condominiums-noise-common-areas/',
  '/blog/rental-guarantee-best-option/',
  '/blog/fundamental-clauses-rental-contract/',
  '/blog/termination-fine-exemption-rental/',
  '/blog/handover-keys-final-inspection-rental/',
  '/blog/lgpd-condominios-porteria-camaras/',
  '/blog/stj-reglas-animales-condominios-que-ha-cambiado/',
  '/blog/stj-reglas-animals-condominios-que-ha-cambiado/',
  '/blog/morosidad-estrategias-recuperacion-caja/',
  '/blog/gestion-condominios-prevision-presupuestaria/',
  '/blog/tecnologia-condominios-porteria-remota/',
  '/blog/derecho-inmobiliario-due-diligence-compra/',
  '/blog/convivencia-condominios-ruido-areas-comunes/',
  '/blog/garantia-locaticia-mejor-opcion/',
  '/blog/clausulas-fundamentales-contrato-alquiler/',
  '/blog/exencion-multa-rescisoria-alquiler/',
  '/blog/entrega-llaves-inspeccion-final-alquiler/',
];

test('S01: entry-server.tsx exporta render, getEligibleForeignSSGPaths e resolveEffectiveLanguage', () => {
  assert.equal(typeof render, 'function');
  assert.equal(typeof getEligibleForeignSSGPaths, 'function');
  assert.equal(typeof resolveEffectiveLanguage, 'function');
  assert.deepEqual(getEligibleForeignSSGPaths(), []);
  assert.equal(Object.isFrozen(getEligibleForeignSSGPaths()), true);
});

test('S02: SSR renderiza rotas brasileiras principais com idioma efetivo pt, Helmet e conteúdo', () => {
  const ptRoutes = [
    '/',
    '/historia/',
    '/contato/',
    '/direito-imobiliario/',
    '/direito-condominial/',
    '/assessoria-leiloes-judiciais-imoveis-rio-de-janeiro/',
    '/blog/',
    '/blog/direito-imobiliario-due-diligence-compra/',
    '/blog/estrangeiro-pode-comprar-imovel-em-leilao-no-brasil/',
    '/assessoria-leiloes-judiciais-imoveis-rio-de-janeiro/copacabana/apartamento/avenida-atlantica-2376/',
    '/assessoria-leiloes-judiciais-imoveis-rio-de-janeiro/botafogo/apartamento/rua-voluntarios-da-patria-381-apto-305/',
  ];

  for (const url of ptRoutes) {
    assert.equal(resolveLanguageFromPath(url), 'pt', `identified inválido para '${url}'`);
    assert.equal(resolveEffectiveLanguage(url), 'pt', `effective inválido para '${url}'`);

    const { html, helmet } = render(url);
    assert.ok(html.length > 0, `HTML vazio para '${url}'`);
    assert.ok(
      helmet.title.includes('<title') || /<title[^>]*>[^<]+<\/title>/i.test(html),
      `title ausente no helmet e no HTML SSR para '${url}'`,
    );
    assert.ok(
      helmet.meta.includes('name="description"') || /<meta[^>]*name="description"[^>]*>/i.test(html),
      `meta description ausente no helmet e no HTML SSR para '${url}'`,
    );

    const navHtml = (html.match(/<nav[\s\S]*?<\/nav>/i) ?? [''])[0];
    const footerHtml = (html.match(/<footer[\s\S]*?<\/footer>/gi) ?? []).at(-1) ?? '';
    const mainText = stripTags((html.match(/<main[\s\S]*?<\/main>/i) ?? [''])[0]);

    assert.ok(navHtml.includes(translations.pt.nav.history), `Navbar não está em PT em '${url}'`);
    assert.ok(!navHtml.includes(translations.en.nav.history), `Navbar vazou EN em '${url}'`);
    assert.ok(!navHtml.includes(translations.es.nav.history), `Navbar vazou ES em '${url}'`);
    assert.ok(footerHtml.includes(translations.pt.footer.copyright), `Footer não está em PT em '${url}'`);
    assert.ok(mainText.length > 50, `<main> inesperado/curto em '${url}'`);
    assert.equal((html.match(/href="\/(en|es)\//g) ?? []).length, 0, `Link estrangeiro indevido em '${url}'`);
  }
});

test('S03: SSR nas 22 URLs internacionais planejadas mantém idioma efetivo pt, zero traduções e destino PT elegível', () => {
  let checked = 0;
  let emptyMain = 0;
  let notFoundMain = 0;

  for (const group of ROUTE_MAP) {
    const ptPath = group.variants.pt!.path;
    for (const lang of ['en', 'es'] as const) {
      const url = group.variants[lang]!.path;
      assert.equal(resolveLanguageFromPath(url), lang);
      assert.equal(resolveEffectiveLanguage(url), 'pt');

      const { html } = render(url);
      const navHtml = (html.match(/<nav[\s\S]*?<\/nav>/i) ?? [''])[0];
      const footerHtml = (html.match(/<footer[\s\S]*?<\/footer>/gi) ?? []).at(-1) ?? '';
      const mainText = stripTags((html.match(/<main[\s\S]*?<\/main>/i) ?? [''])[0]);

      assert.ok(navHtml.includes(translations.pt.nav.history), `Navbar deveria estar em PT em '${url}'`);
      assert.ok(!navHtml.includes(translations.en.nav.history), `Navbar não deve exibir EN em '${url}'`);
      assert.ok(!navHtml.includes(translations.es.nav.history), `Navbar não deve exibir ES em '${url}'`);
      assert.ok(footerHtml.includes(translations.pt.footer.copyright), `Footer deveria estar em PT em '${url}'`);
      assert.equal((html.match(/aria-current="(true|page)"/g) ?? []).length, 0, `aria-current indevido em '${url}'`);
      assert.equal((html.match(/href="\/(en|es)\//g) ?? []).length, 0, `Link público estrangeiro em '${url}'`);

      const decPt = resolveLanguageNavigationDecision(url, 'pt');
      assert.equal(decPt.shouldNavigate, true);
      assert.equal(decPt.targetPath, ptPath);
      assert.equal(resolveLanguageNavigationDecision(url, 'en').shouldNavigate, false);
      assert.equal(resolveLanguageNavigationDecision(url, 'es').shouldNavigate, false);

      if (mainText.length === 0) emptyMain += 1;
      if (mainText.includes('Página não encontrada')) notFoundMain += 1;
      checked += 1;
    }
  }

  assert.equal(checked, 22);
  assert.equal(emptyMain, 20);
  assert.equal(notFoundMain, 2);
});

test('S04: SSR nas 23 URLs estrangeiras antigas ou problemáticas mantém idioma identificado=pt e efetivo=pt', () => {
  assert.equal(LEGACY_23_URLS.length, 23);
  for (const url of LEGACY_23_URLS) {
    assert.equal(resolveLanguageFromPath(url), 'pt');
    assert.equal(resolveEffectiveLanguage(url), 'pt');
    const { html } = render(url);
    const navHtml = (html.match(/<nav[\s\S]*?<\/nav>/i) ?? [''])[0];
    const footerHtml = (html.match(/<footer[\s\S]*?<\/footer>/gi) ?? []).at(-1) ?? '';
    assert.ok(navHtml.includes(translations.pt.nav.history), `Navbar deveria estar em PT em '${url}'`);
    assert.ok(footerHtml.includes(translations.pt.footer.copyright), `Footer deveria estar em PT em '${url}'`);
    assert.equal((html.match(/href="\/(en|es)\//g) ?? []).length, 0, `Link /en/ ou /es/ indevido em '${url}'`);
  }
});

test('S05: SSR em rotas inexistentes representativas mantém PT sem exceções nem navegação estrangeira', () => {
  for (const url of ['/en/rota-inexistente/', '/es/rota-inexistente/', '/rota-que-nao-existe/']) {
    assert.equal(resolveEffectiveLanguage(url), 'pt');
    const { html } = render(url);
    const navHtml = (html.match(/<nav[\s\S]*?<\/nav>/i) ?? [''])[0];
    assert.ok(navHtml.includes(translations.pt.nav.history));
    assert.equal((html.match(/href="\/(en|es)\//g) ?? []).length, 0);
    if (url.startsWith('/en/') || url.startsWith('/es/')) {
      assert.equal((html.match(/aria-current="(true|page)"/g) ?? []).length, 0);
    }
  }
});

test('S06: render SSR independe de localStorage e mantém compatibilidade com o contrato de lista de prerender.js', () => {
  assert.equal('localStorage' in globalThis, false);
  const { html } = render('/');
  assert.ok(html.includes(translations.pt.nav.history));

  const prerenderSrc = fs.readFileSync(path.resolve(process.cwd(), 'prerender.js'), 'utf-8');
  const match = prerenderSrc.match(/const routesToPrerender = \[([\s\S]*?)\]/);
  assert.ok(match, 'Lista routesToPrerender não encontrada em prerender.js');
  const routes = Array.from(match[1].matchAll(/'([^']+)'/g), (m) => m[1]);
  assert.equal(routes.length, 187);
  assert.equal(new Set(routes).size, 187, 'Não deve haver rotas duplicadas em routesToPrerender');
  const legacySet = new Set(LEGACY_23_URLS);
  for (const r of routes) {
    assert.ok(!r.startsWith('/en/') && !r.startsWith('/es/') && r !== '/en' && r !== '/es', `Rota estrangeira prematura: ${r}`);
    assert.ok(!legacySet.has(r), `URL estrangeira antiga não deve ser pré-renderizada: ${r}`);
    assert.ok(r.startsWith('/') && !r.startsWith('//'), `Rota inválida em routesToPrerender: ${r}`);
    assert.ok(!r.includes('?') && !r.includes('#') && !r.includes('..') && !r.includes('\\'), `Segmento inseguro em routesToPrerender: ${r}`);
  }

  const pagMatch = prerenderSrc.match(/const technicalPaginationRoutes = \[([\s\S]*?)\]/);
  assert.ok(pagMatch, 'Lista technicalPaginationRoutes não encontrada em prerender.js');
  const pagRoutes = Array.from(pagMatch[1].matchAll(/'([^']+)'/g), (m) => m[1]);
  assert.equal(pagRoutes.length, 19);
  assert.equal(new Set(pagRoutes).size, 19, 'Não deve haver duplicatas em technicalPaginationRoutes');
  for (const r of pagRoutes) {
    assert.ok(!r.startsWith('/en/') && !r.startsWith('/es/'), `Rota estrangeira prematura em paginação: ${r}`);
    assert.ok(!routes.includes(r), `Rota técnica de paginação não deve duplicar routesToPrerender: ${r}`);
    assert.ok(r.startsWith('/') && r.endsWith('/'), `Rota de paginação sem barra canônica: ${r}`);
  }
});

test('S07: remove hooks de ativos (sem efeitos colaterais pós-teste)', () => {
  if (hookHandle && typeof hookHandle.deregister === 'function') {
    hookHandle.deregister();
  }
  assert.equal(true, true);
});
