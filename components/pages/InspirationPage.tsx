
import React, { useState } from 'react';
import { Language } from '../../types';

const InspirationPage: React.FC<{ lang: Language }> = ({ lang }) => {
  const [filter, setFilter] = useState('All');
  const filters = ['All', 'Residential', 'Hospitality', 'Retail', 'Wellness', 'Outdoor'];
  const isFr = lang === 'fr';

  const FALLBACKS = [
    'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&q=80&w=800',
    'https://images.unsplash.com/photo-1544161515-4ae6ce6db874?auto=format&fit=crop&q=80&w=800',
    'https://images.unsplash.com/photo-1493663284031-b7e3aefcae8e?auto=format&fit=crop&q=80&w=800',
    'https://images.unsplash.com/photo-1556740734-7f9a2b7a0f4c?auto=format&fit=crop&q=80&w=800',
    'https://images.unsplash.com/photo-1512917774080-9991f1c4c750?auto=format&fit=crop&q=80&w=1600',
    'https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?auto=format&fit=crop&q=80&w=800',
  ];

  return (
    <div className="animate-fadeIn">
      <section className="pt-48 pb-20 bg-white">
        <div className="container mx-auto px-6 flex flex-col md:flex-row justify-between items-end gap-12">
          <h1 className="text-6xl md:text-8xl font-display leading-none">
            {isFr ? <>Imaginez votre <br /><span className="italic">Projet.</span></> : <>Imagine Your <br /><span className="italic">Project.</span></>}
          </h1>
          <div className="flex flex-wrap gap-6 mb-2">
            {filters.map(f => (
              <button 
                key={f}
                onClick={() => setFilter(f)}
                className={`text-[9px] tracking-[0.4em] uppercase pb-2 border-b transition-all font-bold ${filter === f ? 'border-stone-900 text-stone-900' : 'border-transparent text-stone-300 hover:text-stone-500'}`}
              >
                {f}
              </button>
            ))}
          </div>
        </div>
        <div className="container mx-auto px-6 mt-12">
           <p className="text-stone-500 text-sm font-light max-w-lg">
             {isFr 
               ? "Découvrez comment les surfaces MINERAO transforment les espaces à travers diverses typologies architecturales. Chaque projet reflète la flexibilité et l'élégance des surfaces minérales continues."
               : "Discover how MINERAO surfaces transform spaces across diverse architectural typologies. Each project reflects the flexibility and elegance of continuous mineral surfaces."}
           </p>
        </div>
      </section>

      <section className="pb-40 container mx-auto px-6">
        <div className="columns-1 md:columns-2 lg:columns-3 gap-12 space-y-12">
          {[1,2,3,4,5,6].map((i, idx) => (
            <div key={i} className="break-inside-avoid group cursor-pointer overflow-hidden relative bg-stone-100">
              <img 
                src={`images/gallery/project-${i}.jpg`} 
                onError={(e) => {
                  e.currentTarget.src = FALLBACKS[idx % FALLBACKS.length];
                  e.currentTarget.onerror = null;
                }}
                className="w-full grayscale hover:grayscale-0 transition-all duration-1000 hover:scale-105" 
                alt="Architectural project" 
              />
              <div className="absolute inset-0 bg-stone-900/40 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
                <div className="text-white text-[10px] tracking-[0.5em] uppercase border border-white px-8 py-4 font-bold">
                  {isFr ? 'Voir le Projet' : 'View Case Study'}
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
};

export default InspirationPage;
