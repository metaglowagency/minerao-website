
import React from 'react';
import { Page, Language } from '../types';

const ROLES = [
  { title: 'Architects & Interior Designers', frTitle: 'Architectes & Designers', desc: 'Technical Data Sheets (TDS), system specifications, and CAD/BIM resources.' },
  { title: 'Builders & Developers', frTitle: 'Constructeurs & Promoteurs', desc: 'Project estimation data, performance certifications, and reliability guarantees.' },
  { title: 'Certified Applicators', frTitle: 'Applicateurs Certifiés', desc: 'Detailed application guides, system training videos, and professional tool support.' }
];

const ProArea: React.FC<{ lang: Language, onNavigate: (p: Page) => void }> = ({ lang, onNavigate }) => {
  const isFr = lang === 'fr';
  return (
    <section className="py-32 bg-stone-50">
      <div className="container mx-auto px-6">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-24 items-center">
          <div>
            <h2 className="text-[10px] tracking-[0.5em] uppercase text-stone-400 mb-8 font-bold">
              {isFr ? 'Hub Professionnel' : 'Professional Hub'}
            </h2>
            <h3 className="text-5xl font-display mb-10 leading-tight">MINERAO PRO.</h3>
            <p className="text-stone-600 text-lg font-light leading-relaxed mb-12 max-w-lg">
              {isFr 
                ? "MINERAO est développé spécifiquement pour l'industrie professionnelle. Notre Espace Pro fournit la base technique pour l'exécution de surfaces minérales précises."
                : "MINERAO is developed specifically for the professional industry. Our Pro Area provides the technical backbone for executing precise mineral surfaces."}
            </p>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-x-8 gap-y-4 text-[10px] tracking-widest uppercase text-stone-500 font-bold mb-12">
              <div className="flex items-center gap-3">
                <div className="w-1.5 h-1.5 bg-stone-900"></div>
                {isFr ? 'Fiches Techniques' : 'Technical Data Sheets'}
              </div>
              <div className="flex items-center gap-3">
                <div className="w-1.5 h-1.5 bg-stone-900"></div>
                {isFr ? 'Spécifications Systèmes' : 'System Specifications'}
              </div>
              <div className="flex items-center gap-3">
                <div className="w-1.5 h-1.5 bg-stone-900"></div>
                {isFr ? "Guides d'Application" : 'Application Guides'}
              </div>
              <div className="flex items-center gap-3">
                <div className="w-1.5 h-1.5 bg-stone-900"></div>
                {isFr ? 'Données de Performance' : 'Performance Data'}
              </div>
              <div className="flex items-center gap-3">
                <div className="w-1.5 h-1.5 bg-stone-900"></div>
                {isFr ? 'Certifications' : 'Certifications'}
              </div>
            </div>
            <button 
              onClick={() => onNavigate('pro')}
              className="px-12 py-5 bg-stone-900 text-white text-[11px] tracking-[0.3em] uppercase hover:bg-stone-800 transition-all shadow-xl font-bold"
            >
              {isFr ? 'Entrer dans l\'Espace Pro' : 'Enter Pro Area'}
            </button>
          </div>

          <div className="space-y-6">
            {ROLES.map((role, i) => (
              <div 
                key={i} 
                onClick={() => onNavigate('pro')}
                className="bg-white p-12 hover:shadow-2xl transition-all group cursor-pointer border border-stone-100"
              >
                <div className="flex justify-between items-start mb-6">
                  <h4 className="text-[13px] tracking-[0.2em] uppercase font-bold text-stone-900">{isFr ? role.frTitle : role.title}</h4>
                  <svg className="w-5 h-5 text-stone-200 group-hover:text-stone-900 group-hover:translate-x-1 transition-all" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M17 8l4 4m0 0l-4 4m4-4H3"/></svg>
                </div>
                <p className="text-stone-500 text-sm font-light leading-relaxed">{role.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default ProArea;
