/**
 * Suíte de testes de metadados linguísticos, consistência SSR/cliente e proteções SSG
 * (Prompts 7.4.2.4 e 7.4.2.4.1) exercitando diretamente os módulos reais de produção:
 * - utils/i18n/language.ts (DEFAULT_LANGUAGE, SUPPORTED_LANGUAGES, LANGUAGE_METADATA,
 *   getLanguageMetadata, resolveLanguageFromPath)
 * - utils/i18n/routeMap.ts (ROUTE_MAP, resolveEffectiveLanguage, resolveEffectiveLanguageMetadata*)
 * - components/SEO.tsx (via LanguageProvider + MemoryRouter + renderToStaticMarkup)
 * - entry-server.tsx (render + reexports canônicos de metadados)
 * - prerender.js (validateLanguageMetadataExports, applyHtmlLangAttribute,
 *   resolveValidatedForeignSSGRoutes, hasUnsafeOutputSegment, resolveSafeOutputPath,
 *   buildEffectivePrerenderList, validateForeignRenderedPage)
 *
 * Executar com: ./node_modules/.bin/tsx --test --test-reporter=spec utils/i18n/i18n.metadata.test.tsx
 * Zero dependências externas adicionadas ao projeto.
 *
 * Limitação documentada:
 * Estes testes comprovam resolução determinística de metadados, execução SSR real e contratos SSG.
 * Não comprovam hidratação executada em navegador real (libXtst.so.6 ausente neste contêiner).
 */

import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { spawnSync } from 'node:child_process';
import * as nodeModule from 'node:module';
import React from 'react';
import { renderToStaticMarkup } from 'react-dom/server';
import { MemoryRouter } from 'react-router-dom';
import {
  DEFAULT_LANGUAGE,
  SUPPORTED_LANGUAGES,
  LANGUAGE_METADATA,
  getLanguageMetadata,
  resolveLanguageFromPath,
} from './language.ts';
import {
  ROUTE_MAP,
  resolveEffectiveLanguage,
  resolveEffectiveLanguageMetadata,
  resolveEffectiveLanguageMetadataFromMatch,
  type RouteGroup,
  type RouteMatch,
} from './routeMap.ts';
import {
  applyHtmlLangAttribute,
  buildEffectivePrerenderList,
  hasUnsafeOutputSegment,
  resolveSafeOutputPath,
  resolveValidatedForeignSSGRoutes,
  validateForeignRenderedPage,
  validateLanguageMetadataExports,
} from '../../prerender.js';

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

const { HelmetProvider } = await import('react-helmet-async');
const { LanguageProvider } = await import('../../context/LanguageContext.tsx');
const { default: SEO } = await import('../../components/SEO.tsx');
const entryServer = await import('../../entry-server.tsx');
const { render } = entryServer;

const REAL_METADATA_CONTRACT = validateLanguageMetadataExports({
  DEFAULT_LANGUAGE,
  SUPPORTED_LANGUAGES,
  LANGUAGE_METADATA,
  getLanguageMetadata,
});

function makeFixtureMatch(
  id: string,
  language: 'en' | 'es',
  overrides: Partial<RouteMatch['entry']>,
): RouteMatch {
  const entry: RouteMatch['entry'] = {
    path: language === 'en' ? `/en/${id}/` : `/es/${id}/`,
    availability: 'existing_local',
    availableForNavigation: false,
    availableForRendering: true,
    needsEditorialReview: false,
    needsLegalReview: false,
    ...overrides,
  };
  const group: RouteGroup = {
    id: `fixture-${id}`,
    category: 'structural',
    variants: {
      [language]: entry,
    },
  };
  return { group, language, entry };
}

function makeValidForeignPayload(lang: 'en' | 'es', slug: string) {
  const url = `/${lang}/${slug}/`;
  const meta = getLanguageMetadata(lang);
  return {
    url,
    effectiveLanguage: lang,
    htmlLang: meta.htmlLang,
    ogLocale: meta.ogLocale,
    finalHeadContent: [
      `<title>Page ${slug} | Soares Martins</title>`,
      `<meta name="description" content="Description for ${slug}">`,
      `<link rel="canonical" href="https://soaresmartinsadv.com${url}">`,
      `<meta property="og:locale" content="${meta.ogLocale}">`,
    ].join('\n'),
    cleanAppHtml: `<main><h1>Page ${slug}</h1></main>`,
    verifiedPageContract: {
      routePath: url,
      hasMatchedRoute: true,
      hasApprovedContent: true,
      isFallback: false,
      isErrorPage: false,
    } as Record<string, unknown>,
    metadataContract: REAL_METADATA_CONTRACT,
  };
}

