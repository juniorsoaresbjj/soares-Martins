/**
 * Suíte de testes de integração SSR/React (node:test + node:assert/strict + react-dom/server)
 * para LanguageProvider, useLanguage e Navbar integrados com utils/i18n/.
 *
 * Executar com: ./node_modules/.bin/tsx --test --test-reporter=spec utils/i18n/i18n.integration.test.tsx
 * Zero dependências externas adicionadas ao projeto.
 *
 * Limitação técnica documentada:
 * Este ambiente não possui @testing-library/react, jsdom ou happy-dom instalados.
 * Portanto, esta suíte valida renderização determinística SSR (StaticRouter),
 * contrato público de useLanguage, independência de localStorage, marcação HTML/ARIA
 * dos botões de idioma na Navbar e ausência de links ativos para URLs estrangeiras.
 * Interações de clique no DOM real, navegação histórica (Back/Forward) e hidratação
 * no cliente exigem validação complementar em navegador real.
 */

import test from 'node:test';
import assert from 'node:assert/strict';
import React from 'react';
import { renderToString } from 'react-dom/server';
import { StaticRouter } from 'react-router';
import { LanguageProvider, useLanguage } from '../../context/LanguageContext.tsx';
import Navbar from '../../components/Navbar.tsx';
import Footer from '../../components/Footer.tsx';
import { ROUTE_MAP } from './routeMap.ts';
import { translations } from '../../translations/index.ts';

function withMockedLocalStorage(
  initialValue: string | null | undefined,
  fn: () => void
): void {
  const descriptor = Object.getOwnPropertyDescriptor(globalThis, 'localStorage');
  let reads = 0;
  let writes = 0;
  let removes = 0;

  const store = new Map<string, string>();
  if (initialValue !== undefined && initialValue !== null) {
    store.set('site_lang', initialValue);
  }

  const mockStorage = {
    getItem(key: string) {
      reads += 1;
      return store.has(key) ? store.get(key)! : null;
    },
    setItem(key: string, value: string) {
      writes += 1;
      store.set(key, String(value));
    },
    removeItem(key: string) {
      removes += 1;
      store.delete(key);
    },
    clear() {
      store.clear();
    },
    key(index: number) {
      return Array.from(store.keys())[index] ?? null;
    },
    get length() {
      return store.size;
    },
  };

  Object.defineProperty(globalThis, 'localStorage', {
    configurable: true,
    writable: true,
    value: mockStorage,
  });

  try {
    fn();
    assert.equal(reads, 0, 'LanguageProvider não deve ler localStorage');
    assert.equal(writes, 0, 'LanguageProvider não deve gravar em localStorage');
    assert.equal(removes, 0, 'LanguageProvider não deve remover site_lang do localStorage');
    if (initialValue !== undefined && initialValue !== null) {
      assert.equal(store.get('site_lang'), initialValue, 'Valor legado de site_lang deve permanecer intacto');
    }
  } finally {
    if (descriptor) {
      Object.defineProperty(globalThis, 'localStorage', descriptor);
    } else {
      delete (globalThis as Record<string, unknown>).localStorage;
    }
  }
}

interface ProbeSnapshot {
  language: string;
  identifiedLanguage: string;
  hasSetLanguage: boolean;
  hasT: boolean;
  navHistory: string;
  navBlog: string;
  missingKeyFallback: string;
}

function renderProviderProbe(url: string): ProbeSnapshot {
  let snapshot: ProbeSnapshot | undefined;

  const Probe: React.FC = () => {
    const { language, identifiedLanguage, setLanguage, t } = useLanguage();
    snapshot = {
      language,
      identifiedLanguage,
      hasSetLanguage: typeof setLanguage === 'function',
      hasT: typeof t === 'function',
      navHistory: t('nav.history'),
      navBlog: t('nav.blog'),
      missingKeyFallback: t('nav.__inexistente__' as Parameters<typeof t>[0]),
    };
    return React.createElement(
      'span',
      { 'data-lang': language, 'data-identified': identifiedLanguage },
      t('nav.history')
    );
  };

  const html = renderToString(
    React.createElement(
      StaticRouter,
      { location: url },
      React.createElement(LanguageProvider, null, React.createElement(Probe))
    )
  );

  assert.ok(snapshot, `Probe deveria ter sido renderizado para '${url}'`);
  assert.ok(html.includes(`data-lang="${snapshot.language}"`));
  assert.ok(html.includes(`data-identified="${snapshot.identifiedLanguage}"`));
  return snapshot;
}

function extractButtons(html: string): string[] {
  return html.match(/<button\b[^>]*>[\s\S]*?<\/button>/g) ?? [];
}

