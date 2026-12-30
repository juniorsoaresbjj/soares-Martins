
import React from 'react';
import { useLanguage } from '../context/LanguageContext';

const AboutSection: React.FC = () => {
  const { t } = useLanguage();

  return (
    <section id="escritorio" className="py-20 md:py-32 px-6 md:px-[10%] bg-off-white overflow-hidden">
      <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-20 items-stretch">
        <div className="relative h-full min-h-[400px] lg:min-h-full">
          <div className="hidden sm:block absolute -top-10 -left-10 w-40 h-40 border-t-2 border-l-2 border-bronze/30 z-0" />
          <img 
            src="https://images.unsplash.com/photo-1545324418-cc1a3fa10c00?auto=format&fit=crop&w=1200&q=80" 
            className="rounded-2xl shadow-2xl relative z-20 w-full aspect-[4/3] lg:aspect-auto lg:h-full object-cover grayscale hover:grayscale-0 transition-all duration-700"
            alt="Edifício corporativo moderno - Soares Martins Advogados"
            referrerPolicy="no-referrer"
            loading="lazy"
            decoding="async"
          />
          <div className="absolute -bottom-4 -right-4 sm:-bottom-6 sm:-right-6 bg-midnight p-4 sm:p-8 text-white rounded-xl shadow-xl z-20 max-w-[200px] sm:max-w-[280px]">
            <span className="text-[8px] sm:text-[10px] uppercase font-bold tracking-widest text-bronze block leading-relaxed">
              {t('about.exp')}
            </span>
          </div>
        </div>

        <div className="space-y-6 md:space-y-8">
          <div className="space-y-2">
            <span className="text-bronze text-[10px] sm:text-xs font-bold uppercase tracking-widest">{t('about.tag')}</span>
            <h2 className="font-serif text-midnight text-3xl sm:text-4xl md:text-6xl leading-tight">
              {t('about.title')} <br className="hidden sm:block" />
              <span className="serif-italic text-bronze">{t('about.titleHighlight')}</span>
            </h2>
          </div>
          
          <div className="space-y-4 md:space-y-6 text-justify">
            {[t('about.desc1'), t('about.desc2'), t('about.desc3'), t('about.desc4'), t('about.desc5')].map((text, i) => (
              text && (
                <p key={i} className="text-gray-600 text-base sm:text-lg leading-relaxed">
                  {text}
                </p>
              )
            ))}
          </div>
          
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 sm:gap-8 pt-4 md:pt-6">
            <div className="p-6 border border-gray-100 rounded-xl hover:border-bronze/30 transition-all">
              <h3 className="font-bold text-midnight mb-2">{t('about.card1')}</h3>
              <p className="text-sm text-gray-500">{t('about.card1Desc')}</p>
            </div>
            <div className="p-6 border border-gray-100 rounded-xl hover:border-bronze/30 transition-all">
              <h3 className="font-bold text-midnight mb-2">{t('about.card2')}</h3>
              <p className="text-sm text-gray-500">{t('about.card2Desc')}</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default AboutSection;