test('M01: matriz completa de metadados linguísticos (10 cenários, Prompt 7.4.2.4 Seção 19)', () => {
  const realCases: ReadonlyArray<readonly [string, string, 'pt' | 'en' | 'es', string, string]> = [
    ['Homepage portuguesa', '/', 'pt', 'pt-BR', 'pt_BR'],
    ['Artigo português', '/blog/direito-imobiliario-due-diligence-compra/', 'pt', 'pt-BR', 'pt_BR'],
    ['Imóvel português', '/assessoria-leiloes-judiciais-imoveis-rio-de-janeiro/copacabana/apartamento/avenida-atlantica-2376/', 'pt', 'pt-BR', 'pt_BR'],
    ['URL inglesa planejada', '/en/about/', 'pt', 'pt-BR', 'pt_BR'],
    ['URL espanhola planejada', '/es/sobre-nosotros/', 'pt', 'pt-BR', 'pt_BR'],
    ['URL estrangeira desconhecida', '/en/rota-desconhecida-7424/', 'pt', 'pt-BR', 'pt_BR'],
  ];

  for (const [label, url, eff, htmlLang, ogLocale] of realCases) {
    const meta = resolveEffectiveLanguageMetadata(url);
    assert.equal(meta.code, eff, `code inválido para ${label}`);
    assert.equal(meta.htmlLang, htmlLang, `htmlLang inválido para ${label}`);
    assert.equal(meta.ogLocale, ogLocale, `ogLocale inválido para ${label}`);
  }

  const enApproved = makeFixtureMatch('about-ok', 'en', {});
  const esApproved = makeFixtureMatch('sobre-ok', 'es', {});
  const enEditorialPending = makeFixtureMatch('about-ed', 'en', { needsEditorialReview: true });
  const esLegalPending = makeFixtureMatch('sobre-jur', 'es', { needsLegalReview: true });

  const fixtureCases: ReadonlyArray<readonly [string, 'en' | 'es', RouteMatch, 'pt' | 'en' | 'es', string, string]> = [
    ['URL inglesa autorizada em fixture', 'en', enApproved, 'en', 'en', 'en_US'],
    ['URL espanhola autorizada em fixture', 'es', esApproved, 'es', 'es', 'es_ES'],
    ['Revisão editorial pendente', 'en', enEditorialPending, 'pt', 'pt-BR', 'pt_BR'],
    ['Revisão jurídica pendente', 'es', esLegalPending, 'pt', 'pt-BR', 'pt_BR'],
  ];

  for (const [label, identified, match, eff, htmlLang, ogLocale] of fixtureCases) {
    const meta = resolveEffectiveLanguageMetadataFromMatch(identified, match);
    assert.equal(meta.code, eff, `code inválido para ${label}`);
    assert.equal(meta.htmlLang, htmlLang, `htmlLang inválido para ${label}`);
    assert.equal(meta.ogLocale, ogLocale, `ogLocale inválido para ${label}`);
  }
});

test('M02: getLanguageMetadata preserva defesa contra argumentos inválidos e protótipo', () => {
  for (const bad of [null, undefined, '', 'fr', 'constructor', '__proto__', 'toString', 'hasOwnProperty']) {
    const meta = getLanguageMetadata(bad as 'pt');
    assert.equal(meta.code, 'pt');
    assert.equal(meta.htmlLang, 'pt-BR');
    assert.equal(meta.ogLocale, 'pt_BR');
  }
});