function extractMobileLangButtons(html: string): Map<string, string> {
  const buttons = extractButtons(html);
  const byCode = new Map<string, string>();
  for (const btn of buttons) {
    const codeMatch = btn.match(/<span[^>]*class="text-\[9px\] font-bold uppercase tracking-tighter"[^>]*>(pt|es|en)<\/span>/);
    if (codeMatch) {
      byCode.set(codeMatch[1], btn);
    }
  }
  return byCode;
}

// --- 1. Resolução determinística em LanguageProvider via StaticRouter (I01–I04) ---
test('I01: LanguageProvider resolve idioma pt para URLs portuguesas mapeadas e não mapeadas', () => {
  const ptUrls = [
    '/',
    '/contato/',
    '/direito-imobiliario/',
    '/blog/',
    '/direito-condominial/',
    '/servicos/',
    '/assessoria-leiloes-judiciais-imoveis-rio-de-janeiro/copacabana/apartamento/avenida-atlantica-2376/',
    '/blog/direito-imobiliario-due-diligence-compra/',
    '/blog/real-estate-law-due-diligence-property-purchase/',
  ];
  for (const url of ptUrls) {
    const snap = renderProviderProbe(url);
    assert.equal(snap.language, 'pt', `Esperado 'pt' para '${url}'`);
    assert.equal(snap.hasSetLanguage, true);
    assert.equal(snap.hasT, true);
    assert.equal(snap.navHistory, translations.pt.nav.history);
    assert.equal(snap.navBlog, translations.pt.nav.blog);
    assert.equal(snap.missingKeyFallback, 'nav.__inexistente__');
  }
});

test('I02: LanguageProvider identifica prefixo /en/ mas mantém idioma efetivo pt em rotas planejadas', () => {
  for (const url of ['/en/', '/en/about/', '/en/blog/real-estate-law-due-diligence-property-purchase/']) {
    const snap = renderProviderProbe(url);
    assert.equal(snap.identifiedLanguage, 'en', `Prefixo 'en' deveria ser identificado em '${url}'`);
    assert.equal(snap.language, 'pt', `Idioma efetivo deveria permanecer 'pt' em '${url}'`);
    assert.equal(snap.hasSetLanguage, true);
    assert.equal(snap.hasT, true);
    assert.equal(snap.navHistory, translations.pt.nav.history);
    assert.equal(snap.navBlog, translations.pt.nav.blog);
  }
});

test('I03: LanguageProvider identifica prefixo /es/ mas mantém idioma efetivo pt em rotas planejadas', () => {
  for (const url of ['/es/', '/es/contacto/', '/es/sobre-nosotros/']) {
    const snap = renderProviderProbe(url);
    assert.equal(snap.identifiedLanguage, 'es', `Prefixo 'es' deveria ser identificado em '${url}'`);
    assert.equal(snap.language, 'pt', `Idioma efetivo deveria permanecer 'pt' em '${url}'`);
    assert.equal(snap.hasSetLanguage, true);
    assert.equal(snap.hasT, true);
    assert.equal(snap.navHistory, translations.pt.nav.history);
    assert.equal(snap.navBlog, translations.pt.nav.blog);
  }
});

test('I04: useLanguage fora de LanguageProvider lança erro explícito', () => {
  const Orphan: React.FC = () => {
    useLanguage();
    return null;
  };
  assert.throws(
    () => renderToString(React.createElement(Orphan)),
    /useLanguage must be used within a LanguageProvider/
  );
});

// --- 2. Independência total de localStorage.site_lang (I05–I06) ---
test('I05: rotas PT ignoram localStorage.site_lang (pt, en, es, inválido, vazio, ausente) sem ler/gravar/excluir', () => {
  const storedValues: Array<string | null | undefined> = [
    undefined,
    null,
    '',
    'pt',
    'en',
    'es',
    'fr',
    'constructor',
  ];
  for (const val of storedValues) {
    withMockedLocalStorage(val, () => {
      const snap = renderProviderProbe('/blog/real-estate-law-due-diligence-property-purchase/');
      assert.equal(snap.language, 'pt', `localStorage=${String(val)} não pode alterar idioma PT`);
      assert.equal(snap.navHistory, translations.pt.nav.history);
    });
  }
});

test('I06: rotas /en/ e /es/ ignoram localStorage.site_lang ("en"/"es"/"pt") mantendo identificado=en/es e efetivo=pt', () => {
  for (const stored of ['pt', 'en', 'es', 'fr']) {
    withMockedLocalStorage(stored, () => {
      const enSnap = renderProviderProbe('/en/about/');
      assert.equal(enSnap.identifiedLanguage, 'en');
      assert.equal(enSnap.language, 'pt');

      const esSnap = renderProviderProbe('/es/contacto/');
      assert.equal(esSnap.identifiedLanguage, 'es');
      assert.equal(esSnap.language, 'pt');
    });
  }
});

