import React, { createContext, useContext, useEffect } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import { translations, Language, TranslationKeys } from '../translations';
import {
  getLanguageMetadata,
  resolveLanguageFromPath,
} from '../utils/i18n/language';
import {
  resolveEffectiveLanguage,
  resolveLanguageNavigationDecision,
} from '../utils/i18n/routeMap';

interface LanguageContextType {
  language: Language;
  identifiedLanguage: Language;
  setLanguage: (lang: Language) => void;
  t: (key: TranslationKeys) => string;
}

const LanguageContext = createContext<LanguageContextType | undefined>(undefined);

/**
 * Provider determinístico de idioma orientado exclusivamente pelo pathname do Router.
 *
 * Regras desta etapa (Prompt 7.4.2.2.2):
 * - Deve permanecer dentro de um Router (BrowserRouter no cliente; StaticRouter em SSR/SSG).
 * - identifiedLanguage preserva a identificação pura do prefixo via resolveLanguageFromPath.
 * - language representa o idioma EFETIVO de renderização via resolveEffectiveLanguage,
 *   condicionado à disponibilidade explícita de renderização em ROUTE_MAP.
 * - A chave legada 'site_lang' no localStorage NÃO é lida para decidir idioma, NÃO provoca
 *   redirecionamentos e NÃO é excluída do armazenamento do usuário.
 * - setLanguage delega integralmente a resolveLanguageNavigationDecision, permitindo
 *   navegação explícita de uma URL estrangeira planejada (ex.: /en/about/) para seu destino
 *   português equivalente (/historia/) mesmo quando o idioma efetivo já é 'pt'.
 */
export const LanguageProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const location = useLocation();
  const navigate = useNavigate();

  const identifiedLanguage: Language = resolveLanguageFromPath(location.pathname);
  const language: Language = resolveEffectiveLanguage(location.pathname);

  useEffect(() => {
    if (typeof document !== 'undefined') {
      document.documentElement.lang = getLanguageMetadata(language).htmlLang;
    }
  }, [language]);

  const setLanguage = React.useCallback((lang: Language) => {
    const decision = resolveLanguageNavigationDecision(location.pathname, lang);
    if (!decision.shouldNavigate || !decision.targetPath) {
      return;
    }
    navigate(decision.targetPath);
  }, [location.pathname, navigate]);

  const t = React.useCallback((key: TranslationKeys): string => {
    const keys = (key as string).split('.');
    let value: any = translations[language];
    
    for (const k of keys) {
      if (value && value[k]) {
        value = value[k];
      } else {
        return key; // Fallback to key name if not found
      }
    }
    
    return value;
  }, [language]);

  const contextValue = React.useMemo(
    () => ({ language, identifiedLanguage, setLanguage, t }),
    [language, identifiedLanguage, setLanguage, t]
  );

  return (
    <LanguageContext.Provider value={contextValue}>
      {children}
    </LanguageContext.Provider>
  );
};

export const useLanguage = () => {
  const context = useContext(LanguageContext);
  if (!context) {
    throw new Error('useLanguage must be used within a LanguageProvider');
  }
  return context;
};