test('M03: entry-server.tsx render() retorna metadados linguísticos consistentes com resolveEffectiveLanguageMetadata', () => {
  assert.equal('localStorage' in globalThis, false);
  assert.equal('document' in globalThis, false);
  assert.equal('window' in globalThis, false);

  const urls = [
    '/',
    '/direito-imobiliario/',
    '/blog/direito-imobiliario-due-diligence-compra/',
    '/assessoria-leiloes-judiciais-imoveis-rio-de-janeiro/copacabana/apartamento/avenida-atlantica-2376/',
    ...ROUTE_MAP.flatMap((g) => [g.variants.en?.path, g.variants.es?.path].filter((x): x is string => Boolean(x))),
    '/en/nao-existe/',
    '/es/nao-existe/',
  ];

  for (const url of urls) {
    const expected = resolveEffectiveLanguageMetadata(url);
    const result = render(url);
    assert.equal(result.effectiveLanguage, expected.code, `effectiveLanguage divergente em '${url}'`);
    assert.equal(result.htmlLang, expected.htmlLang, `htmlLang divergente em '${url}'`);
    assert.equal(result.ogLocale, expected.ogLocale, `ogLocale divergente em '${url}'`);
    assert.equal(result.effectiveLanguage, 'pt', `nenhuma URL real deve promover idioma estrangeiro ('${url}')`);
    assert.equal(typeof result.html, 'string');
    assert.ok(result.helmet && typeof result.helmet === 'object');
    assert.equal(resolveLanguageFromPath(url) === 'pt' || result.effectiveLanguage === 'pt', true);

    const ogMatches = result.html.match(/<meta[^>]*property="og:locale"[^>]*>/gi);
    if (ogMatches && ogMatches.length > 0) {
      assert.ok(
        ogMatches.every((tag) => tag.includes('content="pt_BR"')),
        `og:locale promovido indevidamente em '${url}': ${ogMatches.join(', ')}`,
      );
    }
  }
});

test('M04: SEO.tsx resolve og:locale pelo idioma efetivo e falha explicitamente fora de LanguageProvider', () => {
  for (const url of ['/', '/historia/', '/en/about/', '/es/sobre-nosotros/', '/en/desconhecida/']) {
    const html = renderToStaticMarkup(
      React.createElement(
        HelmetProvider,
        {},
        React.createElement(
          MemoryRouter,
          { initialEntries: [url] },
          React.createElement(
            LanguageProvider,
            {},
            React.createElement(SEO, {
              title: 'Teste SEO',
              description: 'Descrição de teste SEO',
            }),
          ),
        ),
      ),
    );
    assert.ok(
      html.includes('<meta property="og:locale" content="pt_BR"/>'),
      `SEO deveria emitir og:locale="pt_BR" em '${url}' (html=${html})`,
    );
    assert.equal(html.includes('og:locale:alternate'), false, 'og:locale:alternate não deve ser emitido');
  }

  assert.throws(
    () =>
      renderToStaticMarkup(
        React.createElement(
          HelmetProvider,
          {},
          React.createElement(
            MemoryRouter,
            { initialEntries: ['/'] },
            React.createElement(SEO, { title: 'Fora do Provider', description: 'Teste' }),
          ),
        ),
      ),
    /useLanguage must be used within a LanguageProvider/,
  );
});

test('M05: resolveValidatedForeignSSGRoutes diferencia lista vazia válida, export ausente e retorno inválido', () => {
  assert.deepEqual(resolveValidatedForeignSSGRoutes(() => []), []);
  assert.deepEqual(resolveValidatedForeignSSGRoutes(() => ['/en/about/', '/es/contacto/']), [
    '/en/about/',
    '/es/contacto/',
  ]);

  assert.throws(() => resolveValidatedForeignSSGRoutes(undefined), /missing or not a function/);
  assert.throws(() => resolveValidatedForeignSSGRoutes(null), /missing or not a function/);
  assert.throws(() => resolveValidatedForeignSSGRoutes('nope'), /missing or not a function/);

  assert.throws(() => resolveValidatedForeignSSGRoutes(() => null), /must return an array/);
  assert.throws(() => resolveValidatedForeignSSGRoutes(() => ({ paths: [] })), /must return an array/);
  assert.throws(() => resolveValidatedForeignSSGRoutes(() => [123]), /invalid route entry/);
  assert.throws(() => resolveValidatedForeignSSGRoutes(() => ['']), /invalid route entry/);
  assert.throws(() => resolveValidatedForeignSSGRoutes(() => ['/historia/']), /non-foreign route/);
  assert.throws(() => resolveValidatedForeignSSGRoutes(() => ['/en/../historia/']), /unsafe foreign route/);
});

