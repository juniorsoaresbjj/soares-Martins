/**
 * Suíte de testes unitários nativos (node:test + node:assert/strict)
 * para utils/i18n/language.ts e utils/i18n/routeMap.ts.
 *
 * Executar com: npx tsx --test utils/i18n/i18n.test.ts
 * Zero dependências externas adicionadas ao projeto.
 */

import test from 'node:test';
import assert from 'node:assert/strict';
import {
  DEFAULT_LANGUAGE,
  LANGUAGE_METADATA,
  SUPPORTED_LANGUAGES,
  getLanguageMetadata,
  isSupportedLanguage,
  resolveLanguageFromPath,
  type SupportedLanguage,
} from './language.ts';
import {
  ROUTE_MAP,
  getAvailableLanguages,
  getDeclaredLanguages,
  getEligibleForeignSSGPaths,
  getEquivalentRoute,
  getPlannedRoute,
  getRouteById,
  getRouteByPath,
  isEntryEligibleForNavigation,
  isEntryEligibleForRendering,
  isEntryEligibleForSSG,
  resolveEffectiveLanguage,
  resolveEffectiveLanguageFromMatch,
  resolveLanguageNavigationDecision,
  validateRouteMap,
  type LocalizedRouteEntry,
  type RouteAvailability,
  type RouteGroup,
  type RouteMatch,
} from './routeMap.ts';
import type { Language } from '../../translations/index.ts';

// Garantia bidirecional em tempo de compilação de equivalência exata entre
// SupportedLanguage (utils/i18n/language.ts) e Language (translations/index.ts).
// Zero dependência de runtime (import type).
type AssertEqual<A, B> =
  (<T>() => T extends A ? 1 : 2) extends (<T>() => T extends B ? 1 : 2) ? true : false;
type AssertTrue<T extends true> = T;

type _LanguageExactEq = AssertTrue<AssertEqual<SupportedLanguage, Language>>;
type _LanguageNoExtraInSupported = AssertTrue<AssertEqual<Exclude<SupportedLanguage, Language>, never>>;
type _LanguageNoExtraInExisting = AssertTrue<AssertEqual<Exclude<Language, SupportedLanguage>, never>>;

const _compatCheck: _LanguageExactEq & _LanguageNoExtraInSupported & _LanguageNoExtraInExisting = true;
void _compatCheck;

// --- 1. Idiomas suportados e metadados (T01–T08) ---
test('T01: SUPPORTED_LANGUAGES contém exatamente pt, en e es', () => {
  assert.deepEqual([...SUPPORTED_LANGUAGES], ['pt', 'en', 'es']);
});

test('T02: DEFAULT_LANGUAGE é pt', () => {
  assert.equal(DEFAULT_LANGUAGE, 'pt');
});

test('T03: isSupportedLanguage valida pt, en e es', () => {
  assert.equal(isSupportedLanguage('pt'), true);
  assert.equal(isSupportedLanguage('en'), true);
  assert.equal(isSupportedLanguage('es'), true);
});

test('T04: isSupportedLanguage rejeita códigos inválidos ou variações regionais', () => {
  assert.equal(isSupportedLanguage('fr'), false);
  assert.equal(isSupportedLanguage('pt-BR'), false);
  assert.equal(isSupportedLanguage('EN'), false);
  assert.equal(isSupportedLanguage(''), false);
});

test('T05: metadados linguísticos de pt (pt-BR / pt_BR)', () => {
  const m = getLanguageMetadata('pt');
  assert.equal(m.code, 'pt');
  assert.equal(m.htmlLang, 'pt-BR');
  assert.equal(m.hrefLang, 'pt-BR');
  assert.equal(m.ogLocale, 'pt_BR');
  assert.equal(m.pathPrefix, '');
});

test('T06: metadados linguísticos de en (en / en_US preliminar)', () => {
  const m = getLanguageMetadata('en');
  assert.equal(m.code, 'en');
  assert.equal(m.htmlLang, 'en');
  assert.equal(m.hrefLang, 'en');
  assert.equal(m.ogLocale, 'en_US');
  assert.equal(m.pathPrefix, '/en');
});

test('T07: metadados linguísticos de es (es / es_ES preliminar)', () => {
  const m = getLanguageMetadata('es');
  assert.equal(m.code, 'es');
  assert.equal(m.htmlLang, 'es');
  assert.equal(m.hrefLang, 'es');
  assert.equal(m.ogLocale, 'es_ES');
  assert.equal(m.pathPrefix, '/es');
});

test('T08: LANGUAGE_METADATA é congelado (imutável)', () => {
  assert.equal(Object.isFrozen(LANGUAGE_METADATA), true);
  assert.equal(Object.isFrozen(LANGUAGE_METADATA.pt), true);
  assert.equal(Object.isFrozen(LANGUAGE_METADATA.en), true);
  assert.equal(Object.isFrozen(LANGUAGE_METADATA.es), true);
});

// --- 2. Identificação determinística de idioma (T09–T23) ---
const langCases: ReadonlyArray<readonly [string, string, SupportedLanguage]> = [
  ['T09', '/en/', 'en'],
  ['T10', '/en', 'en'],
  ['T11', '/en/contact/', 'en'],
  ['T12', '/en/blog/exemplo/', 'en'],
  ['T13', '/en/pagina-inexistente/', 'en'],
  ['T14', '/es/', 'es'],
  ['T15', '/es', 'es'],
  ['T16', '/es/contacto/', 'es'],
  ['T17', '/es/blog/exemplo/', 'es'],
  ['T18', '/es/pagina-inexistente/', 'es'],
  ['T19', '/', 'pt'],
  ['T20', '/contato/', 'pt'],
  ['T21', '/direito-imobiliario/', 'pt'],
  ['T22', '/blog/exemplo/', 'pt'],
  ['T23', '/assessoria-leiloes-judiciais-imoveis-rio-de-janeiro/copacabana/apartamento/avenida-atlantica-2376/', 'pt'],
];

for (const [id, input, expected] of langCases) {
  test(`${id}: resolveLanguageFromPath('${input}') === '${expected}'`, () => {
    assert.equal(resolveLanguageFromPath(input), expected);
  });
}

// --- 3. Limites de prefixo / falsos positivos (T24–T31) ---
const boundaryCases: ReadonlyArray<readonly [string, string]> = [
  ['T24', '/english/'],
  ['T25', '/energia/'],
  ['T26', '/escritorio/'],
  ['T27', '/especialidades/'],
  ['T28', '/blog/en/'],
  ['T29', '/blog/es/'],
  ['T30', '/direito-imobiliario/en/'],
  ['T31', '/assessoria-leiloes-judiciais-imoveis-rio-de-janeiro/es/'],
];

for (const [id, input] of boundaryCases) {
  test(`${id}: limite de prefixo '${input}' deve retornar 'pt'`, () => {
    assert.equal(resolveLanguageFromPath(input), 'pt');
  });
}

// --- 4. Entradas especiais (T32–T47) ---
const specialCases: ReadonlyArray<readonly [string, string, SupportedLanguage]> = [
  ['T32', '', 'pt'],
  ['T33', 'en/contact/', 'en'],
  ['T34', 'es', 'es'],
  ['T35', '/en?utm_source=test', 'en'],
  ['T36', '/es#secao', 'es'],
  ['T37', '/en/contact/?a=1#topo', 'en'],
  ['T38', '/?lang=en', 'pt'],
  ['T39', '/en//contact/', 'en'],
  ['T40', '//en/contact/', 'pt'],
  ['T41', '/EN/', 'pt'],
  ['T42', '/ES/contacto/', 'pt'],
  ['T43', '/%65n/', 'pt'],
  ['T44', 'https://soaresmartinsadv.com/en/', 'pt'],
  ['T45', '/fr/contact/', 'pt'],
  ['T46', '/pt/contato/', 'pt'],
  ['T47', '///en/', 'pt'],
];

for (const [id, input, expected] of specialCases) {
  test(`${id}: entrada especial '${input}' === '${expected}'`, () => {
    assert.equal(resolveLanguageFromPath(input), expected);
  });
}

// --- 5. Independência de ambiente e determinismo (T48–T50) ---
test('T48: resolveLanguageFromPath não depende de window, document ou localStorage', () => {
  assert.equal('window' in globalThis, false);
  assert.equal('document' in globalThis, false);
  assert.equal('localStorage' in globalThis, false);
  assert.equal(resolveLanguageFromPath('/en/about/'), 'en');
  assert.equal(resolveLanguageFromPath('/es/sobre-nosotros/'), 'es');
  assert.equal(resolveLanguageFromPath('/historia/'), 'pt');
});

test('T49: chamadas repetidas retornam resultados idênticos (determinismo)', () => {
  const sample = '/en/blog/real-estate-law-due-diligence-property-purchase/';
  const first = resolveLanguageFromPath(sample);
  for (let i = 0; i < 10; i++) {
    assert.equal(resolveLanguageFromPath(sample), first);
  }
});

test('T50: ROUTE_MAP e entradas internas são congeladas (sem mutação global)', () => {
  assert.equal(Object.isFrozen(ROUTE_MAP), true);
  assert.equal(Object.isFrozen(ROUTE_MAP[0]), true);
  assert.equal(Object.isFrozen(ROUTE_MAP[0].variants), true);
  assert.equal(Object.isFrozen(ROUTE_MAP[0].variants.pt), true);
});

// --- 6. Quantitativos e integridade do mapa (T51–T56) ---
test('T51: validateRouteMap aprova ROUTE_MAP sem nenhuma inconsistência', () => {
  const res = validateRouteMap(ROUTE_MAP);
  assert.equal(res.valid, true);
  assert.deepEqual(res.issues, []);
});

