/**
 * Mapa centralizado de equivalência de rotas estratégicas (PT / EN / ES).
 *
 * Módulo puro e isolado: não altera App.tsx, LanguageContext.tsx, SEO.tsx,
 * prerender.js, server.ts ou qualquer fluxo ativo de renderização.
 *
 * Todas as 22 URLs estrangeiras estão registradas exclusivamente como planejadas
 * ('planned') e indisponíveis para navegação pública (availableForNavigation: false).
 * A classificação 'existing_local' nas URLs PT comprova existência local no projeto,
 * não publicação ativa na Hostinger.
 */

import {
  DEFAULT_LANGUAGE,
  SUPPORTED_LANGUAGES,
  getLanguageMetadata,
  isSupportedLanguage,
  resolveLanguageFromPath,
  type LanguageMetadata,
  type SupportedLanguage,
} from './language.ts';

export type RouteCategory = 'structural' | 'service' | 'blog_hub' | 'blog_article';

export type RouteAvailability =
  | 'existing_local'
  | 'planned'
  | 'needs_review'
  | 'unavailable';

export interface LocalizedRouteEntry {
  readonly path: string;
  readonly availability: RouteAvailability;
  /** Somente verdadeiro para rotas localmente existentes e aptas à navegação futura. */
  readonly availableForNavigation: boolean;
  /**
   * Autorização explícita para renderização direta no idioma da rota.
   * Independente de availableForNavigation: uma página pode ser renderizável
   * sem ser oferecida no seletor, e jamais é inferida apenas do slug ou da
   * flag de navegação. Quando ausente ou false em rotas estrangeiras, o idioma
   * efetivo recai deterministicamente para DEFAULT_LANGUAGE ('pt').
   */
  readonly availableForRendering?: boolean;
  readonly needsEditorialReview: boolean;
  readonly needsLegalReview: boolean;
  /** Slug literal preexistente no catálogo (quando aplicável, sem migração realizada). */
  readonly existingSourceSlug?: string;
  /** Indica quando o caminho estrangeiro é uma proposta preliminar pendente de aprovação. */
  readonly isProposedSlug?: boolean;
  readonly notes?: string;
}

export interface RouteGroup {
  readonly id: string;
  readonly category: RouteCategory;
  readonly variants: Readonly<Partial<Record<SupportedLanguage, LocalizedRouteEntry>>>;
}

export interface RouteMatch {
  readonly group: RouteGroup;
  readonly language: SupportedLanguage;
  readonly entry: LocalizedRouteEntry;
}

export interface RouteMapValidationIssue {
  readonly code:
    | 'DUPLICATE_GROUP_ID'
    | 'DUPLICATE_PATH'
    | 'INVALID_PATH'
    | 'WRONG_LANGUAGE_PREFIX'
    | 'MISSING_TRAILING_SLASH'
    | 'CONTAINS_QUERY_OR_HASH'
    | 'EXTERNAL_OR_PROTOCOL_RELATIVE'
    | 'DUPLICATE_SLASH'
    | 'DOT_SEGMENT'
    | 'CONTAINS_BACKSLASH'
    | 'CONTAINS_WHITESPACE_OR_CONTROL'
    | 'ENCODED_SEPARATOR'
    | 'ENCODED_DOT_SEGMENT'
    | 'MALFORMED_PERCENT_ENCODING'
    | 'INCOMPATIBLE_AVAILABILITY'
    | 'PENDING_REVIEW_NAVIGABLE'
    | 'PENDING_REVIEW_RENDERABLE'
    | 'FOREIGN_NAVIGABLE_WITHOUT_RENDERING'
    | 'EMPTY_VARIANTS';
  readonly groupId: string;
  readonly language?: SupportedLanguage;
  readonly path?: string;
  readonly message: string;
}

export interface RouteMapValidationResult {
  readonly valid: boolean;
  readonly issues: readonly RouteMapValidationIssue[];
  readonly stats: {
    readonly totalGroups: number;
    readonly structuralGroups: number;
    readonly articleGroups: number;
    readonly ptPaths: number;
    readonly enPaths: number;
    readonly esPaths: number;
    readonly foreignPlannedPaths: number;
    /** Entradas estrangeiras com a flag declarada availableForRendering === true. */
    readonly foreignRenderablePaths: number;
    /** Entradas estrangeiras com a flag declarada availableForNavigation === true. */
    readonly foreignNavigablePaths: number;
    /** Entradas estrangeiras efetivamente elegíveis via isEntryEligibleForRendering. */
    readonly foreignEligibleRenderablePaths: number;
    /** Entradas estrangeiras efetivamente elegíveis via isEntryEligibleForNavigation. */
    readonly foreignEligibleNavigablePaths: number;
  };
}

export type LanguageNavigationReason =
  | 'invalid_language'
  | 'no_equivalent_route'
  | 'same_path'
  | 'navigate';

export interface LanguageNavigationDecision {
  readonly shouldNavigate: boolean;
  readonly targetPath: string | undefined;
  readonly reason: LanguageNavigationReason;
}

function freezeEntry(entry: LocalizedRouteEntry): LocalizedRouteEntry {
  return Object.freeze({ ...entry });
}

