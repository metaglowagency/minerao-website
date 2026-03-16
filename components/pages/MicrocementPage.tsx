
import React from 'react';
import { Page, Language } from '../../types';

interface Props {
  onNavigate: (p: Page) => void;
  lang: Language;
}

const MicrocementPage: React.FC<Props> = ({ onNavigate, lang }) => {
  const isFr = lang === 'fr';

  return (
    <div className="animate-fadeIn">
      <section className="pt-48 pb-32 bg-stone-50">
        <div className="container mx-auto px-12 lg:px-16">
          <div className="max-w-4xl">
            <h1 className="text-6xl md:text-8xl font-display leading-tight text-stone-900 mb-12">
              {isFr ? <>Systèmes et <br /><span className="italic">Solutions.</span></> : <>System <br /><span className="italic">Solutions.</span></>}
            </h1>
            <p className="text-xl text-stone-600 font-light leading-relaxed max-w-2xl mb-12">
              {isFr 
                ? "MINERAO conçoit des systèmes de revêtement minéral spécialisés pour répondre à des exigences architecturales précises. Nos gammes Flex, Rock et Pool offrent une réponse adaptée à chaque contrainte technique."
                : "MINERAO designs specialized mineral coating systems for specific architectural requirements. Our Flex, Rock, and Pool ranges offer a tailored response to every technical constraint."}
            </p>
          </div>
        </div>
      </section>

      <section className="py-32 bg-white">
        <div className="container mx-auto px-12 lg:px-16">
          <div className="mb-24">
            <h2 className="text-[10px] tracking-[0.5em] uppercase text-stone-400 mb-6 font-bold">MINERAO SYSTEM SOLUTIONS</h2>
            <h3 className="text-5xl font-display uppercase tracking-tighter">
              {isFr ? "Intelligence des Surfaces." : "Surface Intelligence."}
            </h3>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
            {[
              { 
                name: "MINERAO FLEX", 
                subtitle: isFr ? "Sols & Murs Résidentiels" : "Residential Floors & Walls",
                desc: isFr 
                  ? "Système flexible conçu pour les intérieurs où l'esthétique et la continuité sont primordiales. Idéal pour les rénovations sur placo ou bois."
                  : "Flexible system designed for interiors where aesthetics and continuity are paramount. Ideal for renovations over drywall or wood.",
                usage: isFr ? "Usage Résidentiel" : "Residential Use"
              },
              { 
                name: "MINERAO ROCK", 
                subtitle: isFr ? "Zones à Fort Trafic" : "High Traffic Areas",
                desc: isFr 
                  ? "Système haute performance pour les environnements exigeants. Très haute résistance mécanique, idéal pour les restaurants, hôtels et magasins."
                  : "High-performance system for demanding environments. Very high mechanical resistance, suitable for restaurants, hotels, and retail.",
                usage: isFr ? "Commercial & Public" : "Commercial & Public"
              },
              { 
                name: "MINERAO POOL", 
                subtitle: isFr ? "Immersion Permanente" : "Permanent Immersion",
                desc: isFr 
                  ? "Développé spécifiquement pour les milieux immergés. Imperméable dans la masse, résistant aux traitements chimiques de l'eau."
                  : "System developed specifically for submerged environments. Waterproof in mass, resistant to chemical water treatments.",
                usage: isFr ? "Piscines & Spas" : "Pools & Spas"
              }
            ].map((sys, i) => (
              <div key={i} className="p-12 border border-stone-100 flex flex-col h-full hover:shadow-2xl transition-all duration-700 bg-stone-50 group">
                <h4 className="text-2xl font-display mb-2 group-hover:italic transition-all text-stone-900 font-bold">{sys.name}</h4>
                <p className="text-[10px] tracking-widest uppercase text-stone-400 mb-8 font-bold">{sys.subtitle}</p>
                <div className="h-[1px] w-12 bg-stone-200 mb-8 group-hover:w-full transition-all duration-700"></div>
                <p className="text-stone-500 text-sm font-light leading-relaxed mb-8 flex-grow">
                  {sys.desc}
                </p>
                <div className="text-[9px] tracking-[0.2em] uppercase font-bold text-stone-400 bg-white px-4 py-2 self-start border border-stone-100 shadow-sm">
                  {sys.usage}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Rest of page remains consistent with these new system names */}
      <section className="py-40 bg-stone-50 text-center">
        <div className="container mx-auto px-6">
          <h3 className="text-4xl font-display italic mb-12 font-bold">
            {isFr ? "Prêt à transformer votre espace ?" : "Ready to transform your space?"}
          </h3>
          <button onClick={() => onNavigate('contact')} className="px-12 py-5 bg-stone-900 text-white text-[11px] tracking-[0.3em] uppercase hover:bg-stone-800 transition-all shadow-xl font-bold">
            {isFr ? "Consulter nos experts" : "Consult our experts"}
          </button>
        </div>
      </section>
    </div>
  );
};

export default MicrocementPage;