test('T52: mapa contém exatamente 11 grupos (6 estruturais + 5 artigos)', () => {
  const res = validateRouteMap(ROUTE_MAP);
  assert.equal(res.stats.totalGroups, 11);
  assert.equal(res.stats.structuralGroups, 6);
  assert.equal(res.stats.articleGroups, 5);
});

test('T53: mapa contém 11 PT, 11 EN e 11 ES (22 URLs estrangeiras planejadas)', () => {
  const res = validateRouteMap(ROUTE_MAP);
  assert.equal(res.stats.ptPaths, 11);
  assert.equal(res.stats.enPaths, 11);
  assert.equal(res.stats.esPaths, 11);
  assert.equal(res.stats.foreignPlannedPaths, 22);
});

test('T54: zero URLs estrangeiras estão disponíveis para navegação pública', () => {
  const res = validateRouteMap(ROUTE_MAP);
  assert.equal(res.stats.foreignNavigablePaths, 0);
});

test('T55: getRouteById localiza todos os 6 grupos estruturais corretamente', () => {
  assert.equal(getRouteById('home')?.variants.pt?.path, '/');
  assert.equal(getRouteById('about')?.variants.pt?.path, '/historia/');
  assert.equal(getRouteById('contact')?.variants.pt?.path, '/contato/');
  assert.equal(getRouteById('service-real-estate-law')?.variants.pt?.path, '/direito-imobiliario/');
  assert.equal(
    getRouteById('service-judicial-auctions')?.variants.pt?.path,
    '/assessoria-leiloes-judiciais-imoveis-rio-de-janeiro/'
  );
  assert.equal(getRouteById('blog-hub')?.variants.pt?.path, '/blog/');
});

test('T56: getRouteById localiza os 5 grupos de artigos estratégicos e seus slugs PT reais', () => {
  assert.equal(
    getRouteById('article-due-diligence')?.variants.pt?.path,
    '/blog/direito-imobiliario-due-diligence-compra/'
  );
  assert.equal(
    getRouteById('article-foreigner-auction-brazil')?.variants.pt?.path,
    '/blog/estrangeiro-pode-comprar-imovel-em-leilao-no-brasil/'
  );
  assert.equal(
    getRouteById('article-safe-property-purchase-rj')?.variants.pt?.path,
    '/blog/guia-compra-venda-segura-imoveis-rj/'
  );
  assert.equal(
    getRouteById('article-apartment-auction-condo-debt')?.variants.pt?.path,
    '/blog/apartamento-leilao-debito-condominial/'
  );
  assert.equal(
    getRouteById('article-buy-property-to-rent-2026')?.variants.pt?.path,
    '/blog/comprar-imovel-para-alugar-vale-a-pena-em-2026/'
  );
});

// --- 7. Consultas, disponibilidade e separação planejamento vs navegação (T57–T66) ---
test('T57: getRouteByPath encontra URLs PT mapeadas (com/sem barra final e query)', () => {
  assert.equal(getRouteByPath('/contato/')?.group.id, 'contact');
  assert.equal(getRouteByPath('/contato')?.group.id, 'contact');
  assert.equal(getRouteByPath('/contato/?utm=1#form')?.language, 'pt');
});

test('T58: getRouteByPath rejeita URLs absolutas e protocol-relative', () => {
  assert.equal(getRouteByPath('https://soaresmartinsadv.com/contato/'), undefined);
  assert.equal(getRouteByPath('//soaresmartinsadv.com/contato/'), undefined);
  assert.equal(getRouteByPath('contato/'), undefined);
});

test('T59: getEquivalentRoute nunca retorna URL estrangeira ainda planejada', () => {
  for (const group of ROUTE_MAP) {
    assert.equal(getEquivalentRoute(group.id, 'en'), undefined);
    assert.equal(getEquivalentRoute(group.id, 'es'), undefined);
    assert.equal(getEquivalentRoute(group.id, 'pt'), group.variants.pt?.path);
  }
});

test('T60: getAvailableLanguages retorna apenas ["pt"] para todos os 11 grupos nesta etapa', () => {
  for (const group of ROUTE_MAP) {
    assert.deepEqual([...getAvailableLanguages(group.id)], ['pt']);
  }
});

test('T61: getDeclaredLanguages retorna ["pt","en","es"] para planejamento interno', () => {
  for (const group of ROUTE_MAP) {
    assert.deepEqual([...getDeclaredLanguages(group.id)], ['pt', 'en', 'es']);
  }
});

test('T62: getPlannedRoute expõe caminhos planejados preservando availability="planned"', () => {
  const enDD = getPlannedRoute('article-due-diligence', 'en');
  assert.equal(enDD?.path, '/en/blog/real-estate-law-due-diligence-property-purchase/');
  assert.equal(enDD?.availability, 'planned');
  assert.equal(enDD?.availableForNavigation, false);
  assert.equal(enDD?.existingSourceSlug, 'real-estate-law-due-diligence-property-purchase');
  assert.equal(enDD?.needsLegalReview, true);
});

test('T63: artigos 2 a 5 possuem slugs estrangeiros marcados como propostas (isProposedSlug)', () => {
  const proposedIds = [
    'article-foreigner-auction-brazil',
    'article-safe-property-purchase-rj',
    'article-apartment-auction-condo-debt',
    'article-buy-property-to-rent-2026',
  ];
  for (const id of proposedIds) {
    assert.equal(getPlannedRoute(id, 'en')?.isProposedSlug, true);
    assert.equal(getPlannedRoute(id, 'es')?.isProposedSlug, true);
  }
});

test('T64: serviços PT sem tradução planejada retornam ausência de equivalência (não homepage)', () => {
  const ptOnlyServices = [
    '/direito-condominial/',
    '/cobranca-condominial/',
    '/assessoria-juridica-para-sindicos/',
    '/assembleias-convencao-regimento/',
    '/compliance-condominial-penal/',
  ];
  for (const path of ptOnlyServices) {
    assert.equal(resolveLanguageFromPath(path), 'pt');
    assert.equal(getRouteByPath(path), undefined);
    assert.equal(getEquivalentRoute(path, 'en'), undefined);
    assert.equal(getEquivalentRoute(path, 'es'), undefined);
    assert.equal(getEquivalentRoute(path, 'pt'), undefined);
  }
});

test('T65: artigo PT não selecionado e imóvel retornam ausência de equivalência', () => {
  const unmapped = [
    '/blog/lgpd-condominios-portaria-cameras/',
    '/assessoria-leiloes-judiciais-imoveis-rio-de-janeiro/copacabana/apartamento/avenida-atlantica-2376/',
  ];
  for (const path of unmapped) {
    assert.equal(resolveLanguageFromPath(path), 'pt');
    assert.equal(getEquivalentRoute(path, 'en'), undefined);
    assert.equal(getEquivalentRoute(path, 'es'), undefined);
    assert.deepEqual([...getAvailableLanguages(path)], []);
  }
});

test('T66: URLs antigas problemáticas (inclusive typo animals) não constam como equivalências ativas', () => {
  const oldUrls = [
    '/blog/real-estate-law-due-diligence-property-purchase/',
    '/blog/derecho-inmobiliario-due-diligence-compra/',
    '/blog/stj-reglas-animals-condominios-que-ha-cambiado/',
    '/blog/stj-reglas-animales-condominios-que-ha-cambiado/',
    '/blog/rental-guarantee-best-option/',
  ];
  for (const path of oldUrls) {
    assert.equal(getRouteByPath(path), undefined);
    assert.equal(getEquivalentRoute(path, 'en'), undefined);
    assert.equal(getEquivalentRoute(path, 'es'), undefined);
  }
});

// --- 8. Validador de integridade detecta anomalias sintéticas (T67–T76) ---
test('T67: validateRouteMap detecta ID duplicado', () => {
  const bad: RouteGroup[] = [
    { id: 'dup', category: 'structural', variants: { pt: { path: '/a/', availability: 'existing_local', availableForNavigation: true, needsEditorialReview: false, needsLegalReview: false } } },
    { id: 'dup', category: 'structural', variants: { pt: { path: '/b/', availability: 'existing_local', availableForNavigation: true, needsEditorialReview: false, needsLegalReview: false } } },
  ];
  assert.ok(validateRouteMap(bad).issues.some((i) => i.code === 'DUPLICATE_GROUP_ID'));
});

test('T68: validateRouteMap detecta URL duplicada entre grupos', () => {
  const bad: RouteGroup[] = [
    { id: 'g1', category: 'structural', variants: { pt: { path: '/x/', availability: 'existing_local', availableForNavigation: true, needsEditorialReview: false, needsLegalReview: false } } },
    { id: 'g2', category: 'structural', variants: { pt: { path: '/x/', availability: 'existing_local', availableForNavigation: true, needsEditorialReview: false, needsLegalReview: false } } },
  ];
  assert.ok(validateRouteMap(bad).issues.some((i) => i.code === 'DUPLICATE_PATH'));
});

test('T69: validateRouteMap detecta PT com prefixo estrangeiro', () => {
  const bad: RouteGroup[] = [
    { id: 'g1', category: 'structural', variants: { pt: { path: '/en/teste/', availability: 'existing_local', availableForNavigation: true, needsEditorialReview: false, needsLegalReview: false } } },
  ];
  assert.ok(validateRouteMap(bad).issues.some((i) => i.code === 'WRONG_LANGUAGE_PREFIX'));
});

