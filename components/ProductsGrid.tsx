
import React from 'react';
import { Page, Language } from '../types';

interface Props {
  limit?: number;
  lang: Language;
  onNavigate: (p: Page) => void;
}

const CATEGORIES = [
  { name: 'Minerao Flex System', frName: 'Système Minerao Flex', desc: 'Flexible microcement for residential interiors, walls, and furniture.' },
  { name: 'Minerao Rock System', frName: 'Système Minerao Rock', desc: 'High-resistance coating for high-traffic commercial and public areas.' },
  { name: 'Minerao Pool System', frName: 'Système Minerao Pool', desc: 'Specialized mineral system for permanent immersion in pools and spas.' },
  { name: 'Technical Primers', frName: 'Primaires Techniques', desc: 'Universal, Non-Absorb, Flex, and specialized Pool primers.' },
  { name: 'Protective Sealers', frName: 'Vernis de Protection', desc: 'Hydro and Traffic sealers with Matte, Satin, or Gloss finishes.' },
  { name: 'Mineral Pigments', frName: 'Pigments Minéraux', desc: 'UV-resistant concentrated colors for customizable architectural aesthetics.' },
];

const ProductsGrid: React.FC<Props> = ({ limit, lang, onNavigate }) => {
  const items = limit ? CATEGORIES.slice(0, limit) : CATEGORIES;
  const isFr = lang === 'fr';

  return (
    <section className="py-48 bg-white">
      <div className="container mx-auto px-12 lg:px-16">
        <div className="flex flex-col md:flex-row justify-between items-end mb-24 gap-12">
          <div className="max-w-2xl">
            <h2 className="text-[10px] tracking-[0.5em] uppercase text-stone-400 mb-6 font-bold">
              {isFr ? 'Gamme de Produits' : 'Product Range'}
            </h2>
            <h3 className="text-4xl md:text-5xl font-display mb-6 uppercase tracking-tight">
              {isFr ? 'Intelligence des Matériaux.' : 'Material Intelligence.'}
            </h3>
          </div>
          <button 
            onClick={() => onNavigate('products')}
            className="text-[10px] tracking-[0.4em] uppercase border-b border-stone-900 pb-2 font-bold hover:text-stone-400 hover:border-stone-400 transition-all"
          >
            {isFr ? 'Voir le Catalogue Complet' : 'View Full Catalog'}
          </button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {items.map((cat, i) => (
            <div 
              key={i} 
              onClick={() => onNavigate('products')}
              className="group relative h-[320px] overflow-hidden cursor-pointer bg-stone-50 p-12 flex flex-col justify-between border border-stone-100 hover:bg-stone-900 transition-all duration-700"
            >
              <div className="text-[10px] tracking-widest text-stone-300 group-hover:text-stone-600 uppercase font-bold">{String(i + 1).padStart(2, '0')}</div>
              <div>
                <h4 className="text-2xl font-display text-stone-900 group-hover:text-white mb-4 transition-colors leading-tight font-bold">{isFr ? cat.frName : cat.name}</h4>
                <p className="text-xs text-stone-500 group-hover:text-stone-400 font-light leading-relaxed">
                  {cat.desc}
                </p>
              </div>
              <div className="flex items-center gap-4 text-[9px] tracking-[0.4em] uppercase text-stone-400 group-hover:text-stone-200 font-bold">
                <span>{isFr ? 'Détails Système' : 'System Details'}</span>
                <div className="h-[1.5px] w-8 bg-stone-200 group-hover:w-16 group-hover:bg-stone-600 transition-all"></div>
              </div>
              <div className="absolute top-0 right-0 w-32 h-32 bg-stone-200/20 rounded-full -mr-16 -mt-16 group-hover:bg-white/5 transition-colors"></div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default ProductsGrid;