function freezeGroup(group: RouteGroup): RouteGroup {
  const frozenVariants: Partial<Record<SupportedLanguage, LocalizedRouteEntry>> = {};
  for (const lang of SUPPORTED_LANGUAGES) {
    const item = group.variants[lang];
    if (item) {
      frozenVariants[lang] = freezeEntry(item);
    }
  }
  return Object.freeze({
    id: group.id,
    category: group.category,
    variants: Object.freeze(frozenVariants),
  });
}

/**
 * Mapa estratégico inicial:
 * - 6 grupos estruturais (6 PT existentes localmente + 6 EN planejadas + 6 ES planejadas)
 * - 5 grupos de artigos estratégicos (5 PT existentes localmente + 5 EN planejadas + 5 ES planejadas)
 * Total: 11 grupos, 11 URLs PT, 22 URLs estrangeiras planejadas, 0 estrangeiras ativas.
 */
export const ROUTE_MAP: readonly RouteGroup[] = Object.freeze([
  // --- 6 Grupos Estruturais ---
  freezeGroup({
    id: 'home',
    category: 'structural',
    variants: {
      pt: {
        path: '/',
        availability: 'existing_local',
        availableForNavigation: true,
        needsEditorialReview: false,
        needsLegalReview: false,
      },
      en: {
        path: '/en/',
        availability: 'planned',
        availableForNavigation: false,
        needsEditorialReview: true,
        needsLegalReview: true,
        notes: 'Homepage seletiva destacando Direito Imobiliário e Leilões Judiciais.',
      },
      es: {
        path: '/es/',
        availability: 'planned',
        availableForNavigation: false,
        needsEditorialReview: true,
        needsLegalReview: true,
        notes: 'Homepage seletiva destacando Derecho Inmobiliario y Subastas Judiciales.',
      },
    },
  }),
  freezeGroup({
    id: 'about',
    category: 'structural',
    variants: {
      pt: {
        path: '/historia/',
        availability: 'existing_local',
        availableForNavigation: true,
        needsEditorialReview: false,
        needsLegalReview: false,
      },
      en: {
        path: '/en/about/',
        availability: 'planned',
        availableForNavigation: false,
        needsEditorialReview: true,
        needsLegalReview: true,
        notes: 'Explicitar atuação sob Direito brasileiro no Rio de Janeiro (OAB/RJ).',
      },
      es: {
        path: '/es/sobre-nosotros/',
        availability: 'planned',
        availableForNavigation: false,
        needsEditorialReview: true,
        needsLegalReview: true,
        notes: 'Explicitar actuación bajo Derecho brasileño en Río de Janeiro (OAB/RJ).',
      },
    },
  }),
  freezeGroup({
    id: 'contact',
    category: 'structural',
    variants: {
      pt: {
        path: '/contato/',
        availability: 'existing_local',
        availableForNavigation: true,
        needsEditorialReview: false,
        needsLegalReview: false,
      },
      en: {
        path: '/en/contact/',
        availability: 'planned',
        availableForNavigation: false,
        needsEditorialReview: true,
        needsLegalReview: true,
        notes: 'Confirmar canais reais de atendimento em inglês antes da ativação.',
      },
      es: {
        path: '/es/contacto/',
        availability: 'planned',
        availableForNavigation: false,
        needsEditorialReview: true,
        needsLegalReview: true,
        notes: 'Confirmar canais reais de atendimento em espanhol antes da ativação.',
      },
    },
  }),
  freezeGroup({
    id: 'service-real-estate-law',
    category: 'service',
    variants: {
      pt: {
        path: '/direito-imobiliario/',
        availability: 'existing_local',
        availableForNavigation: true,
        needsEditorialReview: false,
        needsLegalReview: false,
      },
      en: {
        path: '/en/real-estate-law/',
        availability: 'planned',
        availableForNavigation: false,
        needsEditorialReview: true,
        needsLegalReview: true,
        notes: 'Conteúdo principal em EN ainda inexistente em translations/index.ts.',
      },
      es: {
        path: '/es/derecho-inmobiliario/',
        availability: 'planned',
        availableForNavigation: false,
        needsEditorialReview: true,
        needsLegalReview: true,
        notes: 'Conteúdo atual em ES é parcial e exige ampliação e revisão jurídica.',
      },
    },
  }),
  freezeGroup({
    id: 'service-judicial-auctions',
    category: 'service',
    variants: {
      pt: {
        path: '/assessoria-leiloes-judiciais-imoveis-rio-de-janeiro/',
        availability: 'existing_local',
        availableForNavigation: true,
        needsEditorialReview: false,
        needsLegalReview: false,
      },
      en: {
        path: '/en/judicial-auction-legal-assistance/',
        availability: 'planned',
        availableForNavigation: false,
        needsEditorialReview: true,
        needsLegalReview: true,
        notes: 'Conteúdo base existe em service_content.en; pageTranslations ainda é PT-only.',
      },
      es: {
        path: '/es/asesoria-subastas-judiciales/',
        availability: 'planned',
        availableForNavigation: false,
        needsEditorialReview: true,
        needsLegalReview: true,
        notes: 'Conteúdo base existe em service_content.es; pageTranslations ainda é PT-only.',
      },
    },
  }),
  freezeGroup({
    id: 'blog-hub',
    category: 'blog_hub',
    variants: {
      pt: {
        path: '/blog/',
        availability: 'existing_local',
        availableForNavigation: true,
        needsEditorialReview: false,
        needsLegalReview: false,
      },
      en: {
        path: '/en/blog/',
        availability: 'planned',
        availableForNavigation: false,
        needsEditorialReview: true,
        needsLegalReview: false,
        notes: 'Deverá listar apenas artigos EN efetivamente traduzidos e revisados.',
      },
      es: {
        path: '/es/blog/',
        availability: 'planned',
        availableForNavigation: false,
        needsEditorialReview: true,
        needsLegalReview: false,
        notes: 'Deverá listar apenas artigos ES efetivamente traduzidos e revisados.',
      },
    },
  }),

  // --- 5 Grupos de Artigos Estratégicos ---
  freezeGroup({
    id: 'article-due-diligence',
    category: 'blog_article',
    variants: {
      pt: {
        path: '/blog/direito-imobiliario-due-diligence-compra/',
        availability: 'existing_local',
        availableForNavigation: true,
        needsEditorialReview: false,
        needsLegalReview: false,
        existingSourceSlug: 'direito-imobiliario-due-diligence-compra',
      },
      en: {
        path: '/en/blog/real-estate-law-due-diligence-property-purchase/',
        availability: 'planned',
        availableForNavigation: false,
        needsEditorialReview: true,
        needsLegalReview: true,
        existingSourceSlug: 'real-estate-law-due-diligence-property-purchase',
        notes: 'Tradução condensada existente (ID 6); requer ampliação, H2s e revisão de IPTU/RJ.',
      },
      es: {
        path: '/es/blog/derecho-inmobiliario-due-diligence-compra/',
        availability: 'planned',
        availableForNavigation: false,
        needsEditorialReview: true,
        needsLegalReview: true,
        existingSourceSlug: 'derecho-inmobiliario-due-diligence-compra',
        notes: 'Tradução condensada existente (ID 6); categoria atual está em PT e faltam H2s/IPTU.',
      },
    },
  }),
  freezeGroup({
    id: 'article-foreigner-auction-brazil',
    category: 'blog_article',
    variants: {
      pt: {
        path: '/blog/estrangeiro-pode-comprar-imovel-em-leilao-no-brasil/',
        availability: 'existing_local',
        availableForNavigation: true,
        needsEditorialReview: false,
        needsLegalReview: false,
        existingSourceSlug: 'estrangeiro-pode-comprar-imovel-em-leilao-no-brasil',
      },
      en: {
        path: '/en/blog/can-foreigners-buy-auction-property-in-brazil/',
        availability: 'planned',
        availableForNavigation: false,
        needsEditorialReview: true,
        needsLegalReview: true,
        isProposedSlug: true,
        notes: 'Slug EN proposto; tradução jurídica ainda não criada.',
      },
      es: {
        path: '/es/blog/extranjeros-pueden-comprar-inmueble-subasta-brasil/',
        availability: 'planned',
        availableForNavigation: false,
        needsEditorialReview: true,
        needsLegalReview: true,
        isProposedSlug: true,
        notes: 'Slug ES proposto; tradução jurídica ainda não criada.',
      },
    },
  }),
  freezeGroup({
    id: 'article-safe-property-purchase-rj',
    category: 'blog_article',
    variants: {
      pt: {
        path: '/blog/guia-compra-venda-segura-imoveis-rj/',
        availability: 'existing_local',
        availableForNavigation: true,
        needsEditorialReview: false,
        needsLegalReview: false,
        existingSourceSlug: 'guia-compra-venda-segura-imoveis-rj',
      },
      en: {
        path: '/en/blog/safe-property-purchase-guide-rio-de-janeiro/',
        availability: 'planned',
        availableForNavigation: false,
        needsEditorialReview: true,
        needsLegalReview: true,
        isProposedSlug: true,
        notes: 'Slug EN proposto; tradução jurídica ainda não criada.',
      },
      es: {
        path: '/es/blog/guia-compra-venta-segura-inmuebles-rio-de-janeiro/',
        availability: 'planned',
        availableForNavigation: false,
        needsEditorialReview: true,
        needsLegalReview: true,
        isProposedSlug: true,
        notes: 'Slug ES proposto; tradução jurídica ainda não criada.',
      },
    },
  }),
  freezeGroup({
    id: 'article-apartment-auction-condo-debt',
    category: 'blog_article',
    variants: {
      pt: {
        path: '/blog/apartamento-leilao-debito-condominial/',
        availability: 'existing_local',
        availableForNavigation: true,
        needsEditorialReview: false,
        needsLegalReview: false,
        existingSourceSlug: 'apartamento-leilao-debito-condominial',
      },
      en: {
        path: '/en/blog/apartment-auction-condominium-debt-brazil/',
        availability: 'planned',
        availableForNavigation: false,
        needsEditorialReview: true,
        needsLegalReview: true,
        isProposedSlug: true,
        notes: 'Slug EN proposto; tradução jurídica ainda não criada.',
      },
      es: {
        path: '/es/blog/apartamento-subasta-deuda-condominial-brasil/',
        availability: 'planned',
        availableForNavigation: false,
        needsEditorialReview: true,
        needsLegalReview: true,
        isProposedSlug: true,
        notes: 'Slug ES proposto; tradução jurídica ainda não criada.',
      },
    },
  }),
  freezeGroup({
    id: 'article-buy-property-to-rent-2026',
    category: 'blog_article',
    variants: {
      pt: {
        path: '/blog/comprar-imovel-para-alugar-vale-a-pena-em-2026/',
        availability: 'existing_local',
        availableForNavigation: true,
        needsEditorialReview: false,
        needsLegalReview: false,
        existingSourceSlug: 'comprar-imovel-para-alugar-vale-a-pena-em-2026',
      },
      en: {
        path: '/en/blog/buying-property-to-rent-brazil-2026/',
        availability: 'planned',
        availableForNavigation: false,
        needsEditorialReview: true,
        needsLegalReview: true,
        isProposedSlug: true,
        notes: 'Slug EN proposto; tradução jurídica ainda não criada.',
      },
      es: {
        path: '/es/blog/comprar-inmueble-para-alquilar-brasil-2026/',
        availability: 'planned',
        availableForNavigation: false,
        needsEditorialReview: true,
        needsLegalReview: true,
        isProposedSlug: true,
        notes: 'Slug ES proposto; tradução jurídica ainda não criada.',
      },
    },
  }),
]);