test('T70: validateRouteMap detecta EN sem prefixo /en/', () => {
  const bad: RouteGroup[] = [
    { id: 'g1', category: 'structural', variants: { en: { path: '/about/', availability: 'planned', availableForNavigation: false, needsEditorialReview: true, needsLegalReview: true } } },
  ];
  assert.ok(validateRouteMap(bad).issues.some((i) => i.code === 'WRONG_LANGUAGE_PREFIX'));
});

test('T71: validateRouteMap detecta ES sem prefixo /es/', () => {
  const bad: RouteGroup[] = [
    { id: 'g1', category: 'structural', variants: { es: { path: '/contacto/', availability: 'planned', availableForNavigation: false, needsEditorialReview: true, needsLegalReview: true } } },
  ];
  assert.ok(validateRouteMap(bad).issues.some((i) => i.code === 'WRONG_LANGUAGE_PREFIX'));
});

test('T72: validateRouteMap detecta query string ou fragmento', () => {
  const bad: RouteGroup[] = [
    { id: 'g1', category: 'structural', variants: { pt: { path: '/a/?x=1', availability: 'existing_local', availableForNavigation: true, needsEditorialReview: false, needsLegalReview: false } } },
    { id: 'g2', category: 'structural', variants: { pt: { path: '/b/#sec', availability: 'existing_local', availableForNavigation: true, needsEditorialReview: false, needsLegalReview: false } } },
  ];
  assert.equal(validateRouteMap(bad).issues.filter((i) => i.code === 'CONTAINS_QUERY_OR_HASH').length, 2);
});

// T73 atualizado no Prompt 7.4.2.1.2: URLs absolutas e protocol-relative agora
// recebem expressamente o código EXTERNAL_OR_PROTOCOL_RELATIVE (não INVALID_PATH).
test('T73: validateRouteMap detecta URL externa e protocol-relative com EXTERNAL_OR_PROTOCOL_RELATIVE', () => {
  const externalUrls = [
    'https://example.com/',
    'http://example.com/',
    'HTTP://example.com/',
    '//example.com/',
    'ftp://example.com/',
  ];
  for (const url of externalUrls) {
    const bad: RouteGroup[] = [
      { id: 'g1', category: 'structural', variants: { pt: { path: url, availability: 'existing_local', availableForNavigation: true, needsEditorialReview: false, needsLegalReview: false } } },
    ];
    const issues = validateRouteMap(bad).issues;
    assert.ok(
      issues.some((i) => i.code === 'EXTERNAL_OR_PROTOCOL_RELATIVE'),
      `Esperado EXTERNAL_OR_PROTOCOL_RELATIVE para '${url}'`
    );
    assert.equal(
      issues.some((i) => i.code === 'INVALID_PATH'),
      false,
      `Não deveria classificar '${url}' como INVALID_PATH`
    );
  }
});

test('T74: validateRouteMap detecta ausência de barra final', () => {
  const bad: RouteGroup[] = [
    { id: 'g1', category: 'structural', variants: { en: { path: '/en/about', availability: 'planned', availableForNavigation: false, needsEditorialReview: true, needsLegalReview: true } } },
  ];
  assert.ok(validateRouteMap(bad).issues.some((i) => i.code === 'MISSING_TRAILING_SLASH'));
});

test('T75: validateRouteMap detecta estado planned com availableForNavigation=true', () => {
  const bad: RouteGroup[] = [
    { id: 'g1', category: 'structural', variants: { en: { path: '/en/about/', availability: 'planned', availableForNavigation: true, needsEditorialReview: true, needsLegalReview: true } } },
  ];
  assert.ok(validateRouteMap(bad).issues.some((i) => i.code === 'INCOMPATIBLE_AVAILABILITY'));
});

test('T76: validateRouteMap detecta grupo vazio (sem variantes)', () => {
  const bad: RouteGroup[] = [{ id: 'empty', category: 'structural', variants: {} }];
  assert.ok(validateRouteMap(bad).issues.some((i) => i.code === 'EMPTY_VARIANTS'));
});

// --- 9. Robustecimento de segurança em resolveLanguageFromPath (T77–T82) ---
const prototypePaths: ReadonlyArray<readonly [string, string]> = [
  ['/constructor/', 'constructor'],
  ['/toString/', 'toString'],
  ['/__proto__/', '__proto__'],
  ['/hasOwnProperty/', 'hasOwnProperty'],
  ['/valueOf/', 'valueOf'],
  ['/isPrototypeOf/', 'isPrototypeOf'],
  ['/propertyIsEnumerable/', 'propertyIsEnumerable'],
  ['/toLocaleString/', 'toLocaleString'],
  ['/__defineGetter__/', '__defineGetter__'],
  ['/__defineSetter__/', '__defineSetter__'],
  ['/__lookupGetter__/', '__lookupGetter__'],
  ['/__lookupSetter__/', '__lookupSetter__'],
];

test('T77: propriedades herdadas de Object.prototype retornam estritamente "pt" (string)', () => {
  for (const [input, name] of prototypePaths) {
    const result = resolveLanguageFromPath(input);
    assert.equal(typeof result, 'string', `Esperado string para ${name}`);
    assert.equal(result, 'pt', `Esperado 'pt' para ${name}`);
    assert.equal(SUPPORTED_LANGUAGES.includes(result), true);
  }
});

test('T78: todos os resultados de resolveLanguageFromPath pertencem a SUPPORTED_LANGUAGES', () => {
  const samples = [
    '/',
    '/en/',
    '/es/',
    '/en/blog/post/',
    '/es/blog/post/',
    '/constructor/',
    '/__proto__/',
    ' /en/',
    '/en /',
    '/\\en/',
    '/en\\about/',
    'HTTP://example.com/en/',
    'HTTPS://example.com/es/',
    'FTP://example.com/en/',
    '/%2e%2e/en/',
    '/%2f/en/',
  ];
  for (const input of samples) {
    const result = resolveLanguageFromPath(input);
    assert.equal(typeof result, 'string');
    assert.equal(result === 'pt' || result === 'en' || result === 'es', true);
  }
});

test('T79: espaços, contrabarras e esquemas em maiúsculas retornam "pt" sem normalização silenciosa', () => {
  const cases = [
    ' /en/',
    '/en /',
    '/en\t/',
    '/\\en/',
    '\\en\\contact\\',
    'HTTP://soaresmartinsadv.com/en/',
    'HTTPS://soaresmartinsadv.com/es/',
    'FTP://soaresmartinsadv.com/en/',
    'MAILTO:contato@exemplo.com',
  ];
  for (const input of cases) {
    assert.equal(resolveLanguageFromPath(input), 'pt', `Falha para '${input}'`);
  }
});

test('T80: entradas inválidas em runtime (não-string) retornam estritamente "pt"', () => {
  const invalidValues: unknown[] = [null, undefined, 123, true, {}, []];
  for (const val of invalidValues) {
    assert.equal(resolveLanguageFromPath(val as string), 'pt');
  }
});

// --- 10. Segurança de normalizePathForLookup / getRouteByPath (T81–T82) ---
test('T81: getRouteByPath rejeita caminhos malformados sem convertê-los em equivalências válidas', () => {
  const malformed = [
    '',
    'contato/',
    '/contato//',
    '//contato/',
    '/./contato/',
    '/a/../contato/',
    '/contato/./',
    '/contato/../',
    '/contato\\',
    '\\contato\\',
    ' /contato/',
    '/contato/ ',
    '/contato\t/',
    '/contato\u0000/',
    '/contato%2f',
    '/contato%2F',
    '/contato%5c',
    '/contato%5C',
    '/%2e/contato/',
    '/%2E%2E/contato/',
    '/.%2e/contato/',
    '/%2e./contato/',
    '/contato%2',
    '/contato%ZZ/',
    'HTTP://soaresmartinsadv.com/contato/',
    'ftp://soaresmartinsadv.com/contato/',
  ];
  for (const path of malformed) {
    assert.equal(getRouteByPath(path), undefined, `Deveria rejeitar '${path}'`);
  }
});

test('T82: getRouteByPath mantém suporte defensivo a consultas legítimas (com/sem barra, query e hash)', () => {
  assert.equal(getRouteByPath('/')?.group.id, 'home');
  assert.equal(getRouteByPath('/blog')?.group.id, 'blog-hub');
  assert.equal(getRouteByPath('/blog/')?.group.id, 'blog-hub');
  assert.equal(getRouteByPath('/blog/?page=2#lista')?.group.id, 'blog-hub');
  assert.equal(getRouteByPath('/en/about/')?.group.id, 'about');
  assert.equal(getRouteByPath('/es/contacto')?.group.id, 'contact');
});

// --- 11. Controle reforçado de disponibilidade (T83–T85) ---
test('T83: getEquivalentRoute bloqueia EN e ES planejados consultados por ID, PT, EN ou ES', () => {
  for (const group of ROUTE_MAP) {
    const ptPath = group.variants.pt!.path;
    const enPath = group.variants.en!.path;
    const esPath = group.variants.es!.path;

    for (const ref of [group.id, ptPath, enPath, esPath]) {
      assert.equal(getEquivalentRoute(ref, 'en'), undefined, `EN deveria ser bloqueado para '${ref}'`);
      assert.equal(getEquivalentRoute(ref, 'es'), undefined, `ES deveria ser bloqueado para '${ref}'`);
      assert.equal(getEquivalentRoute(ref, 'pt'), ptPath, `PT deveria resolver para '${ptPath}' via '${ref}'`);
      assert.notEqual(getEquivalentRoute(ref, 'en'), '/');
      assert.notEqual(getEquivalentRoute(ref, 'es'), '/');
      assert.deepEqual([...getAvailableLanguages(ref)], ['pt']);
    }
  }
});

