
import React from 'react';
// Added Language import
import { Language } from '../../types';

// Updated React.FC with lang prop
const ContactPage: React.FC<{ lang: Language }> = ({ lang }) => {
  const isFr = lang === 'fr';
  return (
    <div className="animate-fadeIn">
      <section className="pt-48 pb-40 bg-white">
        <div className="container mx-auto px-6 grid grid-cols-1 lg:grid-cols-2 gap-32">
          <div>
            <h1 className="text-6xl md:text-8xl font-display italic mb-12">Contact.</h1>
            <div className="space-y-12">
              <div>
                <h4 className="text-[10px] tracking-[0.4em] uppercase text-stone-400 mb-4">MINERAO® Headquarters</h4>
                <p className="text-xl font-display text-stone-900">
                  {isFr ? 'Surfaces Minérales Architecturales' : 'Architectural Mineral Surfaces'}
                </p>
              </div>
              <div>
                <h4 className="text-[10px] tracking-[0.4em] uppercase text-stone-400 mb-4">Location</h4>
                <p className="text-xl font-light">{isFr ? 'Zone Industrielle, Tanger' : 'Industrial Zone, Tangier'}</p>
                <p className="text-xl font-light">{isFr ? 'Maroc' : 'Morocco'}</p>
              </div>
              <div>
                <h4 className="text-[10px] tracking-[0.4em] uppercase text-stone-400 mb-4">Direct Lines</h4>
                <p className="text-xl font-light">hello@minerao.com</p>
                <p className="text-xl font-light">+212 5XX XX XX XX</p>
              </div>
              <div className="pt-12">
                <h4 className="text-[10px] tracking-[0.4em] uppercase text-stone-400 mb-6">{isFr ? 'Horaires' : 'Hours'}</h4>
                <p className="text-xs tracking-widest uppercase font-bold text-stone-900">{isFr ? 'Lundi – Vendredi' : 'Monday – Friday'}</p>
                <p className="text-xs text-stone-400 mt-2">09:00 — 18:00 (GMT+1)</p>
              </div>
            </div>
          </div>

          <div>
            <form className="space-y-12" onSubmit={(e) => e.preventDefault()}>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
                <div className="border-b border-stone-200 py-4">
                  <label className="block text-[10px] tracking-widest uppercase text-stone-400 mb-4">
                    {isFr ? 'Nom Complet' : 'Full Name'}
                  </label>
                  <input type="text" className="w-full bg-transparent outline-none text-stone-900 font-light" placeholder={isFr ? 'Responsable Projet' : 'Project Lead'} />
                </div>
                <div className="border-b border-stone-200 py-4">
                  <label className="block text-[10px] tracking-widest uppercase text-stone-400 mb-4">
                    {isFr ? 'Adresse Email' : 'Email Address'}
                  </label>
                  <input type="email" className="w-full bg-transparent outline-none text-stone-900 font-light" placeholder="professional@email.com" />
                </div>
              </div>
              <div className="border-b border-stone-200 py-4">
                <label className="block text-[10px] tracking-widest uppercase text-stone-400 mb-4">
                  {isFr ? 'Catégorie de Demande' : 'Inquiry Category'}
                </label>
                <select className="w-full bg-transparent outline-none text-stone-900 font-light appearance-none">
                  <option>{isFr ? 'Spécification Architecturale' : 'Architectural Specification'}</option>
                  <option>{isFr ? 'Programme Applicateur Certifié' : 'Certified Applicator Program'}</option>
                  <option>{isFr ? 'Réseau de Distribution' : 'Distribution Network'}</option>
                  <option>{isFr ? 'Support Technique' : 'Technical Support'}</option>
                </select>
              </div>
              <div className="border-b border-stone-200 py-4">
                <label className="block text-[10px] tracking-widest uppercase text-stone-400 mb-4">
                  {isFr ? 'Résumé du Projet' : 'Project Brief'}
                </label>
                <textarea className="w-full bg-transparent outline-none text-stone-900 font-light min-h-[150px] resize-none" placeholder={isFr ? 'Décrivez votre vision architecturale...' : 'Describe your architectural vision...'}></textarea>
              </div>
              <button type="submit" className="w-full py-6 bg-stone-900 text-white text-[11px] tracking-[0.4em] uppercase hover:bg-stone-800 transition-all shadow-2xl">
                {isFr ? 'Envoyer la Demande' : 'Send Inquiry'}
              </button>
            </form>
          </div>
        </div>
      </section>
    </div>
  );
};

export default ContactPage;