/** Alias explícito em camelCase conforme nomenclatura sugerida. */
export const routeMap = ROUTE_MAP;

// Índices imutáveis criados apenas uma vez (funções puras de consulta, sem estado mutável).
const GROUPS_BY_ID: ReadonlyMap<string, RouteGroup> = new Map(
  ROUTE_MAP.map((group) => [group.id, group])
);

const MATCHES_BY_PATH: ReadonlyMap<string, RouteMatch> = (() => {
  const index = new Map<string, RouteMatch>();
  for (const group of ROUTE_MAP) {
    for (const lang of SUPPORTED_LANGUAGES) {
      const entry = group.variants[lang];
      if (entry) {
        index.set(entry.path, Object.freeze({ group, language: lang, entry }));
      }
    }
  }
  return index;
})();

const EXTERNAL_OR_PROTOCOL_RE = /^[a-zA-Z][a-zA-Z0-9+.-]*:/;
const WHITESPACE_OR_CONTROL_RE = /[\s\u0000-\u001F\u007F]/;
const MALFORMED_PERCENT_RE = /%(?![0-9a-fA-F]{2})/;
const ENCODED_SEPARATOR_RE = /%(?:2f|5c)/i;
const DOT_OR_ENCODED_DOT_SEGMENT_RE = /^(?:\.|%2e){1,2}$/i;

