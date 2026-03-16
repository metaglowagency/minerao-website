
import React, { useState } from 'react';
import { Language } from '../types';

interface Props {
  limit?: number;
  lang: Language;
}

const CHIPS = ['Fine', 'Medium', 'Base', 'Rock'];

const FINISHES = [
  { name: 'Fine', texture: 'Smooth, refined, elegant finish.', usage: 'Luxury interior walls & floors', img: 'images/finishes/fine.jpg', fallback: 'https://images.unsplash.com/photo-1595428774223-ef0486e1c245?auto=format&fit=crop&q=80&w=600' },
  { name: 'Medium', texture: 'Balanced texture for most architectural spaces.', usage: 'Residential & Retail applications', img: 'images/finishes/medium.jpg', fallback: 'https://images.unsplash.com/photo-1516455590571-18256e5bb9ff?auto=format&fit=crop&q=80&w=600' },
  { name: 'Base', texture: 'Stronger texture and enhanced anti-slip properties.', usage: 'Wet areas & high-grip surfaces', img: 'images/finishes/base.jpg', fallback: 'https://images.unsplash.com/photo-1533090161767-e6ffed986c88?auto=format&fit=crop&q=80&w=600' },
  { name: 'Rock', texture: 'High-resistance system for heavy usage.', usage: 'Commercial & Exterior environments', img: 'images/finishes/rock.jpg', fallback: 'https://images.unsplash.com/photo-1517581177682-a085bb7ffb15?auto=format&fit=crop&q=80&w=600' },
];

const Finishes: React.FC<Props> = ({ limit, lang }) => {
  const [activeFilter, setActiveFilter] = useState('Fine');
  const items = limit ? FINISHES.slice(0, limit) : FINISHES;

  return (
    <section className="py-48 bg-white overflow-hidden">
      <div className="container mx-auto px-12 lg:px-16">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-12 mb-28">
          <div className="max-w-xl">
            <h2 className="text-[10px] tracking-[0.6em] uppercase text-stone-400 mb-6 font-bold">
              {lang === 'fr' ? 'Finitions & Textures' : 'Finishes & Textures'}
            </h2>
            <h3 className="text-4xl md:text-5xl font-display uppercase tracking-tight leading-tight">
              {lang === 'fr' ? 'Explorez les Finitions.' : 'Explore Surface Finishes.'}
            </h3>
          </div>
          
          <div className="flex flex-wrap gap-6">
            {CHIPS.map((chip) => (
              <button
                key={chip}
                onClick={() => setActiveFilter(chip)}
                className={`text-[10px] tracking-[0.4em] uppercase pb-2 border-b-2 transition-all font-bold ${activeFilter === chip ? 'border-stone-900 text-stone-900' : 'border-transparent text-stone-300 hover:text-stone-500'}`}
              >
                {chip}
              </button>
            ))}
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 xl:gap-16">
          {items.map((f, i) => (
            <div key={i} className="group cursor-pointer">
              <div className="aspect-[4/5] overflow-hidden mb-10 bg-stone-100 shadow-sm transition-shadow group-hover:shadow-2xl">
                <img 
                  src={f.img} 
                  onError={(e) => {
                    e.currentTarget.src = f.fallback;
                    e.currentTarget.onerror = null;
                  }}
                  alt={f.name} 
                  className="w-full h-full object-cover transition-transform duration-1000 group-hover:scale-105"
                />
              </div>
              <h4 className="text-[13px] tracking-[0.25em] uppercase font-bold mb-4 text-stone-900">{f.name}</h4>
              <p className="text-stone-500 text-sm font-light mb-8 leading-relaxed max-w-[90%]">{f.texture}</p>
              <div className="flex items-center gap-4 text-[9px] tracking-[0.35em] uppercase text-stone-400 font-bold">
                <div className="w-5 h-[1.5px] bg-stone-200 group-hover:bg-stone-900 transition-colors"></div>
                {f.usage}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Finishes;
