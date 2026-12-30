import React from 'react';
import ReactDOMServer from 'react-dom/server';
import { StaticRouter } from 'react-router';
import { HelmetProvider } from 'react-helmet-async';
import App from './App';
import { RouteComponentsProvider } from './routes/routeComponents';
import { serverRouteMap } from './routes/serverRouteMap';

import {
  DEFAULT_LANGUAGE,
  SUPPORTED_LANGUAGES,
  LANGUAGE_METADATA,
  getLanguageMetadata,
} from './utils/i18n/language';
import {
  getEligibleForeignSSGPaths,
  resolveEffectiveLanguage,
  resolveEffectiveLanguageMetadata,
} from './utils/i18n/routeMap';

export function render(url: string) {
  const helmetContext: any = {};
  const languageMetadata = resolveEffectiveLanguageMetadata(url);
  
  const html = ReactDOMServer.renderToString(
    <HelmetProvider context={helmetContext}>
      <StaticRouter location={url}>
        <RouteComponentsProvider value={serverRouteMap}>
          <App />
        </RouteComponentsProvider>
      </StaticRouter>
    </HelmetProvider>
  );

  const helmet = helmetContext.helmet;
  
  return {
    html,
    helmet: helmet ? {
      title: helmet.title.toString(),
      meta: helmet.meta.toString(),
      link: helmet.link.toString(),
    } : {
      title: '',
      meta: '',
      link: '',
    },
    effectiveLanguage: languageMetadata.code,
    htmlLang: languageMetadata.htmlLang,
    ogLocale: languageMetadata.ogLocale,
  };
}

export {
  DEFAULT_LANGUAGE,
  SUPPORTED_LANGUAGES,
  LANGUAGE_METADATA,
  getLanguageMetadata,
  getEligibleForeignSSGPaths,
  resolveEffectiveLanguage,
  resolveEffectiveLanguageMetadata,
};
