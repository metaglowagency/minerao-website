import React, { useState } from 'react';

interface Props {
  limit?: number;
}

const CHIPS = ['Fine', 'Medium', 'Base', 'Rock'];

const FINISHES = [
  { name: 'Fine', texture: 'Smooth, refined, elegant finish.', usage: 'Luxury interior walls & floors', img: '/public/assets/images/finishes/fine.jpg', fallback: 'https://images.unsplash.com/photo-1595428774223-ef0486e1c245?auto=format&fit=crop&q=80&w=600' },
  { name: 'Medium', texture: 'Balanced texture for most architectural spaces.', usage: 'Residential & Retail applications', img: '/public/assets/images/finishes/medium.jpg', fallback: 'https://images.unsplash.com/photo-1516455590571-18256e5bb9ff?auto=format&fit=crop&q=80&w=600' },
  { name: 'Base', texture: 'Stronger texture and enhanced anti-slip properties.', usage: 'Wet areas & high-grip surfaces', img: '/public/assets/images/finishes/base.jpg', fallback: 'https://images.unsplash.com/photo-1533090161767-e6ffed986c88?auto=format&fit=crop&q=80&w=600' },
  { name: 'Rock', texture: 'High-resistance system for heavy usage.', usage: 'Commercial & Exterior environments', img: '/public/assets/images/finishes/rock.jpg', fallback: 'https://images.unsplash.com/photo-1517581177682-a085bb7ffb15?auto=format&fit=crop&q=80&w=600' },
];

const Finishes: React.FC<Props> = ({ limit }) => {
  const [activeFilter, setActiveFilter] = useState('Fine');
  const items = limit ? FINISHES.slice(0, limit) : FINISHES;

  return (
    <section className="py-32 bg-white overflow-hidden">
      <div className="container mx-auto px-6">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-8 mb-20">
          <div>
            <h2 className="text-[10px] tracking-[0.5em] uppercase text-stone-400 mb-4">Finishes & Textures</h2>
            <h3 className="text-4xl font-display">Explore Surface Finishes.</h3>
          </div>
          
          <div className="flex flex-wrap gap-3">
            {CHIPS.map((chip) => (
              <button
                key={chip}
                onClick={() => setActiveFilter(chip)}
                className={`px-8 py-3 text-[10px] tracking-widest uppercase border transition-all ${activeFilter === chip ? 'bg-stone-900 border-stone-900 text-white' : 'border-stone-100 text-stone-500 hover:border-stone-300'}`}
              >
                {chip}
              </button>
            ))}
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12">
          {items.map((f, i) => (
            <div key={i} className="group cursor-pointer">
              <div className="aspect-[4/5] overflow-hidden mb-8 bg-stone-100 shadow-sm">
                <img 
                  src={f.img} 
                  onError={(e) => {
                    e.currentTarget.src = f.fallback;
                    e.currentTarget.onerror = null;
                  }}
                  alt={f.name} 
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                />
              </div>
              <h4 className="text-[12px] tracking-[0.2em] uppercase font-bold mb-3">{f.name}</h4>
              <p className="text-stone-500 text-sm font-light mb-6 leading-relaxed">{f.texture}</p>
              <div className="flex items-center gap-3 text-[9px] tracking-widest uppercase text-stone-400 font-medium">
                <div className="w-4 h-[1px] bg-stone-200"></div>
                {f.usage}
              </div>
            </div>
          ))}
        </div>

        <div className="mt-24 pt-16 border-t border-stone-100">
          <h4 className="text-[10px] tracking-[0.4em] uppercase text-stone-400 text-center mb-12">Finish Options</h4>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-12 text-center">
            <div>
              <h5 className="text-[11px] tracking-widest uppercase font-bold mb-4">Matte</h5>
              <p className="text-xs text-stone-400 font-light">Deep mineral depth without reflections.</p>
            </div>
            <div>
              <h5 className="text-[11px] tracking-widest uppercase font-bold mb-4">Satin</h5>
              <p className="text-xs text-stone-400 font-light">Elegant subtle sheen for contemporary spaces.</p>
            </div>
            <div>
              <h5 className="text-[11px] tracking-widest uppercase font-bold mb-4">Natural Sheen</h5>
              <p className="text-xs text-stone-400 font-light">The original raw mineral material appearance.</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Finishes;