// --- 3. Navbar integrada com routeMap (I07–I10) ---
test('I07: Navbar em rota PT mapeada marca apenas PT como aria-current e desabilita EN/ES', () => {
  for (const url of ['/', '/contato/', '/direito-imobiliario/', '/blog/']) {
    const html = renderToString(
      React.createElement(
        StaticRouter,
        { location: url },
        React.createElement(LanguageProvider, null, React.createElement(Navbar, { currentView: 'home' }))
      )
    );
    const langButtons = extractMobileLangButtons(html);
    assert.equal(langButtons.size, 3, `Esperados 3 botões de idioma em '${url}'`);

    const ptBtn = langButtons.get('pt')!;
    const enBtn = langButtons.get('en')!;
    const esBtn = langButtons.get('es')!;

    assert.match(ptBtn, /type="button"/);
    assert.match(ptBtn, /aria-current="true"/);
    assert.doesNotMatch(ptBtn, /\bdisabled=""/);
    assert.doesNotMatch(ptBtn, /aria-disabled="true"/);

    for (const [code, btn] of [['en', enBtn], ['es', esBtn]] as const) {
      assert.match(btn, /type="button"/, `${code} deve ter type="button" em '${url}'`);
      assert.match(btn, /\bdisabled=""/, `${code} deve estar disabled em '${url}'`);
      assert.match(btn, /aria-disabled="true"/, `${code} deve ter aria-disabled="true" em '${url}'`);
      assert.doesNotMatch(btn, /aria-current="true"/, `${code} não pode ser aria-current em '${url}'`);
    }
  }
});

test('I08: Navbar em rota PT não mapeada mantém PT atual e desabilita EN/ES sem fallback para homepage', () => {
  const unmappedUrls = [
    '/direito-condominial/',
    '/servicos/',
    '/assessoria-leiloes-judiciais-imoveis-rio-de-janeiro/copacabana/apartamento/avenida-atlantica-2376/',
  ];
  for (const url of unmappedUrls) {
    const html = renderToString(
      React.createElement(
        StaticRouter,
        { location: url },
        React.createElement(LanguageProvider, null, React.createElement(Navbar, { currentView: 'services' }))
      )
    );
    const langButtons = extractMobileLangButtons(html);
    assert.equal(langButtons.size, 3);
    assert.match(langButtons.get('pt')!, /aria-current="true"/);
    assert.match(langButtons.get('en')!, /\bdisabled=""/);
    assert.match(langButtons.get('en')!, /aria-disabled="true"/);
    assert.match(langButtons.get('es')!, /\bdisabled=""/);
    assert.match(langButtons.get('es')!, /aria-disabled="true"/);
  }
});

test('I09: Navbar não gera âncoras <a href="#"> nem links públicos para /en/ ou /es/', () => {
  const urls = ['/', '/contato/', '/blog/', '/en/about/', '/es/contacto/'];
  for (const url of urls) {
    const html = renderToString(
      React.createElement(
        StaticRouter,
        { location: url },
        React.createElement(LanguageProvider, null, React.createElement(Navbar, { currentView: 'home' }))
      )
    );
    assert.doesNotMatch(html, /<a\b[^>]*href="#"/i, `Não deve haver href="#" em '${url}'`);
    assert.doesNotMatch(html, /<a\b[^>]*href="\/en(?:\/|"|\?)/i, `Não deve haver link público /en/ em '${url}'`);
    assert.doesNotMatch(html, /<a\b[^>]*href="\/es(?:\/|"|\?)/i, `Não deve haver link público /es/ em '${url}'`);
  }
});

test('I10: Navbar em /en/about/ e /es/contacto/ não marca tradução indisponível como aria-current e mantém PT elegível', () => {
  for (const url of ['/en/about/', '/es/contacto/']) {
    const html = renderToString(
      React.createElement(
        StaticRouter,
        { location: url },
        React.createElement(LanguageProvider, null, React.createElement(Navbar, { currentView: 'home' }))
      )
    );
    const buttons = extractMobileLangButtons(html);
    assert.equal(buttons.size, 3);
    assert.doesNotMatch(buttons.get('en')!, /aria-current="true"/, `EN indisponível não pode ser aria-current em '${url}'`);
    assert.match(buttons.get('en')!, /\bdisabled=""/);
    assert.match(buttons.get('en')!, /aria-disabled="true"/);

    assert.doesNotMatch(buttons.get('es')!, /aria-current="true"/, `ES indisponível não pode ser aria-current em '${url}'`);
    assert.match(buttons.get('es')!, /\bdisabled=""/);
    assert.match(buttons.get('es')!, /aria-disabled="true"/);

    assert.doesNotMatch(buttons.get('pt')!, /aria-current="true"/, `Em '${url}', PT é destino navegável, não página atual`);
    assert.doesNotMatch(buttons.get('pt')!, /\bdisabled=""/, `PT existente deve continuar elegível a partir de '${url}'`);
    assert.doesNotMatch(buttons.get('pt')!, /aria-disabled="true"/);
  }
});