test('M06: applyHtmlLangAttribute altera exclusivamente o atributo lang da tag <html> com Set derivado da fonte única', () => {
  const sample = '<!DOCTYPE html>\n<html lang="pt-BR">\n<head></head>\n<body><p lang="pt-BR">Texto jurídico</p><span lang="en">due diligence</span></body>\n</html>';
  const allowed = REAL_METADATA_CONTRACT.allowedHtmlLangs;

  const enHtml = applyHtmlLangAttribute(sample, 'en', allowed);
  assert.ok(enHtml.includes('<html lang="en">'));
  assert.ok(enHtml.includes('<p lang="pt-BR">Texto jurídico</p>'));
  assert.ok(enHtml.includes('<span lang="en">due diligence</span>'));

  const esHtml = applyHtmlLangAttribute(sample, 'es', allowed);
  assert.ok(esHtml.includes('<html lang="es">'));
  assert.ok(esHtml.includes('<p lang="pt-BR">Texto jurídico</p>'));

  const noLang = '<!DOCTYPE html><html><head></head><body></body></html>';
  assert.ok(applyHtmlLangAttribute(noLang, 'pt-BR', allowed).includes('<html lang="pt-BR">'));

  assert.throws(() => applyHtmlLangAttribute(sample, 'fr', allowed), /unsupported html lang/);
  assert.throws(() => applyHtmlLangAttribute(sample, 'pt-BR', new Set()), /non-empty Set/);
  assert.throws(() => applyHtmlLangAttribute(sample, 'pt-BR', undefined), /non-empty Set/);
  assert.throws(() => applyHtmlLangAttribute('<body>sem html</body>', 'pt-BR', allowed), /opening <html> tag not found/);
});

test('M07: validação complementar de caminhos de saída em prerender.js (Prompt 7.4.2.4 Seção 16)', () => {
  const unsafePaths = [
    'https://evil.com/en/about/',
    '//evil.com/en/about/',
    '/en\\about/',
    '/en/about/?utm=1',
    '/en/about/#section',
    '/en/./about/',
    '/en/../contato/',
    '/en/%2e/about/',
    '/en/%2e%2e/contato/',
    '/en/.%2e/contato/',
    '/en/%2e./contato/',
    '/en/%2fabout/',
    '/en/%5cabout/',
    '/en/%ZZ/about/',
    '/en/bad%/about/',
    '/en/bad%2/about/',
    '/en/about with space/',
    '/en/about\nline/',
    '/en//about/',
    '',
    'en/about/',
  ];

  for (const bad of unsafePaths) {
    assert.equal(hasUnsafeOutputSegment(bad), true, `Deveria rejeitar '${bad}'`);
    assert.throws(() => resolveSafeOutputPath(bad, '/tmp/mock-dist'), /Unsafe SSG output route rejected/);
  }
});

test('M08: validateForeignRenderedPage bloqueia geração inválida, divergência de metadados e ausência de contrato', () => {
  const validPayload = makeValidForeignPayload('en', 'about');
  assert.equal(validateForeignRenderedPage(validPayload), true);

  assert.throws(() => validateForeignRenderedPage({ ...validPayload, effectiveLanguage: 'pt' }), /effectiveLanguage/);
  assert.throws(() => validateForeignRenderedPage({ ...validPayload, htmlLang: 'pt-BR' }), /htmlLang/);
  assert.throws(() => validateForeignRenderedPage({ ...validPayload, ogLocale: 'pt_BR' }), /ogLocale/);
  assert.throws(
    () =>
      validateForeignRenderedPage({
        ...validPayload,
        finalHeadContent: validPayload.finalHeadContent.replace('https://soaresmartinsadv.com/en/about/', 'https://soaresmartinsadv.com/historia/'),
      }),
    /canonical/,
  );
  assert.throws(
    () =>
      validateForeignRenderedPage({
        ...validPayload,
        finalHeadContent: validPayload.finalHeadContent.replace('content="en_US"', 'content="pt_BR"'),
      }),
    /head og:locale/,
  );
  assert.throws(
    () =>
      validateForeignRenderedPage({
        ...validPayload,
        finalHeadContent: validPayload.finalHeadContent.replace('<title>Page about | Soares Martins</title>', ''),
      }),
    /missing non-empty <title>/,
  );
  assert.throws(
    () =>
      validateForeignRenderedPage({
        ...validPayload,
        finalHeadContent: validPayload.finalHeadContent.replace('<meta name="description" content="Description for about">', ''),
      }),
    /missing non-empty meta description/,
  );
  assert.throws(
    () =>
      validateForeignRenderedPage({
        ...validPayload,
        cleanAppHtml: '<main><h1>Página não encontrada</h1></main>',
      }),
    /404\/fallback marker/,
  );
  assert.throws(
    () => validateForeignRenderedPage({ ...validPayload, metadataContract: undefined }),
    /SSG metadata contract violation/,
  );
});

