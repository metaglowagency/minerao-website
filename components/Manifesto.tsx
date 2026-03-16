
import React from 'react';
import { Language } from '../types';
import { translations } from '../translations';

interface Props {
  lang: Language;
}

const Manifesto: React.FC<Props> = ({ lang }) => {
  const t = translations[lang].manifesto;
  return (
    <section className="py-56 bg-white">
      <div className="container mx-auto px-6 max-w-5xl text-center">
        <h2 className="text-[10px] tracking-[0.7em] uppercase text-stone-300 mb-16 font-bold">{t.tag}</h2>
        <h3 className="text-4xl md:text-6xl font-display italic text-stone-900 mb-16 leading-tight max-w-3xl mx-auto">
          "{t.title}"
        </h3>
        <p className="text-xl md:text-2xl text-stone-500 font-light max-w-2xl mx-auto leading-relaxed mb-24">
          {t.desc}
        </p>
        
        <div className="grid grid-cols-1 md:grid-cols-3 gap-20 text-[10px] tracking-[0.5em] uppercase text-stone-900 font-bold mb-24">
          {t.values.map((v) => (
            <div key={v} className="flex flex-col items-center group">
              <div className="w-[1px] bg-stone-100 h-24 mb-10 group-hover:h-32 group-hover:bg-stone-900 transition-all duration-1000 ease-out"></div>
              <span className="group-hover:translate-y-1 transition-transform duration-700">{v}</span>
            </div>
          ))}
        </div>

        <p className="text-[10px] text-stone-300 font-medium italic tracking-[0.4em] uppercase border-t border-stone-50 pt-16 inline-block">
          {t.footer}
        </p>
      </div>
    </section>
  );
};

export default Manifesto;
