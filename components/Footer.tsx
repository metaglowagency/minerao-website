
import React from 'react';
import { Page, Language } from '../types';
import { translations } from '../translations';

interface FooterProps {
  onNavigate: (p: Page) => void;
  lang: Language;
}

const Footer: React.FC<FooterProps> = ({ onNavigate, lang }) => {
  const isFr = lang === 'fr';
  const t = translations[lang].nav;

  return (
    <footer className="bg-stone-950 text-stone-500 pt-48 pb-16">
      <div className="container mx-auto px-8 lg:px-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-16 lg:gap-24 mb-32">
          
          <div className="lg:col-span-5">
            <div className="mb-12">
              <span className="text-3xl font-light tracking-[0.3em] text-white">MINERAO®</span>
              <p className="text-[9px] tracking-[0.6em] mt-3 uppercase text-stone-600 font-bold">
                {isFr ? 'Surfaces Minérales Architecturales' : 'Architectural Mineral Surfaces'}
              </p>
            </div>
            <p className="text-sm font-light max-w-sm mb-12 leading-relaxed text-stone-600">
              {isFr 
                ? 'MINERAO conçoit et fabrique des systèmes minéraux avancés qui définissent les espaces architecturaux contemporains.' 
                : 'MINERAO designs and manufactures advanced mineral systems that define contemporary architectural spaces.'}
            </p>
            <div className="flex gap-10 text-[10px] tracking-[0.4em] uppercase font-bold">
              <a href="#" className="text-stone-500 hover:text-white transition-colors">Instagram</a>
              <a href="#" className="text-stone-500 hover:text-white transition-colors">LinkedIn</a>
            </div>
          </div>

          <div className="lg:col-span-2">
            <h5 className="text-[10px] tracking-[0.5em] uppercase text-stone-200 font-bold mb-10 border-b border-stone-900 pb-5">Solutions</h5>
            <ul className="space-y-5 text-[9px] tracking-[0.3em] uppercase font-bold">
              <li><button onClick={() => onNavigate('products')} className="hover:text-white transition-colors text-left">{t.products}</button></li>
              <li><button onClick={() => onNavigate('microcement')} className="hover:text-white transition-colors text-left">{t.microcement}</button></li>
              <li><button onClick={() => onNavigate('finishes')} className="hover:text-white transition-colors text-left">{t.finishes}</button></li>
              <li><button onClick={() => onNavigate('inspiration')} className="hover:text-white transition-colors text-left">{isFr ? 'Applications' : 'Applications'}</button></li>
            </ul>
          </div>

          <div className="lg:col-span-2">
            <h5 className="text-[10px] tracking-[0.5em] uppercase text-stone-200 font-bold mb-10 border-b border-stone-900 pb-5">Resources</h5>
            <ul className="space-y-5 text-[9px] tracking-[0.3em] uppercase font-bold">
              <li><button onClick={() => onNavigate('pro')} className="hover:text-white transition-colors text-left">{t.pro}</button></li>
              <li><button onClick={() => onNavigate('inspiration')} className="hover:text-white transition-colors text-left">Inspiration</button></li>
              <li><button onClick={() => onNavigate('buy')} className="hover:text-white transition-colors text-left">{t.buy}</button></li>
              <li><button className="hover:text-white transition-colors text-left">{isFr ? 'Partenariats' : 'Partnerships'}</button></li>
            </ul>
          </div>

          <div className="lg:col-span-3">
            <h5 className="text-[10px] tracking-[0.5em] uppercase text-stone-200 font-bold mb-10 border-b border-stone-900 pb-5">Contact</h5>
            <div className="space-y-8 text-[10px] tracking-wider leading-relaxed uppercase">
              <p className="text-stone-600 font-bold leading-loose">{isFr ? 'Siège Social' : 'Headquarters'}<br /><span className="text-stone-500 font-medium">Industrial Zone, Tangier</span></p>
              <p className="text-stone-600 font-bold leading-loose">hello@minerao.com<br /><span className="text-stone-500 font-medium">+212 5XX XX XX XX</span></p>
              <button onClick={() => onNavigate('contact')} className="text-white underline underline-offset-[12px] decoration-stone-800 hover:decoration-stone-500 transition-all uppercase text-[9px] tracking-[0.4em] font-bold">
                {isFr ? 'NOUS CONTACTER' : 'GET IN TOUCH'}
              </button>
            </div>
          </div>
        </div>

        <div className="pt-16 border-t border-stone-900 flex flex-col lg:flex-row justify-between items-center gap-10 text-[8px] tracking-[0.5em] uppercase text-stone-700 font-bold">
          <p>© 2024 MINERAO® — {isFr ? 'TOUS DROITS RÉSERVÉS' : 'ALL RIGHTS RESERVED'}.</p>
          <div className="flex gap-12 flex-wrap justify-center">
            <a href="#" className="hover:text-stone-400 transition-colors">{isFr ? 'Mention Légales' : 'Legal Notice'}</a>
            <a href="#" className="hover:text-stone-400 transition-colors">{isFr ? 'Confidentialité' : 'Privacy Policy'}</a>
            <a href="#" className="hover:text-stone-400 transition-colors">Cookies</a>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