test('M09: fonte única de metadados eliminada duplicação em prerender.js e valida exportações SSR', () => {
  const prerenderSrc = fs.readFileSync(path.resolve(process.cwd(), 'prerender.js'), 'utf-8');
  assert.equal(prerenderSrc.includes('EXPECTED_LOCALE_BY_LANG'), false, 'mapa duplicado EXPECTED_LOCALE_BY_LANG não deve existir');
  assert.equal(prerenderSrc.includes("new Set(['pt-BR', 'en', 'es'])"), false, 'lista manual ALLOWED_HTML_LANGS não deve existir');

  // Reexportação real de entry-server.tsx deve ser idêntica à fonte única utils/i18n/language.ts
  assert.equal(entryServer.DEFAULT_LANGUAGE, DEFAULT_LANGUAGE);
  assert.deepEqual(entryServer.SUPPORTED_LANGUAGES, SUPPORTED_LANGUAGES);
  assert.equal(entryServer.LANGUAGE_METADATA, LANGUAGE_METADATA);
  assert.equal(entryServer.getLanguageMetadata, getLanguageMetadata);

  const validated = validateLanguageMetadataExports(entryServer);
  assert.deepEqual(Array.from(validated.allowedHtmlLangs), ['pt-BR', 'en', 'es']);

  // Exportações ausentes ou incompatíveis devem falhar explicitamente
  assert.throws(() => validateLanguageMetadataExports(null), /must be a non-null object/);
  assert.throws(() => validateLanguageMetadataExports({ ...entryServer, SUPPORTED_LANGUAGES: undefined }), /SUPPORTED_LANGUAGES/);
  assert.throws(() => validateLanguageMetadataExports({ ...entryServer, LANGUAGE_METADATA: null }), /LANGUAGE_METADATA/);
  assert.throws(() => validateLanguageMetadataExports({ ...entryServer, getLanguageMetadata: undefined }), /getLanguageMetadata/);
  assert.throws(() => validateLanguageMetadataExports({ ...entryServer, DEFAULT_LANGUAGE: 'fr' }), /DEFAULT_LANGUAGE/);
  assert.throws(
    () =>
      validateLanguageMetadataExports({
        ...entryServer,
        getLanguageMetadata: (lang: string) =>
          lang === 'en' ? { code: 'en', htmlLang: 'fr', ogLocale: 'fr_FR' } : getLanguageMetadata(lang as 'pt'),
      }),
    /disagree for 'en'/,
  );
  assert.throws(
    () =>
      validateLanguageMetadataExports({
        ...entryServer,
        LANGUAGE_METADATA: {
          ...LANGUAGE_METADATA,
          en: { ...LANGUAGE_METADATA.en, htmlLang: '' },
        },
      }),
    /htmlLang must be a non-empty string/,
  );
});