function hasDotSegment(pathPart: string): { literal: boolean; encoded: boolean } {
  let literal = false;
  let encoded = false;
  for (const segment of pathPart.split('/')) {
    if (segment === '.' || segment === '..') {
      literal = true;
    } else if (DOT_OR_ENCODED_DOT_SEGMENT_RE.test(segment)) {
      encoded = true;
    }
  }
  return { literal, encoded };
}

/**
 * Predicado puro de elegibilidade explícita para RENDERIZAÇÃO direta no idioma da rota.
 * Exige simultaneamente existência local, autorização explícita availableForRendering === true
 * e ausência de revisões editorial e jurídica pendentes.
 * Nunca infere autorização a partir de availableForNavigation ou da simples existência do slug.
 */
export function isEntryEligibleForRendering(
  entry: LocalizedRouteEntry | undefined
): entry is LocalizedRouteEntry {
  return Boolean(
    entry &&
      entry.availability === 'existing_local' &&
      entry.availableForRendering === true &&
      entry.needsEditorialReview === false &&
      entry.needsLegalReview === false
  );
}

function isValidCanonicalEntryPathForLanguage(
  path: unknown,
  language: SupportedLanguage
): path is string {
  if (typeof path !== 'string' || path.length === 0 || !isSupportedLanguage(language)) {
    return false;
  }
  if (!path.startsWith('/') || path.startsWith('//') || EXTERNAL_OR_PROTOCOL_RE.test(path)) {
    return false;
  }
  if (path.includes('?') || path.includes('#')) {
    return false;
  }
  if (isUnsafePathSyntax(path)) {
    return false;
  }
  if (path !== '/' && !path.endsWith('/')) {
    return false;
  }
  return resolveLanguageFromPath(path) === language;
}

/**
 * Predicado puro de elegibilidade para navegação pública no seletor de idiomas.
 * Recebe obrigatoriamente o idioma explícito associado à entrada (sem valor padrão,
 * impedindo tratar uma entrada estrangeira como portuguesa por omissão) e exige
 * correspondência estrita entre o prefixo do caminho canônico e o idioma informado.
 * Pathnames inválidos jamais recaem silenciosamente para 'pt'.
 * - Para 'pt' (DEFAULT_LANGUAGE): preserva a regra atual (existing_local,
 *   availableForNavigation === true, availableForRendering !== false e sem revisões pendentes).
 * - Para idiomas estrangeiros ('en' | 'es'): exige também availableForRendering === true,
 *   reutilizando isEntryEligibleForRendering para evitar divergência entre os critérios.
 */
export function isEntryEligibleForNavigation(
  entry: LocalizedRouteEntry | undefined,
  language: SupportedLanguage
): entry is LocalizedRouteEntry {
  if (!entry || !isSupportedLanguage(language)) {
    return false;
  }
  if (!isValidCanonicalEntryPathForLanguage(entry.path, language)) {
    return false;
  }
  if (entry.availability !== 'existing_local') {
    return false;
  }
  if (entry.availableForNavigation !== true) {
    return false;
  }
  if (entry.needsEditorialReview !== false || entry.needsLegalReview !== false) {
    return false;
  }
  if (language === DEFAULT_LANGUAGE) {
    return entry.availableForRendering !== false;
  }
  return isEntryEligibleForRendering(entry);
}

