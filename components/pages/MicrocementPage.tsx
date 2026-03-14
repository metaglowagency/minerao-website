import React from 'react';
import { Page } from '../../types';

interface Props {
  onNavigate: (p: Page) => void;
}

const MicrocementPage: React.FC<Props> = ({ onNavigate }) => {
  return (
    <div className="animate-fadeIn">
      {/* Hero Section */}
      <section className="pt-48 pb-32 bg-stone-50">
        <div className="container mx-auto px-6">
          <div className="max-w-4xl">
            <h1 className="text-6xl md:text-8xl font-display leading-tight text-stone-900 mb-12">
              System <br /><span className="italic">Solutions.</span>
            </h1>
            <p className="text-xl text-stone-600 font-light leading-relaxed max-w-2xl mb-12">
              MINERAO designs specialized mineral coating systems for specific architectural requirements.
            </p>
          </div>
        </div>
      </section>

      {/* Systems Overview */}
      <section className="py-32 bg-white">
        <div className="container mx-auto px-6">
          <div className="mb-20">
            <h2 className="text-[10px] tracking-[0.5em] uppercase text-stone-400 mb-6">MINERAO SYSTEM SOLUTIONS</h2>
            <h3 className="text-5xl font-display uppercase tracking-tighter">Surface Intelligence.</h3>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
            {[
              { 
                name: "MINERAL SYSTEM", 
                subtitle: "Aesthetic Continuity",
                desc: "Designed for interior walls and floors where aesthetics and continuity are essential. Natural mineral appearance, smooth to medium textures. Excellent adhesion.",
                usage: "Ideal for residential and commercial interiors"
              },
              { 
                name: "ROCK SYSTEM", 
                subtitle: "High Performance",
                desc: "High-performance system for demanding environments. Very high mechanical resistance, suitable for high traffic areas. Exterior and interior compatible.",
                usage: "Excellent durability for public spaces"
              },
              { 
                name: "POOL SYSTEM", 
                subtitle: "Permanent Immersion",
                desc: "System developed specifically for wet and submerged environments. Waterproof in mass, resistant to constant immersion. Seamless finishes that prevent blistering.",
                usage: "Swimming pools, Spas & Wellness"
              }
            ].map((sys, i) => (
              <div key={i} className="p-12 border border-stone-100 flex flex-col h-full hover:shadow-2xl transition-all bg-stone-50 group">
                <h4 className="text-2xl font-display mb-2 group-hover:italic transition-all text-stone-900">{sys.name}</h4>
                <p className="text-[10px] tracking-widest uppercase text-stone-400 mb-8 font-bold">{sys.subtitle}</p>
                <div className="h-[1px] w-12 bg-stone-200 mb-8 group-hover:w-full transition-all"></div>
                <p className="text-stone-500 text-sm font-light leading-relaxed mb-8 flex-grow">
                  {sys.desc}
                </p>
                <div className="text-[9px] tracking-[0.2em] uppercase font-bold text-stone-400 bg-white px-4 py-2 self-start border border-stone-100">
                  {sys.usage}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Why Choose Section */}
      <section className="py-32 bg-stone-900 text-white">
        <div className="container mx-auto px-6">
          <div className="max-w-3xl mb-24">
            <h2 className="text-[10px] tracking-[0.6em] uppercase text-stone-500 mb-8">Key Benefits</h2>
            <h3 className="text-5xl font-display leading-tight uppercase tracking-tight">Why Choose MINERAO.</h3>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-16">
            {[
              { title: "Seamless", desc: "Joint-free surfaces that define modern spaces." },
              { title: "High Resistance", desc: "Superior abrasion and impact resistance." },
              { title: "Waterproof", desc: "Non-porous systems perfect for wet areas." },
              { title: "UV Stable", desc: "Resistant to weather and intense sun exposure." },
              { title: "Easy Maintenance", desc: "Hygienic surfaces with simple cleaning protocols." },
              { title: "Fire Resistant", desc: "Natural mineral base for safety and peace of mind." },
              { title: "Underfloor Heating", desc: "Compatible with modern heating systems." },
              { title: "Thin Profile", desc: "Maximum performance with minimal thickness." }
            ].map((benefit, i) => (
              <div key={i} className="group cursor-default">
                <div className="w-8 h-[1px] bg-stone-700 mb-6 group-hover:w-full transition-all"></div>
                <h5 className="text-[11px] tracking-widest uppercase font-bold mb-4 text-stone-100">{benefit.title}</h5>
                <p className="text-stone-500 text-xs font-light leading-relaxed">{benefit.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Applications */}
      <section className="py-32 bg-white">
        <div className="container mx-auto px-6">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-24 items-center">
            <div>
               <h2 className="text-[10px] tracking-[0.5em] uppercase text-stone-400 mb-8">Applications</h2>
               <h3 className="text-4xl font-display mb-12">Where MINERAO Can Be Applied.</h3>
               <div className="grid grid-cols-2 gap-8 text-[11px] tracking-widest uppercase text-stone-900 font-bold">
                 <div className="flex items-center gap-3"><div className="w-1.5 h-1.5 bg-stone-200"></div> Floors & Walls</div>
                 <div className="flex items-center gap-3"><div className="w-1.5 h-1.5 bg-stone-200"></div> Bathrooms & Showers</div>
                 <div className="flex items-center gap-3"><div className="w-1.5 h-1.5 bg-stone-200"></div> Kitchens</div>
                 <div className="flex items-center gap-3"><div className="w-1.5 h-1.5 bg-stone-200"></div> Staircases</div>
                 <div className="flex items-center gap-3"><div className="w-1.5 h-1.5 bg-stone-200"></div> Terraces & Outdoor</div>
                 <div className="flex items-center gap-3"><div className="w-1.5 h-1.5 bg-stone-200"></div> Pools & Spas</div>
               </div>
               <p className="mt-12 text-sm text-stone-500 font-light leading-relaxed">
                 MINERAO systems can be applied over existing surfaces, reducing demolition and installation time while offering a total architectural transformation.
               </p>
            </div>
            <div className="aspect-[4/5] bg-stone-100 overflow-hidden">
               <img 
                 src="/assets/images/gallery/application-showcase.jpg" 
                 onError={(e) => {
                   e.currentTarget.src = "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&q=80&w=1200";
                   e.currentTarget.onerror = null;
                 }}
                 alt="Application detail" 
                 className="w-full h-full object-cover" 
               />
            </div>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-40 bg-stone-50 text-center">
        <div className="container mx-auto px-6">
          <h3 className="text-4xl font-display italic mb-12">Ready to transform your space?</h3>
          <button onClick={() => onNavigate('contact')} className="px-12 py-5 bg-stone-900 text-white text-[11px] tracking-[0.3em] uppercase hover:bg-stone-800 transition-all shadow-xl">
            Consult our experts
          </button>
        </div>
      </section>
    </div>
  );
};

export default MicrocementPage;