test('M10: matriz estritamente booleana de verifiedPageContract (isFallback e isErrorPage, EN e ES)', () => {
  const invalidFlagValues: ReadonlyArray<readonly [string, unknown]> = [
    ['true', true],
    ['undefined', undefined],
    ['null', null],
    ['string "false"', 'false'],
    ['string "true"', 'true'],
    ['number 0', 0],
    ['number 1', 1],
    ['object', {}],
    ['array', []],
  ];

  for (const lang of ['en', 'es'] as const) {
    const slug = lang === 'en' ? 'about' : 'sobre-nosotros';
    const base = makeValidForeignPayload(lang, slug);

    // Contrato completo válido
    assert.equal(validateForeignRenderedPage(base), true);

    // Contrato inexistente / tipo incompatível
    for (const badContract of [undefined, null, 'true', 1, [], false]) {
      assert.throws(
        () => validateForeignRenderedPage({ ...base, verifiedPageContract: badContract }),
        /missing or invalid explicit verified route\/content contract/,
      );
    }

    // hasMatchedRoute, hasApprovedContent, routePath
    const noMatched = { ...base.verifiedPageContract };
    delete noMatched.hasMatchedRoute;
    assert.throws(() => validateForeignRenderedPage({ ...base, verifiedPageContract: noMatched }), /route\/content contract/);
    assert.throws(
      () => validateForeignRenderedPage({ ...base, verifiedPageContract: { ...base.verifiedPageContract, hasMatchedRoute: 'true' } }),
      /route\/content contract/,
    );

    const noApproved = { ...base.verifiedPageContract };
    delete noApproved.hasApprovedContent;
    assert.throws(() => validateForeignRenderedPage({ ...base, verifiedPageContract: noApproved }), /route\/content contract/);
    assert.throws(
      () => validateForeignRenderedPage({ ...base, verifiedPageContract: { ...base.verifiedPageContract, hasApprovedContent: 1 } }),
      /route\/content contract/,
    );

    assert.throws(
      () => validateForeignRenderedPage({ ...base, verifiedPageContract: { ...base.verifiedPageContract, routePath: '/outro/' } }),
      /route\/content contract/,
    );

    // Campo ausente para isFallback e isErrorPage
    for (const flag of ['isFallback', 'isErrorPage'] as const) {
      const missingFlag = { ...base.verifiedPageContract };
      delete missingFlag[flag];
      assert.throws(
        () => validateForeignRenderedPage({ ...base, verifiedPageContract: missingFlag }),
        /route\/content contract/,
        `${lang}: ${flag} ausente deveria ser rejeitado`,
      );

      for (const [label, badVal] of invalidFlagValues) {
        assert.throws(
          () =>
            validateForeignRenderedPage({
              ...base,
              verifiedPageContract: { ...base.verifiedPageContract, [flag]: badVal },
            }),
          /route\/content contract/,
          `${lang}: ${flag}=${label} deveria ser rejeitado`,
        );
      }
    }
  }
});

test('M11: matriz de colisões de rotas em buildEffectivePrerenderList (PT avisa, estrangeira é fatal)', () => {
  const mockDist = '/tmp/mock-dist-74241';

  // 1. Lista-base sem duplicidades
  const baseClean = buildEffectivePrerenderList(['/', '/historia/'], [], mockDist);
  assert.deepEqual(baseClean.map((x: { url: string }) => x.url), ['/', '/historia/']);

  // 2. Duplicidade brasileira preexistente (aviso, preserva primeira entrada)
  const baseDup = buildEffectivePrerenderList(['/', '/historia/', '/historia/'], [], mockDist);
  assert.deepEqual(baseDup.map((x: { url: string }) => x.url), ['/', '/historia/']);

  // 3. Rota internacional válida e única
  const singleForeign = buildEffectivePrerenderList(['/', '/historia/'], ['/en/about/'], mockDist);
  assert.deepEqual(
    singleForeign.map((x: { url: string; isForeign: boolean }) => [x.url, x.isForeign]),
    [['/', false], ['/historia/', false], ['/en/about/', true]],
  );

  // 4. Duas rotas internacionais idênticas
  assert.throws(
    () => buildEffectivePrerenderList(['/'], ['/en/about/', '/en/about/'], mockDist),
    /duplicate_foreign_url/,
  );

  // 5. Duas rotas internacionais que diferem apenas pela barra final
  assert.throws(
    () => buildEffectivePrerenderList(['/'], ['/en/about/', '/en/about'], mockDist),
    /duplicate_foreign_normalized_url/,
  );

  // 6. Colisão de rota internacional com entrada da lista-base (exata e normalizada)
  assert.throws(
    () => buildEffectivePrerenderList(['/', '/historia/'], ['/historia/'], mockDist),
    /collision_with_base_route/,
  );
  assert.throws(
    () => buildEffectivePrerenderList(['/', '/historia/'], ['/historia'], mockDist),
    /collision_with_base_route_normalized/,
  );

  // 7. Tentativa de sobrescrever arquivo de saída reservado (mesmo diretório de saída)
  assert.throws(
    () => buildEffectivePrerenderList(['/en/about/'], ['/en/about/'], mockDist),
    /collision_with_base_route/,
  );

  // 8. Lista internacional vazia
  const emptyForeign = buildEffectivePrerenderList(['/'], [], mockDist);
  assert.equal(emptyForeign.length, 1);

  // 9. Caminho internacional inseguro
  assert.throws(
    () => buildEffectivePrerenderList(['/'], ['/en/../contato/'], mockDist),
    /Unsafe SSG output route rejected/,
  );
});