/**
 * Verifica elegibilidade LINGUÍSTICA pura de uma entrada para futura geração estática (SSG).
 * Exige caminho canônico válido compatível com o idioma e aprovação em
 * isEntryEligibleForRendering (existing_local, availableForRendering === true, sem revisões).
 * Não exige availableForNavigation (páginas diretas sem seletor podem ser pré-renderizadas).
 * ATENÇÃO: elegibilidade linguística não comprova existência de rota React nem conteúdo traduzido.
 */
export function isEntryEligibleForSSG(
  entry: LocalizedRouteEntry | undefined,
  language: SupportedLanguage
): entry is LocalizedRouteEntry {
  if (!entry || !isSupportedLanguage(language)) {
    return false;
  }
  if (!isValidCanonicalEntryPathForLanguage(entry.path, language)) {
    return false;
  }
  return isEntryEligibleForRendering(entry);
}

/**
 * Retorna exclusivamente os caminhos estrangeiros ('en' | 'es') linguisticamente elegíveis
 * para futura pré-renderização estática (SSG), em array congelado e sem duplicatas.
 * No estado atual do ROUTE_MAP (22 entradas planejadas), retorna sempre [].
 */
export function getEligibleForeignSSGPaths(
  groups: readonly RouteGroup[] = ROUTE_MAP
): readonly string[] {
  const paths: string[] = [];
  const seen = new Set<string>();
  for (const group of groups) {
    for (const lang of SUPPORTED_LANGUAGES) {
      if (lang === DEFAULT_LANGUAGE) {
        continue;
      }
      const entry = group.variants[lang];
      if (!isEntryEligibleForSSG(entry, lang)) {
        continue;
      }
      if (seen.has(entry.path)) {
        continue;
      }
      seen.add(entry.path);
      paths.push(entry.path);
    }
  }
  return Object.freeze(paths);
}

function isUnsafePathSyntax(path: string): boolean {
  if (WHITESPACE_OR_CONTROL_RE.test(path) || path.includes('\\')) {
    return true;
  }
  if (MALFORMED_PERCENT_RE.test(path) || ENCODED_SEPARATOR_RE.test(path)) {
    return true;
  }
  if (path.includes('//')) {
    return true;
  }
  const dots = hasDotSegment(path);
  return dots.literal || dots.encoded;
}

/**
 * Normaliza exclusivamente para fins de consulta interna (não realiza redirecionamentos
 * nem altera o caminho armazenado no mapa).
 */
function normalizePathForLookup(rawPathname: string): string | undefined {
  if (typeof rawPathname !== 'string' || rawPathname.length === 0) {
    return undefined;
  }
  if (rawPathname.startsWith('//') || EXTERNAL_OR_PROTOCOL_RE.test(rawPathname)) {
    return undefined;
  }
  const queryIdx = rawPathname.indexOf('?');
  const hashIdx = rawPathname.indexOf('#');
  let cutIdx = rawPathname.length;
  if (queryIdx !== -1 && queryIdx < cutIdx) cutIdx = queryIdx;
  if (hashIdx !== -1 && hashIdx < cutIdx) cutIdx = hashIdx;

  let path = rawPathname.slice(0, cutIdx);
  if (path.length === 0) {
    return undefined;
  }
  if (!path.startsWith('/')) {
    return undefined;
  }
  if (isUnsafePathSyntax(path)) {
    return undefined;
  }
  if (path !== '/' && !path.endsWith('/')) {
    path += '/';
  }
  return path;
}

/**
 * Consulta um grupo pelo seu identificador lógico estável.
 */
export function getRouteById(id: string): RouteGroup | undefined {
  if (typeof id !== 'string' || id.length === 0) {
    return undefined;
  }
  return GROUPS_BY_ID.get(id);
}

/**
 * Identifica o grupo/idioma correspondente a um pathname cadastrado no mapa estratégico.
 * Aceita defensivamente query string, fragmento ou ausência de barra final apenas para consulta.
 */
export function getRouteByPath(pathname: string): RouteMatch | undefined {
  const normalized = normalizePathForLookup(pathname);
  if (!normalized) {
    return undefined;
  }
  return MATCHES_BY_PATH.get(normalized);
}

function resolveGroup(pathnameOrId: string): RouteGroup | undefined {
  if (typeof pathnameOrId !== 'string' || pathnameOrId.length === 0) {
    return undefined;
  }
  return getRouteById(pathnameOrId) ?? getRouteByPath(pathnameOrId)?.group;
}

/**
 * Consulta a URL equivalente DISPONÍVEL PARA NAVEGAÇÃO no idioma de destino.
 * - Exige availability === 'existing_local', availableForNavigation === true,
 *   needsEditorialReview === false e needsLegalReview === false.
 * - Nunca faz fallback automático para a homepage quando não há tradução disponível.
 */
export function getEquivalentRoute(
  pathnameOrId: string,
  targetLanguage: SupportedLanguage
): string | undefined {
  if (!isSupportedLanguage(targetLanguage)) {
    return undefined;
  }
  const group = resolveGroup(pathnameOrId);
  if (!group) {
    return undefined;
  }
  const entry = group.variants[targetLanguage];
  if (!isEntryEligibleForNavigation(entry, targetLanguage)) {
    return undefined;
  }
  return entry.path;
}

