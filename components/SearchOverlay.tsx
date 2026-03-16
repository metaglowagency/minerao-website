
import React, { useEffect, useState } from 'react';
// Added Language import
import { Language } from '../types';

interface SearchOverlayProps {
  onClose: () => void;
  lang: Language; // Added lang to SearchOverlayProps
}

// Updated destructuring to include lang
const SearchOverlay: React.FC<SearchOverlayProps> = ({ onClose, lang }) => {
  const [query, setQuery] = useState('');
  const isFr = lang === 'fr';

  useEffect(() => {
    const handleEsc = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleEsc);
    return () => window.removeEventListener('keydown', handleEsc);
  }, [onClose]);

  return (
    <div className="fixed inset-0 z-[100] bg-white/95 backdrop-blur-md p-10 flex flex-col items-center justify-center animate-fadeIn">
      <button 
        onClick={onClose}
        className="absolute top-10 right-10 text-stone-400 hover:text-stone-900 transition-colors"
      >
        <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" d="M6 18L18 6M6 6l12 12"/></svg>
      </button>

      <div className="w-full max-w-4xl">
        <p className="text-[10px] tracking-[0.5em] uppercase text-stone-400 text-center mb-8">
          {isFr ? 'Tapez pour rechercher' : 'Type to search'}
        </p>
        <input 
          autoFocus
          type="text" 
          placeholder={isFr ? "Systèmes micro-béton, finitions, couleurs..." : "Microcement systems, finishes, colors..."}
          className="w-full bg-transparent border-b-2 border-stone-100 py-6 text-3xl md:text-5xl font-light text-stone-900 placeholder:text-stone-200 outline-none focus:border-stone-900 transition-all text-center"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
        />
        
        {query && (
          <div className="mt-16 grid grid-cols-1 md:grid-cols-2 gap-12 animate-fadeIn">
            <div>
              <h4 className="text-[10px] tracking-widest uppercase font-bold text-stone-400 mb-6 pb-2 border-b border-stone-100">
                {isFr ? 'Systèmes Suggérés' : 'Suggested Systems'}
              </h4>
              <ul className="space-y-4">
                <li className="flex justify-between hover:text-stone-900 cursor-pointer"><span>MINERAL Base</span> <span className="text-[10px] uppercase text-stone-300">System</span></li>
                <li className="flex justify-between hover:text-stone-900 cursor-pointer"><span>ROCK High Traffic</span> <span className="text-[10px] uppercase text-stone-300">System</span></li>
              </ul>
            </div>
            <div>
              <h4 className="text-[10px] tracking-widest uppercase font-bold text-stone-400 mb-6 pb-2 border-b border-stone-100">
                {isFr ? 'Couleurs & Finitions' : 'Colors & Finishes'}
              </h4>
              <ul className="space-y-4">
                <li className="flex justify-between hover:text-stone-900 cursor-pointer"><span>Arctic Gray</span> <span className="text-[10px] uppercase text-stone-300">Pigment</span></li>
                <li className="flex justify-between hover:text-stone-900 cursor-pointer"><span>Desert Sand</span> <span className="text-[10px] uppercase text-stone-300">Pigment</span></li>
              </ul>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default SearchOverlay;
