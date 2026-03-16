
import React, { useState } from 'react';
import { Language } from '../../types';

const FinishesPage: React.FC<{ lang: Language }> = ({ lang }) => {
  const [activeTab, setActiveTab] = useState<'textures' | 'gloss'>('textures');
  const isFr = lang === 'fr';

  return (
    <div className="animate-fadeIn">
      <section className="pt-48 pb-20 bg-white">
        <div className="container mx-auto px-6 text-center">
          <h1 className="text-6xl md:text-8xl font-display italic mb-8">
            {isFr ? 'Finitions' : 'Finishes'}
          </h1>
          <p className="text-stone-400 text-[10px] tracking-[0.5em] uppercase font-bold">
            {isFr ? 'La touche finale de votre architecture' : 'The final touch to your architecture'}
          </p>
        </div>
      </section>

      <section className="pb-32 container mx-auto px-6">
        <div className="flex justify-center gap-12 mb-20">
          <button 
            onClick={() => setActiveTab('textures')}
            className={`text-[11px] tracking-[0.3em] uppercase pb-4 border-b-2 transition-all font-bold ${activeTab === 'textures' ? 'border-stone-900 text-stone-900' : 'border-transparent text-stone-300'}`}
          >
            Textures
          </button>
          <button 
            onClick={() => setActiveTab('gloss')}
            className={`text-[11px] tracking-[0.3em] uppercase pb-4 border-b-2 transition-all font-bold ${activeTab === 'gloss' ? 'border-stone-900 text-stone-900' : 'border-transparent text-stone-300'}`}
          >
            {isFr ? 'Niveaux de Brillance' : 'Gloss Levels'}
          </button>
        </div>

        {activeTab === 'textures' ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-12">
            {[
              { name: 'Ultra Fine', desc: 'A silk-like surface for minimal interior walls.', img: '/images/textures/ultra-fine.jpg', fallback: 'https://images.unsplash.com/photo-1595428774223-ef0486e1c245?auto=format&fit=crop&q=80&w=600' },
              { name: 'Standard Medium', desc: 'The most popular balance for residential flooring.', img: '/images/textures/medium.jpg', fallback: 'https://images.unsplash.com/photo-1516455590571-18256e5bb9ff?auto=format&fit=crop&q=80&w=600' },
              { name: 'Grainy Base', desc: 'Raw, industrial aesthetic with visible mineral aggregates.', img: '/images/textures/base.jpg', fallback: 'https://images.unsplash.com/photo-1533090161767-e6ffed986c88?auto=format&fit=crop&q=80&w=600' },
              { name: 'Rock Texture', desc: 'Maximum grip for terraces and pool surrounds.', img: '/images/textures/rock.jpg', fallback: 'https://images.unsplash.com/photo-1517581177682-a085bb7ffb15?auto=format&fit=crop&q=80&w=600' },
              { name: 'Metallic Oxid', desc: 'Artistic finish with rust and metallic particles.', img: '/images/textures/oxid.jpg', fallback: 'https://images.unsplash.com/photo-1621505671047-b2861a7a287a?auto=format&fit=crop&q=80&w=600' },
              { name: 'Venetian Smooth', desc: 'Highly polished, marble-like microcement.', img: '/images/textures/venetian.jpg', fallback: 'https://images.unsplash.com/photo-1597239450996-ea7c2c564412?auto=format&fit=crop&q=80&w=600' },
            ].map((f, i) => (
              <div key={i} className="group cursor-pointer">
                <div className="aspect-[4/5] overflow-hidden mb-6 bg-stone-100">
                  <img 
                    src={f.img} 
                    onError={(e) => {
                      e.currentTarget.src = f.fallback;
                      e.currentTarget.onerror = null;
                    }}
                    className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105" 
                    alt={f.name} 
                  />
                </div>
                <h4 className="text-[12px] tracking-[0.2em] uppercase font-bold mb-2">{f.name}</h4>
                <p className="text-sm text-stone-500 font-light">{f.desc}</p>
              </div>
            ))}
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
            {[
              { name: 'Deep Mat', desc: 'No reflections, pure mineral look. Ideal for natural light spaces.', level: '2%' },
              { name: 'Satin Silk', desc: 'Subtle sheen that enhances depth and cleaning.', level: '20%' },
              { name: 'High Gloss', desc: 'Mirror-like effect for luxury commercial spaces.', level: '80%' },
            ].map((g, i) => (
              <div key={i} className="border border-stone-100 p-16 text-center group hover:bg-stone-50 transition-colors">
                <div className="text-5xl font-display mb-6">{g.level}</div>
                <h4 className="text-[11px] tracking-widest uppercase font-bold mb-4">{g.name}</h4>
                <p className="text-xs text-stone-400 font-light leading-relaxed">{g.desc}</p>
              </div>
            ))}
          </div>
        )}
      </section>
    </div>
  );
};

export default FinishesPage;