/**
 * Consulta explicitamente uma variante de PLANEJAMENTO (preservando disponibilidade
 * e flags de revisão). Não deve ser utilizada diretamente para links públicos.
 */
export function getPlannedRoute(
  pathnameOrId: string,
  targetLanguage: SupportedLanguage
): LocalizedRouteEntry | undefined {
  if (!isSupportedLanguage(targetLanguage)) {
    return undefined;
  }
  const group = resolveGroup(pathnameOrId);
  if (!group) {
    return undefined;
  }
  return group.variants[targetLanguage];
}

/**
 * Retorna exclusivamente os idiomas efetivamente disponíveis para navegação
 * em um grupo (mesmo critério estrito de elegibilidade de getEquivalentRoute).
 */
export function getAvailableLanguages(pathnameOrId: string): readonly SupportedLanguage[] {
  const group = resolveGroup(pathnameOrId);
  if (!group) {
    return Object.freeze([]);
  }
  return Object.freeze(
    SUPPORTED_LANGUAGES.filter((lang) => isEntryEligibleForNavigation(group.variants[lang], lang))
  );
}

/**
 * Retorna todos os idiomas declarados (incluindo planejados) exclusivamente para
 * auditoria e planejamento interno.
 */
export function getDeclaredLanguages(pathnameOrId: string): readonly SupportedLanguage[] {
  const group = resolveGroup(pathnameOrId);
  if (!group) {
    return Object.freeze([]);
  }
  return Object.freeze(SUPPORTED_LANGUAGES.filter((lang) => Boolean(group.variants[lang])));
}

/**
 * Determina o idioma efetivo a partir do idioma identificado e de um RouteMatch já resolvido.
 * Parametrizada para permitir testes isolados com fixtures sem mutar ROUTE_MAP.
 */
export function resolveEffectiveLanguageFromMatch(
  identifiedLanguage: SupportedLanguage,
  match: RouteMatch | undefined
): SupportedLanguage {
  if (!isSupportedLanguage(identifiedLanguage) || identifiedLanguage === DEFAULT_LANGUAGE) {
    return DEFAULT_LANGUAGE;
  }
  if (!match || match.language !== identifiedLanguage) {
    return DEFAULT_LANGUAGE;
  }
  if (!isEntryEligibleForRendering(match.entry)) {
    return DEFAULT_LANGUAGE;
  }
  return identifiedLanguage;
}

/**
 * Determina de forma pura e determinística o idioma efetivo a ser utilizado na renderização.
 * - Mantém resolveLanguageFromPath(pathname) como identificação pura de prefixo.
 * - Retorna 'pt' sempre que o idioma identificado for 'pt' ou quando a rota estrangeira
 *   estiver planejada, indisponível, pendente de revisão, sem availableForRendering===true
 *   ou não cadastrada em ROUTE_MAP.
 * - Nunca acessa DOM, window, document, localStorage, cookies ou headers HTTP.
 */
export function resolveEffectiveLanguage(pathname: string): SupportedLanguage {
  const identifiedLanguage = resolveLanguageFromPath(pathname);
  if (identifiedLanguage === DEFAULT_LANGUAGE) {
    return DEFAULT_LANGUAGE;
  }
  const match = getRouteByPath(pathname);
  return resolveEffectiveLanguageFromMatch(identifiedLanguage, match);
}

/**
 * Resolve os metadados linguísticos imutáveis (htmlLang, ogLocale, etc.) a partir
 * de um idioma identificado e de um RouteMatch já resolvido.
 * Parametrizada para testes isolados com fixtures sem mutar ROUTE_MAP.
 */
export function resolveEffectiveLanguageMetadataFromMatch(
  identifiedLanguage: SupportedLanguage,
  match: RouteMatch | undefined
): LanguageMetadata {
  return getLanguageMetadata(resolveEffectiveLanguageFromMatch(identifiedLanguage, match));
}

/**
 * Fonte única para metadados linguísticos derivados exclusivamente do idioma efetivo.
 * URLs estrangeiras planejadas, indisponíveis, pendentes de revisão ou desconhecidas
 * preservam metadados portugueses ('pt-BR' / 'pt_BR').
 */
export function resolveEffectiveLanguageMetadata(pathname: string): LanguageMetadata {
  return getLanguageMetadata(resolveEffectiveLanguage(pathname));
}

/**
 * Regra única e centralizada de decisão de navegação linguística.
 * Compartilhada por LanguageContext.setLanguage e Navbar para impedir regras divergentes.
 * - Não depende de language === targetLanguage (evita bloquear /en/about/ -> /historia/).
 * - Compara o pathname normalizado atual com o destino equivalente elegível.
 * - Nunca faz fallback para a homepage nem autoriza destinos planejados/indisponíveis.
 */
export function resolveLanguageNavigationDecision(
  currentPathname: string,
  targetLanguage: SupportedLanguage
): LanguageNavigationDecision {
  if (!isSupportedLanguage(targetLanguage)) {
    return Object.freeze({
      shouldNavigate: false,
      targetPath: undefined,
      reason: 'invalid_language',
    });
  }
  const targetPath = getEquivalentRoute(currentPathname, targetLanguage);
  if (!targetPath) {
    return Object.freeze({
      shouldNavigate: false,
      targetPath: undefined,
      reason: 'no_equivalent_route',
    });
  }
  const normalizedCurrent = normalizePathForLookup(currentPathname);
  if (normalizedCurrent === targetPath) {
    return Object.freeze({
      shouldNavigate: false,
      targetPath,
      reason: 'same_path',
    });
  }
  return Object.freeze({
    shouldNavigate: true,
    targetPath,
    reason: 'navigate',
  });
}

