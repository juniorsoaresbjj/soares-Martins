/**
 * Infraestrutura determinística de identificação e metadados de idiomas.
 *
 * Módulo puro, sem dependências de React, DOM, window, document, localStorage,
 * navigator, cookies, Accept-Language ou estado global mutável.
 * Compatível com TypeScript, Vite, Node.js, SSR, SSG, BrowserRouter e StaticRouter.
 */

export type SupportedLanguage = 'pt' | 'en' | 'es';

export const SUPPORTED_LANGUAGES: readonly SupportedLanguage[] = Object.freeze([
  'pt',
  'en',
  'es',
]);

export const DEFAULT_LANGUAGE: SupportedLanguage = 'pt';

export interface LanguageMetadata {
  readonly code: SupportedLanguage;
  readonly htmlLang: 'pt-BR' | 'en' | 'es';
  readonly hrefLang: 'pt-BR' | 'en' | 'es';
  /** Convenção técnica preliminar; não define segmentação geográfica automática. */
  readonly ogLocale: 'pt_BR' | 'en_US' | 'es_ES';
  /** Prefixo oficial na URL (string vazia para o idioma principal na raiz). */
  readonly pathPrefix: '' | '/en' | '/es';
  readonly nativeLabel: string;
}

export const LANGUAGE_METADATA: Readonly<Record<SupportedLanguage, LanguageMetadata>> =
  Object.freeze({
    pt: Object.freeze({
      code: 'pt',
      htmlLang: 'pt-BR',
      hrefLang: 'pt-BR',
      ogLocale: 'pt_BR',
      pathPrefix: '',
      nativeLabel: 'Português',
    }),
    en: Object.freeze({
      code: 'en',
      htmlLang: 'en',
      hrefLang: 'en',
      ogLocale: 'en_US',
      pathPrefix: '/en',
      nativeLabel: 'English',
    }),
    es: Object.freeze({
      code: 'es',
      htmlLang: 'es',
      hrefLang: 'es',
      ogLocale: 'es_ES',
      pathPrefix: '/es',
      nativeLabel: 'Español',
    }),
  });

/**
 * Type guard para validar se um valor arbitrário corresponde a um idioma suportado.
 */
export function isSupportedLanguage(value: string): value is SupportedLanguage {
  return typeof value === 'string' && (value === 'pt' || value === 'en' || value === 'es');
}

/**
 * Retorna os metadados linguísticos imutáveis para um idioma suportado.
 *
 * Proteção em runtime: evita acesso a propriedades herdadas de Object.prototype
 * (ex.: 'constructor', '__proto__', 'toString', 'hasOwnProperty'). Para valores
 * inválidos recebidos em runtime (ex.: null, undefined ou código desconhecido),
 * retorna de forma determinística os metadados imutáveis padrão de 'pt',
 * preservando a assinatura pública LanguageMetadata.
 */
export function getLanguageMetadata(language: SupportedLanguage): LanguageMetadata {
  if (language === 'en') return LANGUAGE_METADATA.en;
  if (language === 'es') return LANGUAGE_METADATA.es;
  return LANGUAGE_METADATA.pt;
}

/**
 * Identifica de forma determinística o idioma a partir exclusivamente do primeiro
 * segmento do pathname.
 *
 * Contrato defensivo:
 * - Não acessa window, document, localStorage, navigator, cookies ou headers HTTP.
 * - Não decodifica percent-encoding (evita ambiguidade/bypass como '/%65n/').
 * - Rejeita URLs absolutas ('https://...') e protocol-relative ('//...'), retornando 'pt'.
 * - Ignora query strings ('?...') e fragmentos ('#...') caso sejam passados defensivamente.
 * - Exige correspondência exata em minúsculas no primeiro segmento ('en' ou 'es'):
 *   '/english/', '/energia/', '/EN/', '/blog/en/' e '/pt/' retornam 'pt'.
 * - Aceita defensivamente pathname sem barra inicial (ex.: 'en/contact/' -> 'en').
 * - Identificação de idioma NÃO valida existência nem disponibilidade da rota.
 */
export function resolveLanguageFromPath(pathname: string): SupportedLanguage {
  if (typeof pathname !== 'string' || pathname.length === 0) {
    return DEFAULT_LANGUAGE;
  }

  // Rejeita URLs protocol-relative ('//host/...') e URLs absolutas com esquema ('https://...')
  if (pathname.startsWith('//') || /^[a-zA-Z][a-zA-Z0-9+.-]*:/.test(pathname)) {
    return DEFAULT_LANGUAGE;
  }

  // Descarta defensivamente query string e fragmento sem alterar a entrada original
  const queryIdx = pathname.indexOf('?');
  const hashIdx = pathname.indexOf('#');
  let cutIdx = pathname.length;
  if (queryIdx !== -1 && queryIdx < cutIdx) cutIdx = queryIdx;
  if (hashIdx !== -1 && hashIdx < cutIdx) cutIdx = hashIdx;

  const cleanPath = pathname.slice(0, cutIdx);
  if (cleanPath.length === 0) {
    return DEFAULT_LANGUAGE;
  }

  // Remove apenas a barra inicial única (se presente) para isolar o primeiro segmento
  const withoutLeadingSlash = cleanPath.startsWith('/') ? cleanPath.slice(1) : cleanPath;
  if (withoutLeadingSlash.length === 0) {
    return DEFAULT_LANGUAGE;
  }

  const slashIdx = withoutLeadingSlash.indexOf('/');
  const firstSegment = slashIdx === -1 ? withoutLeadingSlash : withoutLeadingSlash.slice(0, slashIdx);

  if (firstSegment === 'en') return 'en';
  if (firstSegment === 'es') return 'es';

  return DEFAULT_LANGUAGE;
}