// --- 4. Regressão das 22 URLs planejadas e rotas inexistentes (I11–I14) ---
test('I11: todas as 22 URLs planejadas renderizam Navbar em português sem traduções prematuras nem chaves literais', () => {
  const literalKeyRe = /\b(?:nav|footer|blog_page|contact_page)\.[a-z0-9_]+/i;
  let count = 0;
  for (const group of ROUTE_MAP) {
    for (const lang of ['en', 'es'] as const) {
      const entry = group.variants[lang]!;
      const html = renderToString(
        React.createElement(
          StaticRouter,
          { location: entry.path },
          React.createElement(LanguageProvider, null, React.createElement(Navbar, { currentView: 'home' }))
        )
      );
      assert.ok(html.includes(translations.pt.nav.history), `Navbar deveria exibir PT em '${entry.path}'`);
      assert.ok(!html.includes(translations.en.nav.history), `Navbar não deve exibir EN em '${entry.path}'`);
      assert.ok(!html.includes(translations.es.nav.history), `Navbar não deve exibir ES em '${entry.path}'`);
      assert.doesNotMatch(html, literalKeyRe, `Chave literal encontrada na Navbar em '${entry.path}'`);

      const buttons = extractMobileLangButtons(html);
      assert.doesNotMatch(buttons.get('en')!, /aria-current="true"/);
      assert.doesNotMatch(buttons.get('es')!, /aria-current="true"/);
      assert.match(buttons.get('en')!, /\bdisabled=""/);
      assert.match(buttons.get('es')!, /\bdisabled=""/);
      assert.doesNotMatch(buttons.get('pt')!, /\bdisabled=""/);
      count += 1;
    }
  }
  assert.equal(count, 22);
});

test('I12: todas as 22 URLs planejadas renderizam Footer em português sem traduções prematuras nem chaves literais', () => {
  const literalKeyRe = /\b(?:nav|footer|blog_page|contact_page)\.[a-z0-9_]+/i;
  let count = 0;
  for (const group of ROUTE_MAP) {
    for (const lang of ['en', 'es'] as const) {
      const entry = group.variants[lang]!;
      const html = renderToString(
        React.createElement(
          StaticRouter,
          { location: entry.path },
          React.createElement(LanguageProvider, null, React.createElement(Footer))
        )
      );
      assert.ok(html.includes(translations.pt.footer.links.office), `Footer deveria exibir PT em '${entry.path}'`);
      assert.ok(!html.includes(translations.en.footer.links.office), `Footer não deve exibir EN em '${entry.path}'`);
      assert.ok(!html.includes(translations.es.footer.links.office), `Footer não deve exibir ES em '${entry.path}'`);
      assert.doesNotMatch(html, literalKeyRe, `Chave literal encontrada no Footer em '${entry.path}'`);
      count += 1;
    }
  }
  assert.equal(count, 22);
});

test('I13: URLs internacionais inexistentes mantêm Navbar/Footer em PT e desabilitam todas as opções sem aria-current', () => {
  for (const url of ['/en/rota-inexistente/', '/es/rota-inexistente/']) {
    const html = renderToString(
      React.createElement(
        StaticRouter,
        { location: url },
        React.createElement(
          LanguageProvider,
          null,
          React.createElement(React.Fragment, null, React.createElement(Navbar, { currentView: 'home' }), React.createElement(Footer))
        )
      )
    );
    assert.ok(html.includes(translations.pt.nav.history));
    assert.ok(html.includes(translations.pt.footer.links.office));
    const buttons = extractMobileLangButtons(html);
    for (const code of ['pt', 'en', 'es'] as const) {
      assert.doesNotMatch(buttons.get(code)!, /aria-current="true"/, `${code} não pode ser atual em '${url}'`);
      assert.match(buttons.get(code)!, /\bdisabled=""/, `${code} deve estar desabilitado em '${url}'`);
      assert.match(buttons.get(code)!, /aria-disabled="true"/);
    }
  }
});

test('I14: contrato público de useLanguage preserva language, identifiedLanguage, setLanguage e t', () => {
  const snapPt = renderProviderProbe('/contato/');
  assert.equal(snapPt.language, 'pt');
  assert.equal(snapPt.identifiedLanguage, 'pt');
  assert.equal(snapPt.hasSetLanguage, true);
  assert.equal(snapPt.hasT, true);

  const snapEn = renderProviderProbe('/en/contact/');
  assert.equal(snapEn.language, 'pt');
  assert.equal(snapEn.identifiedLanguage, 'en');
  assert.equal(snapEn.hasSetLanguage, true);
  assert.equal(snapEn.hasT, true);
});

