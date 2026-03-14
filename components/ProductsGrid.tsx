import React from 'react';

interface Props {
  limit?: number;
}

const CATEGORIES = [
  { name: 'Surface Preparation', desc: 'Primers, adhesion promoters, consolidators' },
  { name: 'Microcement Systems', desc: 'Mineral coatings for floors and walls' },
  { name: 'High-Resistance Systems', desc: 'For commercial, outdoor, and heavy-traffic areas' },
  { name: 'Pool & Wet Area Systems', desc: 'Continuous coatings for permanent immersion' },
  { name: 'Seal & Protect', desc: 'Sealers, varnishes, and protective layers' },
  { name: 'Pigments & Color Systems', desc: 'Mineral color solutions' },
  { name: 'Tools & Accessories', desc: 'Specialized application tools' },
];

const ProductsGrid: React.FC<Props> = ({ limit }) => {
  const items = limit ? CATEGORIES.slice(0, limit) : CATEGORIES;

  return (
    <section className="py-32 bg-white">
      <div className="container mx-auto px-6">
        <div className="text-center mb-24 max-w-2xl mx-auto">
          <h2 className="text-[10px] tracking-[0.5em] uppercase text-stone-400 mb-6">Product Categories</h2>
          <h3 className="text-4xl font-display mb-6 uppercase tracking-tight">System Essentials.</h3>
          <p className="text-stone-500 text-sm font-light">Each system is designed to work together to guarantee performance and durability.</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {items.map((cat, i) => (
            <div key={i} className="group relative h-[300px] overflow-hidden cursor-pointer bg-stone-50 p-12 flex flex-col justify-between border border-stone-100 hover:bg-stone-900 transition-all duration-700">
              <div className="text-[10px] tracking-widest text-stone-400 group-hover:text-stone-600 uppercase font-bold">{String(i + 1).padStart(2, '0')}</div>
              <div>
                <h4 className="text-2xl font-display text-stone-900 group-hover:text-white mb-4 transition-colors leading-tight">{cat.name}</h4>
                <p className="text-xs text-stone-500 group-hover:text-stone-400 font-light leading-relaxed">
                  {cat.desc}
                </p>
              </div>
              <div className="flex items-center gap-4 text-[9px] tracking-[0.4em] uppercase text-stone-400 group-hover:text-stone-200">
                <span>View Components</span>
                <div className="h-[1px] w-8 bg-stone-200 group-hover:w-16 group-hover:bg-stone-600 transition-all"></div>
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