test('T84: validateRouteMap rejeita estados incompatíveis (unavailable, needs_review, existing_local)', () => {
  const unavailableNav: RouteGroup[] = [
    { id: 'u1', category: 'structural', variants: { en: { path: '/en/u/', availability: 'unavailable', availableForNavigation: true, needsEditorialReview: false, needsLegalReview: false } } },
  ];
  assert.ok(validateRouteMap(unavailableNav).issues.some((i) => i.code === 'INCOMPATIBLE_AVAILABILITY'));

  const needsReviewNav: RouteGroup[] = [
    { id: 'r1', category: 'structural', variants: { es: { path: '/es/r/', availability: 'needs_review', availableForNavigation: true, needsEditorialReview: false, needsLegalReview: false } } },
  ];
  assert.ok(validateRouteMap(needsReviewNav).issues.some((i) => i.code === 'INCOMPATIBLE_AVAILABILITY'));

  const existingNonNav: RouteGroup[] = [
    { id: 'e1', category: 'structural', variants: { pt: { path: '/e/', availability: 'existing_local', availableForNavigation: false, needsEditorialReview: false, needsLegalReview: false } } },
  ];
  assert.ok(validateRouteMap(existingNonNav).issues.some((i) => i.code === 'INCOMPATIBLE_AVAILABILITY'));
});

test('T85: validateRouteMap rejeita entradas navegáveis com revisão editorial ou jurídica pendente', () => {
  const pendingEditorial: RouteGroup[] = [
    { id: 'pe', category: 'structural', variants: { pt: { path: '/pe/', availability: 'existing_local', availableForNavigation: true, needsEditorialReview: true, needsLegalReview: false } } },
  ];
  assert.ok(validateRouteMap(pendingEditorial).issues.some((i) => i.code === 'PENDING_REVIEW_NAVIGABLE'));

  const pendingLegal: RouteGroup[] = [
    { id: 'pl', category: 'structural', variants: { pt: { path: '/pl/', availability: 'existing_local', availableForNavigation: true, needsEditorialReview: false, needsLegalReview: true } } },
  ];
  assert.ok(validateRouteMap(pendingLegal).issues.some((i) => i.code === 'PENDING_REVIEW_NAVIGABLE'));
});

// --- 12. Cobertura completa das novas regras de validateRouteMap (T86–T94) ---
function singlePtGroup(path: string): RouteGroup[] {
  return [
    {
      id: 'test-group',
      category: 'structural',
      variants: {
        pt: {
          path,
          availability: 'existing_local',
          availableForNavigation: true,
          needsEditorialReview: false,
          needsLegalReview: false,
        },
      },
    },
  ];
}

test('T86: validateRouteMap rejeita caminho vazio e caminho sem barra inicial como INVALID_PATH', () => {
  assert.ok(validateRouteMap(singlePtGroup('')).issues.some((i) => i.code === 'INVALID_PATH'));
  assert.ok(validateRouteMap(singlePtGroup('sobre/')).issues.some((i) => i.code === 'INVALID_PATH'));
});

test('T87: validateRouteMap rejeita barras duplicadas internas (DUPLICATE_SLASH)', () => {
  assert.ok(validateRouteMap(singlePtGroup('/blog//artigo/')).issues.some((i) => i.code === 'DUPLICATE_SLASH'));
  assert.ok(validateRouteMap(singlePtGroup('/contato//')).issues.some((i) => i.code === 'DUPLICATE_SLASH'));
});

test('T88: validateRouteMap rejeita segmentos "." e ".." (DOT_SEGMENT)', () => {
  assert.ok(validateRouteMap(singlePtGroup('/./contato/')).issues.some((i) => i.code === 'DOT_SEGMENT'));
  assert.ok(validateRouteMap(singlePtGroup('/blog/../contato/')).issues.some((i) => i.code === 'DOT_SEGMENT'));
});

test('T89: validateRouteMap rejeita contrabarras (CONTAINS_BACKSLASH)', () => {
  assert.ok(validateRouteMap(singlePtGroup('/blog\\artigo/')).issues.some((i) => i.code === 'CONTAINS_BACKSLASH'));
  assert.ok(validateRouteMap(singlePtGroup('\\contato\\')).issues.some((i) => i.code === 'CONTAINS_BACKSLASH'));
});

test('T90: validateRouteMap rejeita espaços e caracteres de controle (CONTAINS_WHITESPACE_OR_CONTROL)', () => {
  const cases = ['/sobre nos/', ' /contato/', '/contato/\t', '/contato/\u0000/', '/contato/\n/'];
  for (const p of cases) {
    assert.ok(
      validateRouteMap(singlePtGroup(p)).issues.some((i) => i.code === 'CONTAINS_WHITESPACE_OR_CONTROL'),
      `Esperado CONTAINS_WHITESPACE_OR_CONTROL para ${JSON.stringify(p)}`
    );
  }
});

test('T91: validateRouteMap rejeita separadores codificados %2F e %5C case-insensitive (ENCODED_SEPARATOR)', () => {
  const cases = ['/a%2fb/', '/a%2Fb/', '/a%5cb/', '/a%5Cb/'];
  for (const p of cases) {
    assert.ok(
      validateRouteMap(singlePtGroup(p)).issues.some((i) => i.code === 'ENCODED_SEPARATOR'),
      `Esperado ENCODED_SEPARATOR para '${p}'`
    );
  }
});

test('T92: validateRouteMap rejeita segmentos de navegação codificados com %2E (ENCODED_DOT_SEGMENT)', () => {
  const cases = ['/%2e/', '/%2E/', '/%2e%2e/', '/%2E%2E/', '/.%2e/', '/%2E./', '/blog/%2e%2e/contato/'];
  for (const p of cases) {
    assert.ok(
      validateRouteMap(singlePtGroup(p)).issues.some((i) => i.code === 'ENCODED_DOT_SEGMENT'),
      `Esperado ENCODED_DOT_SEGMENT para '${p}'`
    );
  }
});

test('T93: validateRouteMap rejeita percent-encoding malformado (MALFORMED_PERCENT_ENCODING)', () => {
  const cases = ['/a%2/', '/a%ZZ/', '/100%/'];
  for (const p of cases) {
    assert.ok(
      validateRouteMap(singlePtGroup(p)).issues.some((i) => i.code === 'MALFORMED_PERCENT_ENCODING'),
      `Esperado MALFORMED_PERCENT_ENCODING para '${p}'`
    );
  }
});

test('T94: validateRouteMap aceita caminhos legítimos PT/EN/ES sem falsos positivos', () => {
  const validGroups: RouteGroup[] = [
    {
      id: 'ok-group',
      category: 'blog_article',
      variants: {
        pt: { path: '/blog/guia-2026-rj/', availability: 'existing_local', availableForNavigation: true, needsEditorialReview: false, needsLegalReview: false },
        en: { path: '/en/blog/guide-2026-rj/', availability: 'planned', availableForNavigation: false, needsEditorialReview: true, needsLegalReview: true },
        es: { path: '/es/blog/guia-2026-rj/', availability: 'planned', availableForNavigation: false, needsEditorialReview: true, needsLegalReview: true },
      },
    },
    {
      id: 'ok-root',
      category: 'structural',
      variants: {
        pt: { path: '/', availability: 'existing_local', availableForNavigation: true, needsEditorialReview: false, needsLegalReview: false },
      },
    },
  ];
  const res = validateRouteMap(validGroups);
  assert.equal(res.valid, true);
  assert.deepEqual(res.issues, []);
});

// --- 13. Imutabilidade completa (T95) ---
test('T95: imutabilidade completa de ROUTE_MAP, 11 grupos, variants, 33 entradas, RouteMatch e arrays retornados', () => {
  assert.equal(Object.isFrozen(ROUTE_MAP), true);
  assert.equal(ROUTE_MAP.length, 11);

  let entryCount = 0;
  for (const group of ROUTE_MAP) {
    assert.equal(Object.isFrozen(group), true, `Grupo '${group.id}' não congelado`);
    assert.equal(Object.isFrozen(group.variants), true, `variants de '${group.id}' não congelado`);

    const avail = getAvailableLanguages(group.id);
    const decl = getDeclaredLanguages(group.id);
    assert.equal(Object.isFrozen(avail), true);
    assert.equal(Object.isFrozen(decl), true);

    for (const lang of SUPPORTED_LANGUAGES) {
      const entry = group.variants[lang];
      assert.ok(entry, `Variante '${lang}' ausente em '${group.id}'`);
      assert.equal(Object.isFrozen(entry), true, `Entrada '${group.id}.${lang}' não congelada`);
      const match = getRouteByPath(entry.path);
      assert.ok(match, `Match ausente para '${entry.path}'`);
      assert.equal(Object.isFrozen(match), true, `RouteMatch não congelado para '${entry.path}'`);
      entryCount += 1;
    }
  }
  assert.equal(entryCount, 33);
  assert.equal(Object.isFrozen(getAvailableLanguages('inexistente')), true);
  assert.equal(Object.isFrozen(getDeclaredLanguages('inexistente')), true);
});

