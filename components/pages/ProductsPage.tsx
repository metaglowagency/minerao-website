
import React from 'react';

const ProductsPage: React.FC = () => {
  const categories = [
    { title: "Surface Preparation", items: ["Primers", "Fiberglass Mesh", "Crack Repair"] },
    { title: "Microcement Systems", items: ["Mineral Base", "Rock Finish", "Pool System", "Flow Self-Leveling"] },
    { title: "Pigments & Colors", items: ["Liquid Pigments", "Powder Pigments", "Natural Earths"] },
    { title: "Sealants & Varnishes", items: ["Water-based PU", "Solvent PU", "Concrete Wax"] },
    { title: "Tools & Equipment", items: ["Steel Trowels", "Plastic Trowels", "Mixing Paddles", "Sanding Kits"] }
  ];

  return (
    <div className="animate-fadeIn">
      <section className="pt-48 pb-20 bg-stone-50">
        <div className="container mx-auto px-6">
          <h1 className="text-6xl md:text-8xl font-display mb-12">Product <br /><span className="italic">Catalog.</span></h1>
        </div>
      </section>

      <section className="py-20 container mx-auto px-6">
        <div className="space-y-32">
          {categories.map((cat, i) => (
            <div key={i} className="grid grid-cols-1 lg:grid-cols-4 gap-12">
              <div className="lg:col-span-1">
                <h2 className="text-[10px] tracking-[0.4em] uppercase text-stone-400 mb-4">{String(i + 1).padStart(2, '0')}</h2>
                <h3 className="text-2xl font-display">{cat.title}</h3>
              </div>
              <div className="lg:col-span-3 grid grid-cols-1 md:grid-cols-2 gap-8">
                {cat.items.map((item, idx) => (
                  <div key={idx} className="bg-white p-10 border border-stone-100 hover:shadow-lg transition-all flex justify-between items-center group cursor-pointer">
                    <span className="text-[11px] tracking-widest uppercase font-bold">{item}</span>
                    <span className="text-stone-300 group-hover:text-stone-900 group-hover:translate-x-2 transition-all">→</span>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
};

export default ProductsPage;