/**
 * Verifica a integridade estrutural de um mapa de rotas (sem efeitos colaterais).
 */
export function validateRouteMap(
  groups: readonly RouteGroup[] = ROUTE_MAP
): RouteMapValidationResult {
  const issues: RouteMapValidationIssue[] = [];
  const seenIds = new Set<string>();
  const seenPaths = new Set<string>();

  let structuralGroups = 0;
  let articleGroups = 0;
  let ptPaths = 0;
  let enPaths = 0;
  let esPaths = 0;
  let foreignPlannedPaths = 0;
  let foreignRenderablePaths = 0;
  let foreignNavigablePaths = 0;
  let foreignEligibleRenderablePaths = 0;
  let foreignEligibleNavigablePaths = 0;

  for (const group of groups) {
    if (seenIds.has(group.id)) {
      issues.push({
        code: 'DUPLICATE_GROUP_ID',
        groupId: group.id,
        message: `Identificador de grupo duplicado: '${group.id}'.`,
      });
    } else {
      seenIds.add(group.id);
    }

    if (group.category === 'blog_article') {
      articleGroups += 1;
    } else {
      structuralGroups += 1;
    }

    const declaredEntries = SUPPORTED_LANGUAGES.filter((lang) => Boolean(group.variants[lang]));
    if (declaredEntries.length === 0) {
      issues.push({
        code: 'EMPTY_VARIANTS',
        groupId: group.id,
        message: `Grupo '${group.id}' não possui nenhuma variante declarada.`,
      });
      continue;
    }

    for (const lang of declaredEntries) {
      const entry = group.variants[lang]!;
      const p = entry.path;

      if (lang === 'pt') ptPaths += 1;
      if (lang === 'en') enPaths += 1;
      if (lang === 'es') esPaths += 1;

      if (lang !== DEFAULT_LANGUAGE) {
        if (entry.availability === 'planned') foreignPlannedPaths += 1;
        if (entry.availableForRendering === true) foreignRenderablePaths += 1;
        if (entry.availableForNavigation) foreignNavigablePaths += 1;
        if (isEntryEligibleForRendering(entry)) foreignEligibleRenderablePaths += 1;
        if (isEntryEligibleForNavigation(entry, lang)) foreignEligibleNavigablePaths += 1;
      }

      if (typeof p !== 'string' || p.length === 0) {
        issues.push({
          code: 'INVALID_PATH',
          groupId: group.id,
          language: lang,
          path: p,
          message: `Caminho inválido em '${group.id}' (${lang}): '${p}'.`,
        });
        continue;
      }

      if (p.startsWith('//') || EXTERNAL_OR_PROTOCOL_RE.test(p)) {
        issues.push({
          code: 'EXTERNAL_OR_PROTOCOL_RELATIVE',
          groupId: group.id,
          language: lang,
          path: p,
          message: `Caminho externo ou protocol-relative não permitido: '${p}'.`,
        });
        continue;
      }

      if (WHITESPACE_OR_CONTROL_RE.test(p)) {
        issues.push({
          code: 'CONTAINS_WHITESPACE_OR_CONTROL',
          groupId: group.id,
          language: lang,
          path: p,
          message: `Caminho contém espaço ou caractere de controle: '${p}'.`,
        });
      }

      if (p.includes('\\')) {
        issues.push({
          code: 'CONTAINS_BACKSLASH',
          groupId: group.id,
          language: lang,
          path: p,
          message: `Caminho contém contrabarra não permitida: '${p}'.`,
        });
      }

      if (!p.startsWith('/')) {
        issues.push({
          code: 'INVALID_PATH',
          groupId: group.id,
          language: lang,
          path: p,
          message: `Caminho inválido em '${group.id}' (${lang}): '${p}'.`,
        });
        continue;
      }

      if (p.includes('?') || p.includes('#')) {
        issues.push({
          code: 'CONTAINS_QUERY_OR_HASH',
          groupId: group.id,
          language: lang,
          path: p,
          message: `Caminho contém query string ou fragmento: '${p}'.`,
        });
      }

      if (MALFORMED_PERCENT_RE.test(p)) {
        issues.push({
          code: 'MALFORMED_PERCENT_ENCODING',
          groupId: group.id,
          language: lang,
          path: p,
          message: `Caminho contém percent-encoding malformado: '${p}'.`,
        });
      }

      if (ENCODED_SEPARATOR_RE.test(p)) {
        issues.push({
          code: 'ENCODED_SEPARATOR',
          groupId: group.id,
          language: lang,
          path: p,
          message: `Caminho contém separador codificado (%2F ou %5C): '${p}'.`,
        });
      }

      const queryIdx = p.indexOf('?');
      const hashIdx = p.indexOf('#');
      let cutIdx = p.length;
      if (queryIdx !== -1 && queryIdx < cutIdx) cutIdx = queryIdx;
      if (hashIdx !== -1 && hashIdx < cutIdx) cutIdx = hashIdx;
      const pathOnly = p.slice(0, cutIdx);

      if (pathOnly.includes('//')) {
        issues.push({
          code: 'DUPLICATE_SLASH',
          groupId: group.id,
          language: lang,
          path: p,
          message: `Caminho contém barras duplicadas internas: '${p}'.`,
        });
      }

      const dotCheck = hasDotSegment(pathOnly);
      if (dotCheck.literal) {
        issues.push({
          code: 'DOT_SEGMENT',
          groupId: group.id,
          language: lang,
          path: p,
          message: `Caminho contém segmento '.' ou '..': '${p}'.`,
        });
      }
      if (dotCheck.encoded) {
        issues.push({
          code: 'ENCODED_DOT_SEGMENT',
          groupId: group.id,
          language: lang,
          path: p,
          message: `Caminho contém segmento de navegação codificado (%2E): '${p}'.`,
        });
      }

      if (p !== '/' && !p.endsWith('/')) {
        issues.push({
          code: 'MISSING_TRAILING_SLASH',
          groupId: group.id,
          language: lang,
          path: p,
          message: `Caminho sem barra final obrigatória: '${p}'.`,
        });
      }

      if (lang === 'pt' && (p === '/en/' || p.startsWith('/en/') || p === '/es/' || p.startsWith('/es/'))) {
        issues.push({
          code: 'WRONG_LANGUAGE_PREFIX',
          groupId: group.id,
          language: lang,
          path: p,
          message: `URL portuguesa não pode utilizar prefixo estrangeiro: '${p}'.`,
        });
      }

      if (lang === 'en' && !(p === '/en/' || p.startsWith('/en/'))) {
        issues.push({
          code: 'WRONG_LANGUAGE_PREFIX',
          groupId: group.id,
          language: lang,
          path: p,
          message: `URL inglesa deve iniciar com '/en/': '${p}'.`,
        });
      }

      if (lang === 'es' && !(p === '/es/' || p.startsWith('/es/'))) {
        issues.push({
          code: 'WRONG_LANGUAGE_PREFIX',
          groupId: group.id,
          language: lang,
          path: p,
          message: `URL espanhola deve iniciar com '/es/': '${p}'.`,
        });
      }

      if (seenPaths.has(p)) {
        issues.push({
          code: 'DUPLICATE_PATH',
          groupId: group.id,
          language: lang,
          path: p,
          message: `Caminho duplicado no mapa: '${p}'.`,
        });
      } else {
        seenPaths.add(p);
      }

      if (
        (entry.availability === 'planned' ||
          entry.availability === 'unavailable' ||
          entry.availability === 'needs_review') &&
        entry.availableForNavigation
      ) {
        issues.push({
          code: 'INCOMPATIBLE_AVAILABILITY',
          groupId: group.id,
          language: lang,
          path: p,
          message: `Estado '${entry.availability}' não pode ter availableForNavigation=true ('${p}').`,
        });
      }

      if (
        (entry.availability === 'planned' ||
          entry.availability === 'unavailable' ||
          entry.availability === 'needs_review') &&
        entry.availableForRendering === true
      ) {
        issues.push({
          code: 'INCOMPATIBLE_AVAILABILITY',
          groupId: group.id,
          language: lang,
          path: p,
          message: `Estado '${entry.availability}' não pode ter availableForRendering=true ('${p}').`,
        });
      }

      if (
        entry.availability === 'existing_local' &&
        !entry.availableForNavigation &&
        entry.availableForRendering !== true
      ) {
        issues.push({
          code: 'INCOMPATIBLE_AVAILABILITY',
          groupId: group.id,
          language: lang,
          path: p,
          message: `Estado 'existing_local' deve ter availableForNavigation=true ou availableForRendering=true ('${p}').`,
        });
      }

      if (
        entry.availableForNavigation &&
        (entry.needsEditorialReview || entry.needsLegalReview)
      ) {
        issues.push({
          code: 'PENDING_REVIEW_NAVIGABLE',
          groupId: group.id,
          language: lang,
          path: p,
          message: `Entrada navegável não pode ter revisão editorial ou jurídica pendente ('${p}').`,
        });
      }

      if (
        entry.availableForRendering === true &&
        (entry.needsEditorialReview || entry.needsLegalReview)
      ) {
        issues.push({
          code: 'PENDING_REVIEW_RENDERABLE',
          groupId: group.id,
          language: lang,
          path: p,
          message: `Entrada renderizável não pode ter revisão editorial ou jurídica pendente ('${p}').`,
        });
      }

      if (
        lang !== DEFAULT_LANGUAGE &&
        entry.availableForNavigation === true &&
        entry.availableForRendering !== true
      ) {
        issues.push({
          code: 'FOREIGN_NAVIGABLE_WITHOUT_RENDERING',
          groupId: group.id,
          language: lang,
          path: p,
          message: `Entrada estrangeira navegável exige availableForRendering=true ('${p}').`,
        });
      }
    }
  }

  return Object.freeze({
    valid: issues.length === 0,
    issues: Object.freeze(issues),
    stats: Object.freeze({
      totalGroups: groups.length,
      structuralGroups,
      articleGroups,
      ptPaths,
      enPaths,
      esPaths,
      foreignPlannedPaths,
      foreignRenderablePaths,
      foreignNavigablePaths,
      foreignEligibleRenderablePaths,
      foreignEligibleNavigablePaths,
    }),
  });
}