// --- 14. Proteção contra Object.prototype, entradas inválidas em runtime e predicado de elegibilidade (T96–T98) ---
test('T96: getLanguageMetadata e isSupportedLanguage bloqueiam propriedades de Object.prototype e entradas inválidas', () => {
  const invalidValues: unknown[] = [
    'constructor',
    '__proto__',
    'toString',
    'hasOwnProperty',
    'valueOf',
    'fr',
    '',
    null,
    undefined,
    123,
    {},
    [],
  ];
  for (const val of invalidValues) {
    assert.equal(isSupportedLanguage(val as string), false, `isSupportedLanguage deveria rejeitar ${String(val)}`);
    const meta = getLanguageMetadata(val as SupportedLanguage);
    assert.equal(meta, LANGUAGE_METADATA.pt, `getLanguageMetadata deveria retornar LANGUAGE_METADATA.pt para ${String(val)}`);
    assert.equal(meta.code, 'pt');
    assert.equal(meta.htmlLang, 'pt-BR');
    assert.equal(typeof meta, 'object');
    assert.equal(Object.isFrozen(meta), true);
  }
});

test('T97: getEquivalentRoute e getPlannedRoute retornam undefined para targetLanguage inválido ou propriedade de Object.prototype', () => {
  const invalidTargets: unknown[] = [
    'constructor',
    '__proto__',
    'toString',
    'hasOwnProperty',
    'fr',
    '',
    null,
    undefined,
    42,
    {},
  ];
  for (const target of invalidTargets) {
    assert.equal(
      getEquivalentRoute('home', target as SupportedLanguage),
      undefined,
      `getEquivalentRoute deveria retornar undefined para target '${String(target)}'`
    );
    assert.equal(
      getEquivalentRoute('/contato/', target as SupportedLanguage),
      undefined,
      `getEquivalentRoute deveria retornar undefined para /contato/ -> '${String(target)}'`
    );
    assert.equal(
      getPlannedRoute('home', target as SupportedLanguage),
      undefined,
      `getPlannedRoute deveria retornar undefined para target '${String(target)}'`
    );
    assert.equal(
      getPlannedRoute('/contato/', target as SupportedLanguage),
      undefined,
      `getPlannedRoute deveria retornar undefined para /contato/ -> '${String(target)}'`
    );
  }
});

test('T98: isEntryEligibleForNavigation valida estritamente os 7 estados e undefined', () => {
  const cases: ReadonlyArray<readonly [string, LocalizedRouteEntry | undefined, SupportedLanguage, boolean]> = [
    ['undefined (pt)', undefined, 'pt', false],
    ['undefined (en)', undefined, 'en', false],
    [
      'planned (en)',
      { path: '/en/about/', availability: 'planned', availableForNavigation: false, needsEditorialReview: true, needsLegalReview: true },
      'en',
      false,
    ],
    [
      'unavailable (en)',
      { path: '/en/unavail/', availability: 'unavailable', availableForNavigation: false, needsEditorialReview: false, needsLegalReview: false },
      'en',
      false,
    ],
    [
      'needs_review (es)',
      { path: '/es/rev/', availability: 'needs_review', availableForNavigation: false, needsEditorialReview: false, needsLegalReview: false },
      'es',
      false,
    ],
    [
      'existing_local com availableForNavigation=false (pt)',
      { path: '/pt-off/', availability: 'existing_local', availableForNavigation: false, needsEditorialReview: false, needsLegalReview: false },
      'pt',
      false,
    ],
    [
      'existing_local com needsEditorialReview=true (pt)',
      { path: '/pt-ed/', availability: 'existing_local', availableForNavigation: true, needsEditorialReview: true, needsLegalReview: false },
      'pt',
      false,
    ],
    [
      'existing_local com needsLegalReview=true (pt)',
      { path: '/pt-lg/', availability: 'existing_local', availableForNavigation: true, needsEditorialReview: false, needsLegalReview: true },
      'pt',
      false,
    ],
    [
      'existing_local totalmente autorizado (pt)',
      { path: '/ok/', availability: 'existing_local', availableForNavigation: true, needsEditorialReview: false, needsLegalReview: false },
      'pt',
      true,
    ],
  ];

  for (const [label, entry, lang, expected] of cases) {
    assert.equal(isEntryEligibleForNavigation(entry, lang), expected, `Falha para estado: ${label}`);
  }
});

// --- 15. Separação entre idioma identificado, efetivo, renderização e navegação (T99–T108) ---
test('T99: matriz obrigatória de resolveLanguageFromPath vs resolveEffectiveLanguage (incluindo sem barra, query e hash)', () => {
  const matrix: ReadonlyArray<readonly [string, SupportedLanguage, SupportedLanguage]> = [
    ['/', 'pt', 'pt'],
    ['/contato/', 'pt', 'pt'],
    ['/contato', 'pt', 'pt'],
    ['/contato/?utm_source=test#form', 'pt', 'pt'],
    ['/direito-imobiliario/', 'pt', 'pt'],
    ['/direito-condominial/', 'pt', 'pt'],
    ['/blog/', 'pt', 'pt'],
    ['/en/', 'en', 'pt'],
    ['/en', 'en', 'pt'],
    ['/en/?utm=1#top', 'en', 'pt'],
    ['/es/', 'es', 'pt'],
    ['/es', 'es', 'pt'],
    ['/es/?utm=1#top', 'es', 'pt'],
    ['/en/about/', 'en', 'pt'],
    ['/en/about', 'en', 'pt'],
    ['/es/sobre-nosotros/', 'es', 'pt'],
    ['/en/contact/', 'en', 'pt'],
    ['/es/contacto/', 'es', 'pt'],
    ['/en/blog/', 'en', 'pt'],
    ['/es/blog/', 'es', 'pt'],
    ['/en/rota-inexistente/', 'en', 'pt'],
    ['/es/rota-inexistente/', 'es', 'pt'],
    ['/english/', 'pt', 'pt'],
    ['/enough/', 'pt', 'pt'],
    ['/escola/', 'pt', 'pt'],
    ['/EN/', 'pt', 'pt'],
    ['/ES/', 'pt', 'pt'],
  ];

  for (const [pathname, expectedIdentified, expectedEffective] of matrix) {
    assert.equal(resolveLanguageFromPath(pathname), expectedIdentified, `identifiedLanguage inválido para '${pathname}'`);
    assert.equal(resolveEffectiveLanguage(pathname), expectedEffective, `effectiveLanguage inválido para '${pathname}'`);
  }
});

test('T100: todas as 22 URLs internacionais planejadas identificam en/es mas resolvem efetivamente para pt (0 renderizáveis)', () => {
  const res = validateRouteMap(ROUTE_MAP);
  assert.equal(res.stats.foreignPlannedPaths, 22);
  assert.equal(res.stats.foreignRenderablePaths, 0);
  assert.equal(res.stats.foreignNavigablePaths, 0);
  assert.equal(res.stats.foreignEligibleRenderablePaths, 0);
  assert.equal(res.stats.foreignEligibleNavigablePaths, 0);

  let checked = 0;
  for (const group of ROUTE_MAP) {
    for (const lang of ['en', 'es'] as const) {
      const entry = group.variants[lang];
      assert.ok(entry, `Variante '${lang}' ausente em '${group.id}'`);
      for (const variant of [entry.path, entry.path.slice(0, -1), `${entry.path}?q=1#sec`]) {
        assert.equal(resolveLanguageFromPath(variant), lang, `Prefixo não identificado em '${variant}'`);
        assert.equal(resolveEffectiveLanguage(variant), 'pt', `Idioma efetivo deveria recair para pt em '${variant}'`);
      }
      assert.equal(isEntryEligibleForRendering(entry), false);
      assert.equal(isEntryEligibleForNavigation(entry, lang), false);
      checked += 1;
    }
  }
  assert.equal(checked, 22);
});

