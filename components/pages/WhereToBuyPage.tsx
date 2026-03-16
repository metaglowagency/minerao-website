
import React from 'react';
// Added Language import
import { Language } from '../../types';

// Updated React.FC with lang prop
const WhereToBuyPage: React.FC<{ lang: Language }> = ({ lang }) => {
  const isFr = lang === 'fr';
  const regions = ["Morocco", "MENA Region", "Europe"];

  return (
    <div className="animate-fadeIn">
      <section className="pt-48 pb-20 bg-white border-b border-stone-100">
        <div className="container mx-auto px-6">
          <h2 className="text-[10px] tracking-[0.5em] uppercase text-stone-400 mb-6">
            {isFr ? 'Distribution & Partenaires' : 'Distribution & Partners'}
          </h2>
          <h1 className="text-6xl md:text-8xl font-display italic mb-8">
            {isFr ? 'Où Acheter.' : 'Where to Buy.'}
          </h1>
          <p className="text-stone-500 text-sm font-light leading-relaxed max-w-lg">
            {isFr 
              ? 'Les produits MINERAO sont disponibles via un réseau de distributeurs et d\'applicateurs certifiés.'
              : 'MINERAO products are available through a network of certified distributors and applicators.'}
          </p>
        </div>
      </section>

      <section className="py-24 container mx-auto px-6">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-24">
          <div className="space-y-16">
            <div>
              <h2 className="text-[12px] tracking-[0.3em] uppercase font-bold mb-8">
                {isFr ? 'Régions Actives' : 'Active Regions'}
              </h2>
              <div className="divide-y divide-stone-100">
                {regions.map((region, i) => (
                  <div key={i} className="py-8 flex justify-between items-center group cursor-pointer">
                    <div>
                      <h3 className="text-xl font-display group-hover:italic transition-all">{region}</h3>
                      <p className="text-xs text-stone-400 mt-1">
                        {isFr ? 'Distribution Directe & Réseau Certifié' : 'Direct Distribution & Certified Network'}
                      </p>
                    </div>
                    <button className="text-[9px] tracking-[0.2em] uppercase font-bold text-stone-300 group-hover:text-stone-900 transition-colors">
                      {isFr ? 'Trouver un Distributeur' : 'Find Distributor'}
                    </button>
                  </div>
                ))}
              </div>
            </div>
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              <div className="p-10 bg-stone-900 text-white">
                <h3 className="text-[11px] tracking-[0.3em] uppercase font-bold mb-4">
                  {isFr ? 'Devenir Partenaire' : 'Become a Partner'}
                </h3>
                <p className="text-xs text-stone-400 font-light leading-relaxed mb-8">
                  {isFr ? 'Rejoignez notre réseau professionnel en tant qu\'applicateur certifié ou distributeur.' : 'Join our professional network as a certified applicator or distributor.'}
                </p>
                <button className="text-[10px] tracking-widest uppercase font-bold border-b border-stone-500 pb-1 hover:text-stone-400">
                  {isFr ? 'Postuler Maintenant' : 'Apply Now'}
                </button>
              </div>
              <div className="p-10 bg-stone-50">
                <h3 className="text-[11px] tracking-[0.3em] uppercase font-bold mb-4">
                  {isFr ? 'Formation Certifiée' : 'Certified Training'}
                </h3>
                <p className="text-xs text-stone-500 font-light leading-relaxed mb-8">
                  {isFr ? 'Inscrivez-vous à nos ateliers techniques d\'application.' : 'Register for our technical application workshops.'}
                </p>
                <button className="text-[10px] tracking-widest uppercase font-bold border-b border-stone-900 pb-1">
                  {isFr ? 'Voir le Calendrier' : 'View Schedule'}
                </button>
              </div>
            </div>
          </div>

          <div className="h-[700px] bg-stone-100 relative overflow-hidden group">
            <div className="absolute inset-0 bg-stone-200 opacity-20 flex items-center justify-center">
               {/* Map graphic placeholder */}
               <svg className="w-64 h-64 text-stone-300" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="0.5" d="M3.055 11H5a2 2 0 012 2v1a2 2 0 002 2 2 2 0 012 2v2.945M8 3.935V5.5A2.5 2.5 0 0010.5 8h.5a2 2 0 012 2 2 2 0 104 0 2 2 0 012-2h1.064M15 20.488V18a2 2 0 012-2h3.064M21 12a9 9 0 11-18 0 9 9 0 0118 0z"/></svg>
            </div>
            <div className="absolute inset-0 flex items-center justify-center p-12 text-center">
               <div>
                 <p className="text-[10px] tracking-[0.5em] uppercase text-stone-400 mb-6">
                   {isFr ? 'Carte du Réseau Interactif' : 'Interactive Network Map'}
                 </p>
                 <button className="px-10 py-4 border border-stone-900 text-stone-900 text-[11px] tracking-[0.4em] uppercase hover:bg-stone-900 hover:text-white transition-all">
                   {isFr ? 'Localiser un Showroom' : 'Locate Showroom'}
                 </button>
               </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default WhereToBuyPage;
