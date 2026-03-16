
import React from 'react';
import { Page, Language } from '../types';

interface Props {
  lang: Language;
  onNavigate: (p: Page) => void;
}

const getTiles = (lang: Language) => [
  { label: lang === 'fr' ? 'Micro-béton' : 'Microcement', img: 'images/collections/microcement.jpg', fallback: 'https://images.unsplash.com/photo-1595428774223-ef0486e1c245?auto=format&fit=crop&q=80&w=800' },
  { label: lang === 'fr' ? 'Effet Béton' : 'Concrete Effect', img: 'images/collections/concrete-effect.jpg', fallback: 'https://images.unsplash.com/photo-1533090161767-e6ffed986c88?auto=format&fit=crop&q=80&w=800' },
  { label: lang === 'fr' ? 'Effet Oxyde & Rouille' : 'Oxide & Rust Effect', img: 'images/collections/oxide-rust.jpg', fallback: 'https://images.unsplash.com/photo-1621505671047-b2861a7a287a?auto=format&fit=crop&q=80&w=800' },
  { label: lang === 'fr' ? 'Effet Terrazzo' : 'Terrazzo Effect', img: 'images/collections/terrazzo-effect.jpg', fallback: 'https://images.unsplash.com/photo-1597239450996-ea7c2c564412?auto=format&fit=crop&q=80&w=800' },
  { label: lang === 'fr' ? 'Finitions Métalliques' : 'Metallic Finishes', img: 'images/collections/metallic-finishes.jpg', fallback: 'https://images.unsplash.com/photo-1558442086-8ea19a79cd4d?auto=format&fit=crop&q=80&w=800' },
  { label: lang === 'fr' ? 'Auto-lissant Décoratif' : 'Decorative Self-Leveling', img: 'images/collections/self-leveling.jpg', fallback: 'https://images.unsplash.com/photo-1517581177682-a085bb7ffb15?auto=format&fit=crop&q=80&w=800' },
  { label: lang === 'fr' ? 'Systèmes Piscine' : 'Pool Systems', img: 'images/collections/pool-systems.jpg', fallback: 'https://images.unsplash.com/photo-1563222521-4204d8021d78?auto=format&fit=crop&q=80&w=800' },
  { label: lang === 'fr' ? 'Espaces Humides' : 'Wet Area Systems', img: 'images/collections/wet-areas.jpg', fallback: 'https://images.unsplash.com/photo-1620626011761-9963d7521476?auto=format&fit=crop&q=80&w=800' },
];

const DiscoveryGrid: React.FC<Props> = ({ lang, onNavigate }) => {
  const tiles = getTiles(lang);
  return (
    <section className="py-56 bg-stone-50">
      <div className="container mx-auto px-8 lg:px-12">
        <div className="flex flex-col lg:flex-row justify-between items-start lg:items-end mb-24 gap-12">
          <div className="max-w-2xl">
            <h2 className="text-[10px] tracking-[0.6em] uppercase text-stone-400 mb-6 font-bold">
              {lang === 'fr' ? 'Trouvez votre revêtement' : 'Find Your Continuous Coating'}
            </h2>
            <h3 className="text-4xl md:text-6xl font-display uppercase tracking-tight leading-tight">
              {lang === 'fr' ? 'Collections de Surfaces Minérales.' : 'Mineral Surface Collections.'}
            </h3>
          </div>
          <p className="text-stone-400 text-sm font-light max-w-xs italic leading-relaxed">
            {lang === 'fr' 
              ? 'Chaque collection est disponible en plusieurs textures pour s\'adapter à chaque projet.'
              : 'Each collection is available in multiple textures and finishes to adapt to every architectural project.'}
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {tiles.map((tile, idx) => (
            <div 
              key={idx} 
              onClick={() => onNavigate('microcement')}
              className="group relative aspect-square overflow-hidden cursor-pointer bg-stone-200"
            >
              <img 
                src={tile.img} 
                onError={(e) => {
                  e.currentTarget.src = tile.fallback;
                  e.currentTarget.onerror = null;
                }}
                alt={tile.label} 
                className="w-full h-full object-cover grayscale transition-all duration-1000 group-hover:grayscale-0 group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-stone-900/10 group-hover:bg-transparent transition-colors duration-700"></div>
              <div className="absolute inset-x-8 bottom-8">
                <p className="text-white text-[10px] tracking-[0.5em] uppercase font-bold">{tile.label}</p>
                <div className="w-0 h-[1.5px] bg-white mt-4 group-hover:w-full transition-all duration-1000 ease-out"></div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default DiscoveryGrid;
