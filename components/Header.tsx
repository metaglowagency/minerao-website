
import React from 'react';
import { Page, Language } from '../types';
import { translations } from '../translations';

interface HeaderProps {
  currentPage: Page;
  onNavigate: (page: Page) => void;
  scrolled: boolean;
  lang: Language;
  onLanguageChange: (l: Language) => void;
  onSearchClick: () => void;
}

const Header: React.FC<HeaderProps> = ({ currentPage, onNavigate, scrolled, lang, onLanguageChange, onSearchClick }) => {
  const t = translations[lang].nav;

  const NAV_ITEMS = [
    { label: t.microcement, id: 'microcement' as Page },
    { label: t.finishes, id: 'finishes' as Page },
    { label: t.inspiration, id: 'inspiration' as Page },
    { label: t.products, id: 'products' as Page },
    { label: t.pro, id: 'pro' as Page, hasSquare: true },
    { label: t.contact, id: 'contact' as Page },
  ];

  return (
    <header className={`fixed top-0 left-0 right-0 z-[100] transition-all duration-1000 ${scrolled ? 'bg-white/95 backdrop-blur-md shadow-sm py-4' : 'bg-transparent py-8'}`}>
      <div className="container mx-auto px-8 lg:px-16">
        {/* Top Utility Bar */}
        {!scrolled && (
          <div className="flex justify-end gap-12 text-[8.5px] tracking-[0.45em] uppercase text-stone-400 mb-8 transition-all duration-700 ease-in-out opacity-80">
            <button onClick={() => onNavigate('pro')} className="hover:text-stone-900 transition-colors whitespace-nowrap uppercase">{lang === 'fr' ? 'Fiches Techniques' : 'Technical Sheets'}</button>
            <div className="w-px h-3 bg-stone-200 self-center"></div>
            <button onClick={() => onNavigate('buy')} className="hover:text-stone-900 transition-colors whitespace-nowrap uppercase">{lang === 'fr' ? 'Trouver un Applicateur' : 'Find an Applicator'}</button>
          </div>
        )}

        {/* Main Navigation Bar */}
        <div className="flex items-center justify-between">
          {/* Logo Section */}
          <div 
            className="cursor-pointer group flex flex-col items-start transition-transform duration-500"
            onClick={() => onNavigate('home')}
          >
            <span className="text-2xl font-light tracking-[0.4em] text-stone-900 leading-none">MINERAO</span>
            <span className="text-[7.5px] tracking-[0.6em] text-stone-400 group-hover:text-stone-900 transition-colors uppercase mt-2 font-bold whitespace-nowrap">
              {lang === 'fr' ? 'Surfaces Minérales' : 'Mineral Surfaces'}
            </span>
          </div>

          {/* Navigation Links */}
          <nav className="hidden lg:flex items-center gap-8 xl:gap-14">
            {NAV_ITEMS.map((item) => (
              <button
                key={item.id}
                onClick={() => onNavigate(item.id)}
                className={`flex items-center gap-3 text-[10.5px] tracking-[0.35em] uppercase transition-all duration-500 hover:text-stone-900 relative group whitespace-nowrap ${currentPage === item.id ? 'text-stone-900 font-bold' : 'text-stone-400 font-medium'}`}
              >
                {item.hasSquare && (
                  <div className={`w-1.5 h-1.5 bg-stone-900 transition-transform duration-500 translate-y-[0.5px] ${currentPage === item.id ? 'scale-100' : 'scale-75 group-hover:scale-100 opacity-60 group-hover:opacity-100'}`}></div>
                )}
                {item.label}
                <span className={`absolute -bottom-2 left-0 h-[1.5px] bg-stone-900 transition-all duration-700 ${currentPage === item.id ? 'w-full' : 'w-0 group-hover:w-full'}`}></span>
              </button>
            ))}
          </nav>

          {/* Right Actions */}
          <div className="flex items-center gap-10">
            <button onClick={onSearchClick} className="text-stone-400 hover:text-stone-900 transition-all p-1 hover:scale-110">
              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.2" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"/></svg>
            </button>
            
            <div className="flex gap-4 text-[9px] font-bold tracking-[0.25em] items-center">
              <button 
                onClick={() => onLanguageChange('fr')}
                className={`transition-all py-1 ${lang === 'fr' ? 'text-stone-900 border-b border-stone-900' : 'text-stone-300 hover:text-stone-500'}`}
              >
                FR
              </button>
              <span className="text-stone-100 text-[8px]">/</span>
              <button 
                onClick={() => onLanguageChange('en')}
                className={`transition-all py-1 ${lang === 'en' ? 'text-stone-900 border-b border-stone-900' : 'text-stone-300 hover:text-stone-500'}`}
              >
                EN
              </button>
            </div>
          </div>
        </div>
      </div>
    </header>
  );
};

export default Header;
