
import React from 'react';
import { Language } from '../../types';

const ProductsPage: React.FC<{ lang: Language }> = ({ lang }) => {
  const isFr = lang === 'fr';
  
  const productCategories = [
    {
      title: "Microcement Systems",
      frTitle: "Systèmes Micro-béton",
      subsections: [
        {
          name: "Minerao Flex System",
          frName: "Système Minerao Flex",
          desc: isFr ? "Applications décoratives intérieures, murs, sols résidentiels." : "Decorative interior applications, walls, residential floors.",
          items: ["Flex Base", "Flex Finish Fine", "Flex Finish Medium", "Flex Finish Coarse"]
        },
        {
          name: "Minerao Rock System",
          frName: "Système Minerao Rock",
          desc: isFr ? "Zones à fort trafic, restaurants, hôtels, commerces." : "High traffic areas, restaurants, hotels, retail stores.",
          items: ["Rock Base", "Rock Finish Fine", "Rock Finish Medium", "Rock Finish Coarse"]
        },
        {
          name: "Minerao Pool System",
          frName: "Système Minerao Pool",
          desc: isFr ? "Conçu pour l'immersion permanente, piscines et spas." : "Designed for permanent immersion, pools and spas.",
          items: ["Pool Base", "Pool Finish"]
        }
      ]
    },
    {
      title: "Technical Primers",
      frTitle: "Primaires d'Adhérence",
      subsections: [
        {
          name: "Adhesion Solutions",
          frName: "Solutions d'Adhérence",
          desc: isFr ? "Préparation des supports pour une liaison parfaite." : "Surface preparation for a perfect bond.",
          items: ["Universal Primer (Absorbent)", "Non-Absorb Primer (Tiles/Marble)", "Flex Primer (Wood/MDF)", "Pool Primer (Submerged)"]
        }
      ]
    },
    {
      title: "Protective Sealers",
      frTitle: "Vernis & Protection",
      subsections: [
        {
          name: "Finishing Layers",
          frName: "Couches de Finition",
          desc: isFr ? "Protections hydrofuges et vernis haute résistance." : "Water-repellent protection and high-resistance varnishes.",
          items: ["Hydro Sealer (Walls/Wet Areas)", "Traffic Sealer (Floors/Commercial)", "Pool Sealer (Immersion)"]
        },
        {
          name: "Gloss Levels",
          frName: "Niveaux de Brillance",
          desc: isFr ? "Esthétique finale de la surface." : "Final surface aesthetics.",
          items: ["Matte Finish", "Satin Finish", "Gloss Finish"]
        }
      ]
    },
    {
      title: "Colors & Pigments",
      frTitle: "Couleurs & Pigments",
      subsections: [
        {
          name: "Mineral Pigments",
          frName: "Pigments Minéraux",
          desc: isFr ? "Pigments concentrés résistants aux UV." : "UV-resistant concentrated pigments.",
          items: ["Minerao Mineral Pigments (Custom Colors)"]
        }
      ]
    }
  ];

  return (
    <div className="animate-fadeIn">
      <section className="pt-48 pb-32 bg-stone-50">
        <div className="container mx-auto px-12 lg:px-16">
          <h2 className="text-[10px] tracking-[0.5em] uppercase text-stone-400 mb-8 font-bold">
            {isFr ? 'Catalogue de Produits' : 'Product Catalog'}
          </h2>
          <h1 className="text-6xl md:text-8xl font-display mb-12">
            {isFr ? <>Gamme <br /><span className="italic">Minerao.</span></> : <>The <br /><span className="italic">Minerao Range.</span></>}
          </h1>
          <p className="text-xl text-stone-600 font-light max-w-2xl leading-relaxed">
            {isFr 
              ? "Chaque produit Minerao est formulé pour une synergie parfaite au sein de nos systèmes. De la préparation à la finition, nous garantissons l'excellence technique."
              : "Every Minerao product is formulated for perfect synergy within our systems. From preparation to finishing, we guarantee technical excellence."}
          </p>
        </div>
      </section>

      <section className="py-32 container mx-auto px-12 lg:px-16">
        {productCategories.map((cat, i) => (
          <div key={i} className="mb-48 last:mb-0">
            <div className="flex items-center gap-6 mb-20">
              <span className="text-4xl font-display text-stone-200">{String(i + 1).padStart(2, '0')}</span>
              <h2 className="text-3xl tracking-tight uppercase font-bold text-stone-900 border-l border-stone-900 pl-6">
                {isFr ? cat.frTitle : cat.title}
              </h2>
            </div>
            
            <div className="grid grid-cols-1 gap-16">
              {cat.subsections.map((sub, j) => (
                <div key={j} className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
                  <div className="lg:col-span-4">
                    <h3 className="text-[13px] tracking-[0.3em] uppercase font-bold mb-4">{isFr ? sub.frName : sub.name}</h3>
                    <p className="text-stone-500 text-sm font-light leading-relaxed">{sub.desc}</p>
                  </div>
                  <div className="lg:col-span-8 grid grid-cols-1 md:grid-cols-2 gap-4">
                    {sub.items.map((item, k) => (
                      <div key={k} className="p-8 border border-stone-100 bg-white hover:bg-stone-900 group transition-all duration-500 flex justify-between items-center cursor-pointer">
                        <span className="text-[10px] tracking-[0.2em] uppercase font-bold text-stone-900 group-hover:text-white transition-colors">{item}</span>
                        <div className="w-1.5 h-1.5 bg-stone-200 group-hover:bg-stone-500 group-hover:scale-125 transition-all"></div>
                      </div>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </div>
        ))}
      </section>

      <section className="py-40 bg-stone-900 text-white text-center">
        <div className="container mx-auto px-6">
          <h3 className="text-3xl md:text-5xl font-display italic mb-12">
            {isFr ? "Besoin d'une spécification technique ?" : "Need a technical specification?"}
          </h3>
          <p className="text-stone-400 text-[10px] tracking-[0.4em] uppercase mb-12 font-bold">
            {isFr ? "Accédez aux fiches techniques détaillées" : "Access detailed technical data sheets"}
          </p>
          <button className="px-12 py-5 border border-white text-white text-[11px] tracking-[0.4em] uppercase hover:bg-white hover:text-stone-900 transition-all font-bold">
            {isFr ? "Espace Professionnels" : "Professionals Area"}
          </button>
        </div>
      </section>
    </div>
  );
};

export default ProductsPage;