test('M12: subprocessos isolados comprovam exit code != 0 na execução real de prerender.js em falhas de contrato e colisão', () => {
  const tmpDir = fs.mkdtempSync(path.join(os.tmpdir(), 'prerender-74241-'));
  try {
    fs.mkdirSync(path.join(tmpDir, 'dist', 'server'), { recursive: true });
    fs.copyFileSync(path.resolve(process.cwd(), 'prerender.js'), path.join(tmpDir, 'prerender.js'));
    fs.writeFileSync(path.join(tmpDir, 'package.json'), JSON.stringify({ type: 'module' }));
    fs.writeFileSync(path.join(tmpDir, 'dist', 'index.html'), '<!DOCTYPE html><html lang="pt-BR"><head><script id="seo-head"></script></head><body><!--app-html--></body></html>');

    // Cenário A: exportação obrigatória de metadados ausente
    fs.writeFileSync(
      path.join(tmpDir, 'dist', 'server', 'entry-server.js'),
      `export function render() { return { html: '<main>ok</main>', helmet: { title: '', meta: '', link: '' }, effectiveLanguage: 'pt', htmlLang: 'pt-BR', ogLocale: 'pt_BR' }; }
       export function getEligibleForeignSSGPaths() { return []; }`,
    );
    const resMissingMeta = spawnSync(process.execPath, ['prerender.js'], { cwd: tmpDir, encoding: 'utf-8' });
    assert.notEqual(resMissingMeta.status, 0, 'Deveria retornar exit code != 0 sem exports de metadados');
    assert.match(resMissingMeta.stderr, /SSG metadata contract violation/);

    // Cenário B: colisão de rotas internacionais duplicadas
    fs.writeFileSync(
      path.join(tmpDir, 'dist', 'server', 'entry-server.js'),
      `export const DEFAULT_LANGUAGE = 'pt';
       export const SUPPORTED_LANGUAGES = ['pt', 'en', 'es'];
       export const LANGUAGE_METADATA = {
         pt: { code: 'pt', htmlLang: 'pt-BR', ogLocale: 'pt_BR' },
         en: { code: 'en', htmlLang: 'en', ogLocale: 'en_US' },
         es: { code: 'es', htmlLang: 'es', ogLocale: 'es_ES' },
       };
       export function getLanguageMetadata(l) { return LANGUAGE_METADATA[l] ?? LANGUAGE_METADATA.pt; }
       export function render() { return { html: '<main>ok</main>', helmet: { title: '', meta: '', link: '' }, effectiveLanguage: 'pt', htmlLang: 'pt-BR', ogLocale: 'pt_BR' }; }
       export function getEligibleForeignSSGPaths() { return ['/en/about/', '/en/about/']; }`,
    );
    const resCollision = spawnSync(process.execPath, ['prerender.js'], { cwd: tmpDir, encoding: 'utf-8' });
    assert.notEqual(resCollision.status, 0, 'Deveria retornar exit code != 0 em colisão internacional');
    assert.match(resCollision.stderr, /Foreign SSG route collision \[duplicate_foreign_url\]/);
  } finally {
    fs.rmSync(tmpDir, { recursive: true, force: true });
  }
});

test('M13: remove hooks de carregamento (sem efeitos colaterais pós-teste)', () => {
  if (hookHandle && typeof hookHandle.deregister === 'function') {
    hookHandle.deregister();
  }
  assert.equal(resolveEffectiveLanguage('/en/about/'), 'pt');
});