test('T101: todas as 23 URLs estrangeiras antigas ou problemáticas retornam identificado=pt e efetivo=pt', () => {
  const legacy23 = [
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
  assert.equal(legacy23.length, 23);
  for (const url of legacy23) {
    assert.equal(resolveLanguageFromPath(url), 'pt', `identifiedLanguage deveria ser pt para '${url}'`);
    assert.equal(resolveEffectiveLanguage(url), 'pt', `effectiveLanguage deveria ser pt para '${url}'`);
  }
});

test('T102: isEntryEligibleForRendering separa renderização direta de availableForNavigation', () => {
  const cases: ReadonlyArray<readonly [string, LocalizedRouteEntry | undefined, SupportedLanguage, boolean, boolean]> = [
    ['undefined', undefined, 'en', false, false],
    [
      'planned (en)',
      { path: '/en/a/', availability: 'planned', availableForNavigation: false, needsEditorialReview: true, needsLegalReview: true },
      'en',
      false,
      false,
    ],
    [
      'unavailable (en)',
      { path: '/en/b/', availability: 'unavailable', availableForNavigation: false, needsEditorialReview: false, needsLegalReview: false },
      'en',
      false,
      false,
    ],
    [
      'needs_review (es)',
      { path: '/es/c/', availability: 'needs_review', availableForNavigation: false, needsEditorialReview: false, needsLegalReview: false },
      'es',
      false,
      false,
    ],
    [
      'existing_local estrangeira com availableForNavigation=true mas availableForRendering omitido',
      { path: '/en/d/', availability: 'existing_local', availableForNavigation: true, needsEditorialReview: false, needsLegalReview: false },
      'en',
      false,
      false,
    ],
    [
      'existing_local com availableForNavigation=true mas availableForRendering=false',
      { path: '/en/e/', availability: 'existing_local', availableForNavigation: true, availableForRendering: false, needsEditorialReview: false, needsLegalReview: false },
      'en',
      false,
      false,
    ],
    [
      'existing_local com availableForRendering=true e availableForNavigation=false (acesso direto sem seletor)',
      { path: '/en/f/', availability: 'existing_local', availableForNavigation: false, availableForRendering: true, needsEditorialReview: false, needsLegalReview: false },
      'en',
      true,
      false,
    ],
    [
      'existing_local renderizável com revisão editorial pendente',
      { path: '/en/g/', availability: 'existing_local', availableForNavigation: false, availableForRendering: true, needsEditorialReview: true, needsLegalReview: false },
      'en',
      false,
      false,
    ],
    [
      'existing_local renderizável com revisão jurídica pendente',
      { path: '/en/h/', availability: 'existing_local', availableForNavigation: false, availableForRendering: true, needsEditorialReview: false, needsLegalReview: true },
      'en',
      false,
      false,
    ],
    [
      'existing_local totalmente aprovado para renderização e navegação',
      { path: '/en/i/', availability: 'existing_local', availableForNavigation: true, availableForRendering: true, needsEditorialReview: false, needsLegalReview: false },
      'en',
      true,
      true,
    ],
  ];

  for (const [label, entry, lang, expRender, expNav] of cases) {
    assert.equal(isEntryEligibleForRendering(entry), expRender, `render falhou para '${label}'`);
    assert.equal(isEntryEligibleForNavigation(entry, lang), expNav, `nav falhou para '${label}'`);
  }
});

test('T103: resolveEffectiveLanguageFromMatch ativa idioma estrangeiro somente em fixture explícita aprovada', () => {
  const makeMatch = (lang: SupportedLanguage, entry: LocalizedRouteEntry): RouteMatch => ({
    group: { id: 'fixture', category: 'structural', variants: { [lang]: entry } },
    language: lang,
    entry,
  });

  const approvedDirectOnly: LocalizedRouteEntry = {
    path: '/en/about/',
    availability: 'existing_local',
    availableForNavigation: false,
    availableForRendering: true,
    needsEditorialReview: false,
    needsLegalReview: false,
  };
  assert.equal(resolveEffectiveLanguageFromMatch('en', makeMatch('en', approvedDirectOnly)), 'en');
  // Incompatibilidade entre idioma identificado e match recai para 'pt'
  assert.equal(resolveEffectiveLanguageFromMatch('es', makeMatch('en', approvedDirectOnly)), 'pt');
  assert.equal(resolveEffectiveLanguageFromMatch('en', undefined), 'pt');

  const navOnlyWithoutRenderingFlag: LocalizedRouteEntry = {
    path: '/en/about/',
    availability: 'existing_local',
    availableForNavigation: true,
    needsEditorialReview: false,
    needsLegalReview: false,
  };
  assert.equal(resolveEffectiveLanguageFromMatch('en', makeMatch('en', navOnlyWithoutRenderingFlag)), 'pt');

  const pendingLegal: LocalizedRouteEntry = {
    ...approvedDirectOnly,
    needsLegalReview: true,
  };
  assert.equal(resolveEffectiveLanguageFromMatch('en', makeMatch('en', pendingLegal)), 'pt');
  // Entradas inválidas ou Object.prototype sempre recaem para 'pt'
  assert.equal(resolveEffectiveLanguageFromMatch('constructor' as SupportedLanguage, makeMatch('en', approvedDirectOnly)), 'pt');
  assert.equal(resolveEffectiveLanguageFromMatch(null as unknown as SupportedLanguage, makeMatch('en', approvedDirectOnly)), 'pt');
});

test('T104: validateRouteMap valida availableForRendering em estados incompatíveis e revisões pendentes', () => {
  const plannedRenderable: RouteGroup[] = [
    { id: 'pr', category: 'structural', variants: { en: { path: '/en/pr/', availability: 'planned', availableForNavigation: false, availableForRendering: true, needsEditorialReview: false, needsLegalReview: false } } },
  ];
  assert.ok(validateRouteMap(plannedRenderable).issues.some((i) => i.code === 'INCOMPATIBLE_AVAILABILITY'));

  const pendingEdRender: RouteGroup[] = [
    { id: 'per', category: 'structural', variants: { en: { path: '/en/per/', availability: 'existing_local', availableForNavigation: false, availableForRendering: true, needsEditorialReview: true, needsLegalReview: false } } },
  ];
  assert.ok(validateRouteMap(pendingEdRender).issues.some((i) => i.code === 'PENDING_REVIEW_RENDERABLE'));

  const directOnlyValid: RouteGroup[] = [
    { id: 'dov', category: 'structural', variants: { en: { path: '/en/dov/', availability: 'existing_local', availableForNavigation: false, availableForRendering: true, needsEditorialReview: false, needsLegalReview: false } } },
  ];
  const dovRes = validateRouteMap(directOnlyValid);
  assert.equal(dovRes.valid, true);
  assert.equal(dovRes.stats.foreignRenderablePaths, 1);
  assert.equal(dovRes.stats.foreignNavigablePaths, 0);
});

test('T105: resolveLanguageNavigationDecision permite /en/about/ -> /historia/ mesmo com efetivo=pt', () => {
  const dec = resolveLanguageNavigationDecision('/en/about/', 'pt');
  assert.equal(dec.shouldNavigate, true);
  assert.equal(dec.targetPath, '/historia/');
  assert.equal(dec.reason, 'navigate');
  assert.equal(Object.isFrozen(dec), true);

  for (const group of ROUTE_MAP) {
    const ptPath = group.variants.pt!.path;
    for (const lang of ['en', 'es'] as const) {
      const foreignPath = group.variants[lang]!.path;
      const toPt = resolveLanguageNavigationDecision(foreignPath, 'pt');
      assert.equal(toPt.shouldNavigate, true, `Deveria permitir navegação ${foreignPath} -> ${ptPath}`);
      assert.equal(toPt.targetPath, ptPath);
      assert.equal(toPt.reason, 'navigate');

      const toEn = resolveLanguageNavigationDecision(foreignPath, 'en');
      assert.equal(toEn.shouldNavigate, false);
      assert.equal(toEn.reason, 'no_equivalent_route');

      const toEs = resolveLanguageNavigationDecision(foreignPath, 'es');
      assert.equal(toEs.shouldNavigate, false);
      assert.equal(toEs.reason, 'no_equivalent_route');
    }
  }
});

test('T106: resolveLanguageNavigationDecision evita navegação redundante e fallback para homepage', () => {
  const same = resolveLanguageNavigationDecision('/contato/', 'pt');
  assert.equal(same.shouldNavigate, false);
  assert.equal(same.targetPath, '/contato/');
  assert.equal(same.reason, 'same_path');

  const sameNoSlash = resolveLanguageNavigationDecision('/contato', 'pt');
  assert.equal(sameNoSlash.shouldNavigate, false);
  assert.equal(sameNoSlash.reason, 'same_path');

  for (const unmapped of ['/direito-condominial/', '/en/rota-inexistente/', '/es/rota-inexistente/']) {
    for (const target of ['pt', 'en', 'es'] as const) {
      const dec = resolveLanguageNavigationDecision(unmapped, target);
      assert.equal(dec.shouldNavigate, false);
      assert.equal(dec.targetPath, undefined);
      assert.equal(dec.reason, 'no_equivalent_route');
    }
  }
});

test('T107: resolveLanguageNavigationDecision bloqueia argumentos inválidos e propriedades de Object.prototype', () => {
  const invalid: unknown[] = ['fr', '', null, undefined, 123, {}, 'constructor', '__proto__', 'toString', 'hasOwnProperty'];
  for (const arg of invalid) {
    const dec = resolveLanguageNavigationDecision('/contato/', arg as SupportedLanguage);
    assert.equal(dec.shouldNavigate, false);
    assert.equal(dec.targetPath, undefined);
    assert.equal(dec.reason, 'invalid_language');
  }
});

test('T108: resolveEffectiveLanguage e resolveLanguageNavigationDecision independem de ambiente DOM/localStorage', () => {
  assert.equal('window' in globalThis, false);
  assert.equal('document' in globalThis, false);
  assert.equal('localStorage' in globalThis, false);
  assert.equal(resolveEffectiveLanguage('/en/about/'), 'pt');
  assert.equal(resolveEffectiveLanguage('/es/contacto/'), 'pt');
  assert.equal(resolveEffectiveLanguage(null as unknown as string), 'pt');
  assert.equal(resolveEffectiveLanguage('constructor' as unknown as string), 'pt');
});

// --- 16. Consistência entre renderização e navegação internacional (T109–T115) ---
test('T109: matriz obrigatória de disponibilidade para PT, EN e ES (Prompt 7.4.2.2.3)', () => {
  const makeEntry = (
    path: string,
    availableForRendering: boolean | undefined,
    availableForNavigation: boolean
  ): LocalizedRouteEntry => ({
    path,
    availability: 'existing_local',
    availableForNavigation,
    ...(availableForRendering !== undefined ? { availableForRendering } : {}),
    needsEditorialReview: false,
    needsLegalReview: false,
  });

  // PT: undefined -> elegível; true -> elegível; false -> bloqueado
  assert.equal(isEntryEligibleForNavigation(makeEntry('/pt-a/', undefined, true), 'pt'), true);
  assert.equal(isEntryEligibleForNavigation(makeEntry('/pt-b/', true, true), 'pt'), true);
  assert.equal(isEntryEligibleForNavigation(makeEntry('/pt-c/', false, true), 'pt'), false);
  assert.equal(isEntryEligibleForNavigation(makeEntry('/pt-d/', undefined, false), 'pt'), false);
  assert.equal(isEntryEligibleForNavigation(makeEntry('/pt-e/', false, false), 'pt'), false);

  // EN e ES executados separadamente em todas as 6 combinações obrigatórias
  const foreignMatrix: ReadonlyArray<readonly [boolean | undefined, boolean, boolean, boolean]> = [
    [undefined, true, false, false],
    [false, true, false, false],
    [true, true, true, true],
    [true, false, true, false],
    [undefined, false, false, false],
    [false, false, false, false],
  ];

  for (const lang of ['en', 'es'] as const) {
    const prefix = lang === 'en' ? '/en/' : '/es/';
    for (const [rendering, navigation, expRender, expNav] of foreignMatrix) {
      const entry = makeEntry(`${prefix}fixture-${String(rendering)}-${String(navigation)}/`, rendering, navigation);
      assert.equal(
        isEntryEligibleForRendering(entry),
        expRender,
        `renderização falhou para lang=${lang}, rendering=${String(rendering)}, nav=${String(navigation)}`
      );
      assert.equal(
        isEntryEligibleForNavigation(entry, lang),
        expNav,
        `navegação falhou para lang=${lang}, rendering=${String(rendering)}, nav=${String(navigation)}`
      );
      if (expNav) {
        assert.equal(expRender, true, 'Invariante violado: navegável sem ser renderizável');
      }
    }
  }
});

test('T110: bloqueia EN e ES navegáveis sem availableForRendering=true e impede omissão de idioma', () => {
  const enNoRender: LocalizedRouteEntry = {
    path: '/en/future/',
    availability: 'existing_local',
    availableForNavigation: true,
    needsEditorialReview: false,
    needsLegalReview: false,
  };
  const esNoRender: LocalizedRouteEntry = {
    path: '/es/futura/',
    availability: 'existing_local',
    availableForNavigation: true,
    needsEditorialReview: false,
    needsLegalReview: false,
  };
  assert.equal(isEntryEligibleForRendering(enNoRender), false);
  assert.equal(isEntryEligibleForNavigation(enNoRender, 'en'), false);
  assert.equal(isEntryEligibleForRendering(esNoRender), false);
  assert.equal(isEntryEligibleForNavigation(esNoRender, 'es'), false);

  // Sem segundo argumento (ou idioma inválido / Object.prototype), deve rejeitar com false
  const invalidLangs: unknown[] = [undefined, null, '', 'fr', 'EN', 'ES', 'constructor', '__proto__', 'toString', 'hasOwnProperty'];
  for (const badLang of invalidLangs) {
    assert.equal(
      isEntryEligibleForNavigation(enNoRender, badLang as SupportedLanguage),
      false,
      `Deveria rejeitar idioma inválido '${String(badLang)}'`
    );
  }
  assert.equal(isEntryEligibleForNavigation(null as unknown as LocalizedRouteEntry, 'en'), false);
});

test('T111: rejeita estados incompatíveis e todas as combinações de revisões pendentes em EN e ES', () => {
  const nonExistingStates: ReadonlyArray<RouteAvailability> = ['planned', 'unavailable', 'needs_review'];
  for (const lang of ['en', 'es'] as const) {
    const p = lang === 'en' ? '/en/state/' : '/es/estado/';
    for (const availability of nonExistingStates) {
      const entry: LocalizedRouteEntry = {
        path: p,
        availability,
        availableForNavigation: true,
        availableForRendering: true,
        needsEditorialReview: false,
        needsLegalReview: false,
      };
      assert.equal(isEntryEligibleForRendering(entry), false);
      assert.equal(isEntryEligibleForNavigation(entry, lang), false);
    }

    const reviewCombos: ReadonlyArray<readonly [boolean, boolean]> = [
      [true, false],
      [false, true],
      [true, true],
    ];
    for (const [needsEd, needsLg] of reviewCombos) {
      const entry: LocalizedRouteEntry = {
        path: p,
        availability: 'existing_local',
        availableForNavigation: true,
        availableForRendering: true,
        needsEditorialReview: needsEd,
        needsLegalReview: needsLg,
      };
      assert.equal(isEntryEligibleForRendering(entry), false);
      assert.equal(isEntryEligibleForNavigation(entry, lang), false);
    }
  }
});

test('T112: preserva renderização direta sem seletor e incompatibilidade de idioma em resolveEffectiveLanguageFromMatch', () => {
  const makeMatch = (lang: SupportedLanguage, entry: LocalizedRouteEntry): RouteMatch => ({
    group: { id: 'direct-fixture', category: 'structural', variants: { [lang]: entry } },
    language: lang,
    entry,
  });

  for (const lang of ['en', 'es'] as const) {
    const directOnly: LocalizedRouteEntry = {
      path: lang === 'en' ? '/en/direct/' : '/es/directa/',
      availability: 'existing_local',
      availableForRendering: true,
      availableForNavigation: false,
      needsEditorialReview: false,
      needsLegalReview: false,
    };
    assert.equal(isEntryEligibleForRendering(directOnly), true);
    assert.equal(isEntryEligibleForNavigation(directOnly, lang), false);
    assert.equal(resolveEffectiveLanguageFromMatch(lang, makeMatch(lang, directOnly)), lang);

    // Idioma incompatível com o match sempre recai para 'pt'
    const otherLang: SupportedLanguage = lang === 'en' ? 'es' : 'en';
    assert.equal(resolveEffectiveLanguageFromMatch(otherLang, makeMatch(lang, directOnly)), 'pt');
    assert.equal(resolveEffectiveLanguageFromMatch(lang, makeMatch(otherLang, directOnly)), 'pt');
  }
});

test('T113: validateRouteMap rejeita entrada estrangeira navegável sem availableForRendering=true e diferencia flags de elegibilidade efetiva', () => {
  const enInconsistent: RouteGroup[] = [
    {
      id: 'en-nav-no-render',
      category: 'structural',
      variants: {
        en: {
          path: '/en/inconsistent/',
          availability: 'existing_local',
          availableForNavigation: true,
          needsEditorialReview: false,
          needsLegalReview: false,
        },
      },
    },
  ];
  const enRes = validateRouteMap(enInconsistent);
  assert.equal(enRes.valid, false);
  assert.ok(enRes.issues.some((i) => i.code === 'FOREIGN_NAVIGABLE_WITHOUT_RENDERING'));
  assert.equal(enRes.stats.foreignNavigablePaths, 1);
  assert.equal(enRes.stats.foreignRenderablePaths, 0);
  assert.equal(enRes.stats.foreignEligibleRenderablePaths, 0);
  assert.equal(enRes.stats.foreignEligibleNavigablePaths, 0);

  const esFalseRender: RouteGroup[] = [
    {
      id: 'es-nav-false-render',
      category: 'structural',
      variants: {
        es: {
          path: '/es/inconsistente/',
          availability: 'existing_local',
          availableForNavigation: true,
          availableForRendering: false,
          needsEditorialReview: false,
          needsLegalReview: false,
        },
      },
    },
  ];
  const esRes = validateRouteMap(esFalseRender);
  assert.equal(esRes.valid, false);
  assert.ok(esRes.issues.some((i) => i.code === 'FOREIGN_NAVIGABLE_WITHOUT_RENDERING'));
  assert.equal(esRes.stats.foreignEligibleNavigablePaths, 0);

  // Aceita: PT sem availableForRendering, EN/ES planejados, EN renderizável sem seletor, ES completo
  const validMixed: RouteGroup[] = [
    {
      id: 'pt-ok',
      category: 'structural',
      variants: {
        pt: { path: '/pt-ok/', availability: 'existing_local', availableForNavigation: true, needsEditorialReview: false, needsLegalReview: false },
        en: { path: '/en/pt-ok/', availability: 'planned', availableForNavigation: false, needsEditorialReview: true, needsLegalReview: true },
        es: { path: '/es/pt-ok/', availability: 'unavailable', availableForNavigation: false, needsEditorialReview: false, needsLegalReview: false },
      },
    },
    {
      id: 'en-direct-ok',
      category: 'structural',
      variants: {
        en: { path: '/en/direct-ok/', availability: 'existing_local', availableForRendering: true, availableForNavigation: false, needsEditorialReview: false, needsLegalReview: false },
      },
    },
    {
      id: 'es-full-ok',
      category: 'structural',
      variants: {
        es: { path: '/es/full-ok/', availability: 'existing_local', availableForRendering: true, availableForNavigation: true, needsEditorialReview: false, needsLegalReview: false },
      },
    },
  ];
  const mixedRes = validateRouteMap(validMixed);
  assert.equal(mixedRes.valid, true);
  assert.equal(mixedRes.stats.foreignRenderablePaths, 2);
  assert.equal(mixedRes.stats.foreignNavigablePaths, 1);
  assert.equal(mixedRes.stats.foreignEligibleRenderablePaths, 2);
  assert.equal(mixedRes.stats.foreignEligibleNavigablePaths, 1);
});

test('T114: consistência entre predicados e consumidores no ROUTE_MAP real (11 PT elegíveis, 0/22 estrangeiras)', () => {
  const realRes = validateRouteMap(ROUTE_MAP);
  assert.equal(realRes.valid, true);
  assert.equal(realRes.stats.totalGroups, 11);
  assert.equal(realRes.stats.ptPaths, 11);
  assert.equal(realRes.stats.enPaths, 11);
  assert.equal(realRes.stats.esPaths, 11);
  assert.equal(realRes.stats.foreignPlannedPaths, 22);
  assert.equal(realRes.stats.foreignRenderablePaths, 0);
  assert.equal(realRes.stats.foreignNavigablePaths, 0);
  assert.equal(realRes.stats.foreignEligibleRenderablePaths, 0);
  assert.equal(realRes.stats.foreignEligibleNavigablePaths, 0);

  for (const group of ROUTE_MAP) {
    const ptEntry = group.variants.pt!;
    assert.equal(ptEntry.availableForRendering, undefined);
    assert.equal(isEntryEligibleForNavigation(ptEntry, 'pt'), true);
    assert.deepEqual(getAvailableLanguages(group.id), ['pt']);
    assert.equal(getEquivalentRoute(group.id, 'pt'), ptEntry.path);
    assert.equal(getEquivalentRoute(group.id, 'en'), undefined);
    assert.equal(getEquivalentRoute(group.id, 'es'), undefined);
  }
});

test('T115: preserva navegação explícita das 22 URLs planejadas para PT sem fallback ou redirecionamento redundante', () => {
  let count = 0;
  for (const group of ROUTE_MAP) {
    const ptPath = group.variants.pt!.path;
    for (const lang of ['en', 'es'] as const) {
      const foreignEntry = group.variants[lang]!;
      assert.equal(isEntryEligibleForRendering(foreignEntry), false);
      assert.equal(isEntryEligibleForNavigation(foreignEntry, lang), false);
      assert.equal(resolveEffectiveLanguage(foreignEntry.path), 'pt');
      const decPt = resolveLanguageNavigationDecision(foreignEntry.path, 'pt');
      assert.equal(decPt.shouldNavigate, true);
      assert.equal(decPt.targetPath, ptPath);
      assert.equal(decPt.reason, 'navigate');
      assert.equal(getEquivalentRoute(foreignEntry.path, 'pt'), ptPath);
      count += 1;
    }
  }
  assert.equal(count, 22);
});

// --- 17. Associação entrada/idioma, pathnames inválidos e elegibilidade SSG (T116–T119) ---
test('T116: isEntryEligibleForNavigation rejeita todas as associações incompatíveis entre entrada e idioma', () => {
  const ptOk: LocalizedRouteEntry = { path: '/historia/', availability: 'existing_local', availableForNavigation: true, needsEditorialReview: false, needsLegalReview: false };
  const enOk: LocalizedRouteEntry = { path: '/en/about/', availability: 'existing_local', availableForNavigation: true, availableForRendering: true, needsEditorialReview: false, needsLegalReview: false };
  const esOk: LocalizedRouteEntry = { path: '/es/sobre-nosotros/', availability: 'existing_local', availableForNavigation: true, availableForRendering: true, needsEditorialReview: false, needsLegalReview: false };
  const enNoRender: LocalizedRouteEntry = { path: '/en/about/', availability: 'existing_local', availableForNavigation: true, needsEditorialReview: false, needsLegalReview: false };

  // Associações legítimas preservadas
  assert.equal(isEntryEligibleForNavigation(ptOk, 'pt'), true);
  assert.equal(isEntryEligibleForNavigation(enOk, 'en'), true);
  assert.equal(isEntryEligibleForNavigation(esOk, 'es'), true);

  // Associações incompatíveis obrigatoriamente rejeitadas
  assert.equal(isEntryEligibleForNavigation(enOk, 'pt'), false);
  assert.equal(isEntryEligibleForNavigation(enNoRender, 'pt'), false);
  assert.equal(isEntryEligibleForNavigation(esOk, 'pt'), false);
  assert.equal(isEntryEligibleForNavigation(ptOk, 'en'), false);
  assert.equal(isEntryEligibleForNavigation(ptOk, 'es'), false);
  assert.equal(isEntryEligibleForNavigation(enOk, 'es'), false);
  assert.equal(isEntryEligibleForNavigation(esOk, 'en'), false);
});

test('T117: isEntryEligibleForNavigation e isEntryEligibleForSSG rejeitam pathnames inválidos sem tratá-los como pt', () => {
  const invalidPaths: string[] = [
    '',
    'historia/',
    '/historia',
    'https://evil.com/en/about/',
    '//evil.com/en/about/',
    '/contato/?utm=1',
    '/contato/#form',
    '/en//about/',
    '/en/../contato/',
    '/./historia/',
    '/en\\about/',
    '/en/%2Fabout/',
    '/en/%5Cabout/',
    '/en/%2e%2e/contato/',
    '/en/about with space/',
  ];

  for (const badPath of invalidPaths) {
    const ptEntry: LocalizedRouteEntry = {
      path: badPath,
      availability: 'existing_local',
      availableForNavigation: true,
      availableForRendering: true,
      needsEditorialReview: false,
      needsLegalReview: false,
    };
    for (const lang of ['pt', 'en', 'es'] as const) {
      assert.equal(
        isEntryEligibleForNavigation(ptEntry, lang),
        false,
        `isEntryEligibleForNavigation deveria rejeitar '${badPath}' (${lang})`
      );
      assert.equal(
        isEntryEligibleForSSG(ptEntry, lang),
        false,
        `isEntryEligibleForSSG deveria rejeitar '${badPath}' (${lang})`
      );
    }
  }
});

test('T118: matriz completa de elegibilidade linguística para futura SSG (Prompt 7.4.2.3, Seção 14)', () => {
  for (const lang of ['en', 'es'] as const) {
    const prefix = lang === 'en' ? '/en/' : '/es/';
    const otherLang: SupportedLanguage = lang === 'en' ? 'es' : 'en';
    const cases: ReadonlyArray<readonly [string, LocalizedRouteEntry, SupportedLanguage, boolean]> = [
      ['planned', { path: `${prefix}a/`, availability: 'planned', availableForNavigation: false, needsEditorialReview: true, needsLegalReview: true }, lang, false],
      ['unavailable', { path: `${prefix}b/`, availability: 'unavailable', availableForNavigation: false, needsEditorialReview: false, needsLegalReview: false }, lang, false],
      ['needs_review', { path: `${prefix}c/`, availability: 'needs_review', availableForNavigation: false, needsEditorialReview: false, needsLegalReview: false }, lang, false],
      ['existing_local sem availableForRendering', { path: `${prefix}d/`, availability: 'existing_local', availableForNavigation: false, needsEditorialReview: false, needsLegalReview: false }, lang, false],
      ['existing_local com availableForRendering=false', { path: `${prefix}e/`, availability: 'existing_local', availableForNavigation: false, availableForRendering: false, needsEditorialReview: false, needsLegalReview: false }, lang, false],
      ['existing_local com revisão editorial pendente', { path: `${prefix}f/`, availability: 'existing_local', availableForNavigation: false, availableForRendering: true, needsEditorialReview: true, needsLegalReview: false }, lang, false],
      ['existing_local com revisão jurídica pendente', { path: `${prefix}g/`, availability: 'existing_local', availableForNavigation: false, availableForRendering: true, needsEditorialReview: false, needsLegalReview: true }, lang, false],
      ['existing_local renderizável e não navegável', { path: `${prefix}h/`, availability: 'existing_local', availableForNavigation: false, availableForRendering: true, needsEditorialReview: false, needsLegalReview: false }, lang, true],
      ['existing_local renderizável e navegável', { path: `${prefix}i/`, availability: 'existing_local', availableForNavigation: true, availableForRendering: true, needsEditorialReview: false, needsLegalReview: false }, lang, true],
      ['idioma incompatível com pathname', { path: `${prefix}j/`, availability: 'existing_local', availableForNavigation: true, availableForRendering: true, needsEditorialReview: false, needsLegalReview: false }, otherLang, false],
      ['pathname inválido', { path: `${prefix}../bad/`, availability: 'existing_local', availableForNavigation: true, availableForRendering: true, needsEditorialReview: false, needsLegalReview: false }, lang, false],
    ];

    for (const [label, entry, targetLang, expected] of cases) {
      assert.equal(
        isEntryEligibleForSSG(entry, targetLang),
        expected,
        `SSG (${lang}) falhou para '${label}'`
      );
    }
  }
});

test('T119: getEligibleForeignSSGPaths retorna [] no ROUTE_MAP real e deduplica fixtures válidas', () => {
  const realPaths = getEligibleForeignSSGPaths(ROUTE_MAP);
  assert.deepEqual(realPaths, []);
  assert.equal(Object.isFrozen(realPaths), true);

  const fixtureGroups: RouteGroup[] = [
    {
      id: 'g1',
      category: 'structural',
      variants: {
        pt: { path: '/g1/', availability: 'existing_local', availableForNavigation: true, availableForRendering: true, needsEditorialReview: false, needsLegalReview: false },
        en: { path: '/en/g1/', availability: 'existing_local', availableForNavigation: false, availableForRendering: true, needsEditorialReview: false, needsLegalReview: false },
        es: { path: '/es/g1/', availability: 'planned', availableForNavigation: false, needsEditorialReview: true, needsLegalReview: true },
      },
    },
    {
      id: 'g2',
      category: 'structural',
      variants: {
        // Duplicado intencional + mismatch + aprovado navegável
        en: { path: '/en/g1/', availability: 'existing_local', availableForNavigation: true, availableForRendering: true, needsEditorialReview: false, needsLegalReview: false },
        es: { path: '/es/g2/', availability: 'existing_local', availableForNavigation: true, availableForRendering: true, needsEditorialReview: false, needsLegalReview: false },
      },
    },
    {
      id: 'g3-bad',
      category: 'structural',
      variants: {
        en: { path: '/es/wrong-prefix/', availability: 'existing_local', availableForNavigation: true, availableForRendering: true, needsEditorialReview: false, needsLegalReview: false },
      },
    },
  ];
  const eligible = getEligibleForeignSSGPaths(fixtureGroups);
  assert.deepEqual(eligible, ['/en/g1/', '/es/g2/']);
  assert.equal(Object.isFrozen(eligible), true);
});





