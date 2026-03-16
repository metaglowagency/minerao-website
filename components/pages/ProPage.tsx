
import React from 'react';
// Added Language import
import { Language } from '../../types';

// Updated React.FC with lang prop
const ProPage: React.FC<{ lang: Language }> = ({ lang }) => {
  const isFr = lang === 'fr';
  return (
    <div className="animate-fadeIn">
      <section className="pt-48 pb-32 bg-stone-900 text-white">
        <div className="container mx-auto px-6">
          <div className="max-w-4xl">
            <h2 className="text-[10px] tracking-[0.6em] uppercase text-stone-500 mb-8">
              {isFr ? 'Hub Professionnel' : 'Professional Hub'}
            </h2>
            <h1 className="text-6xl md:text-8xl font-display italic mb-12">
              {isFr ? <>Conçu pour <br />l'Industrie.</> : <>Built for the <br />Industry.</>}
            </h1>
            <p className="text-xl text-stone-400 font-light leading-relaxed max-w-2xl">
              {isFr 
                ? "Nous fournissons aux architectes, constructeurs et applicateurs spécialisés la base technique pour exécuter des surfaces minérales impeccables."
                : "We provide architects, builders, and specialist applicators with the technical foundation to execute flawless mineral surfaces."}
            </p>
          </div>
        </div>
      </section>

      <section className="py-32 container mx-auto px-6">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
          {[
            { title: isFr ? "Téléchargements" : "Downloads", items: ["Technical Sheets", "Maintenance Guides", "CAD & BIM Files", "Color Charts"] },
            { title: isFr ? "Services" : "Services", items: ["Project Estimations", "On-site Training", "Color Matching", "Certifications"] },
            { title: isFr ? "Support Direct" : "Direct Support", items: ["Technical Hotline", "Applicator Network", "Sample Requests"] }
          ].map((sec, i) => (
            <div key={i} className="border border-stone-100 p-12 hover:bg-stone-50 transition-colors">
              <h3 className="text-[12px] tracking-[0.3em] uppercase font-bold mb-10 pb-4 border-b border-stone-200">{sec.title}</h3>
              <ul className="space-y-6">
                {sec.items.map((item, idx) => (
                  <li key={idx} className="flex justify-between items-center group cursor-pointer">
                    <span className="text-sm text-stone-600 font-light">{item}</span>
                    <svg className="w-4 h-4 text-stone-300 group-hover:text-stone-900 transition-colors" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 16v1a2 2 0 002 2h12a2 2 0 002-2v-1m-4-4l-4 4m0 0l-4-4m4 4V4"/></svg>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </section>

      <section className="pb-40 container mx-auto px-6">
        <div className="bg-stone-100 p-20 text-center">
          <h3 className="text-3xl font-display mb-8">
            {isFr ? 'Prêt à rejoindre le réseau MINERAO ?' : 'Ready to join the MINERAO network?'}
          </h3>
          <p className="text-stone-500 mb-12 max-w-lg mx-auto font-light">
            {isFr 
              ? 'Accédez en avant-première aux nouveaux produits, aux formations techniques et au support projet prioritaire.'
              : 'Get early access to new products, technical training, and priority project support.'}
          </p>
          <button className="px-12 py-5 bg-stone-900 text-white text-[11px] tracking-[0.3em] uppercase hover:bg-stone-800 transition-all">
            {isFr ? 'Demander une Adhésion Pro' : 'Apply for Pro Membership'}
          </button>
        </div>
      </section>
    </div>
  );
};

export default ProPage;
