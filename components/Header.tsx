
import React, { useState } from 'react';
import { Page, NavItem } from '../types';

interface HeaderProps {
  currentPage: Page;
  onNavigate: (page: Page) => void;
  scrolled: boolean;
  onSearchClick: () => void;
}

const NAV_ITEMS: NavItem[] = [
  { 
    label: 'Microciment', 
    id: 'microcement',
    subItems: [
      {
        title: 'Information',
        items: [
          { label: 'What is microcement?', href: '#' },
          { label: 'Maintenance', href: '#' },
          { label: 'Systems (Mineral/Rock)', href: '#' }
        ]
      },
      {
        title: 'Applications',
        items: [
          { label: 'Floors & Walls', href: '#' },
          { label: 'Bathrooms', href: '#' },
          { label: 'Pools & Outdoors', href: '#' }
        ]
      }
    ]
  },
  { label: 'Finishes', id: 'finishes' },
  { label: 'Spaces', id: 'inspiration' },
  { label: 'Products', id: 'products' },
  { label: 'Pro Area', id: 'pro' },
  { label: 'Contact', id: 'contact' },
];

const Header: React.FC<HeaderProps> = ({ currentPage, onNavigate, scrolled, onSearchClick }) => {
  const [activeMega, setActiveMega] = useState<string | null>(null);

  return (
    <header className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${scrolled ? 'bg-white/95 backdrop-blur-sm shadow-sm py-4' : 'bg-transparent py-8'}`}>
      <div className="container mx-auto px-6">
        {/* Top Utility */}
        {!scrolled && (
          <div className="flex justify-end gap-6 text-[10px] tracking-widest uppercase text-stone-400 mb-4 transition-opacity">
            <a href="#" className="hover:text-stone-900 transition-colors">Technical Sheets</a>
            <a href="#" className="hover:text-stone-900 transition-colors">Pro Area</a>
            <a href="#" className="hover:text-stone-900 transition-colors">Find an Applicator</a>
          </div>
        )}

        <div className="flex items-center justify-between">
          {/* Logo */}
          <div 
            className="cursor-pointer group flex flex-col"
            onClick={() => onNavigate('home')}
          >
            <span className="text-2xl font-light tracking-[0.2em] text-stone-900">MINERAO</span>
            <span className="text-[8px] tracking-[0.4em] text-stone-400 group-hover:text-stone-900 transition-colors uppercase">Mineral Surfaces</span>
          </div>

          {/* Navigation */}
          <nav className="hidden lg:flex items-center gap-10">
            {NAV_ITEMS.map((item) => (
              <div 
                key={item.id}
                className="relative"
                onMouseEnter={() => setActiveMega(item.id)}
                onMouseLeave={() => setActiveMega(null)}
              >
                <button
                  onClick={() => onNavigate(item.id)}
                  className={`text-[11px] tracking-widest uppercase transition-colors hover:text-stone-900 ${currentPage === item.id ? 'text-stone-900 font-medium' : 'text-stone-500'}`}
                >
                  {item.label}
                </button>

                {/* Mega Menu Overlay */}
                {item.subItems && activeMega === item.id && (
                  <div className="absolute top-full left-1/2 -translate-x-1/2 pt-6 w-[500px]">
                    <div className="bg-white p-10 shadow-2xl border border-stone-100 flex gap-12 animate-fadeIn">
                      {item.subItems.map((col, idx) => (
                        <div key={idx} className="flex-1">
                          <h4 className="text-[10px] tracking-widest uppercase font-semibold text-stone-900 mb-6 border-b border-stone-100 pb-2">
                            {col.title}
                          </h4>
                          <ul className="space-y-4">
                            {col.items.map((link, lIdx) => (
                              <li key={lIdx}>
                                <a href={link.href} className="text-sm text-stone-500 hover:text-stone-900 transition-colors block">
                                  {link.label}
                                </a>
                              </li>
                            ))}
                          </ul>
                        </div>
                      ))}
                    </div>
                  </div>
                )}
              </div>
            ))}
          </nav>

          {/* Actions */}
          <div className="flex items-center gap-6">
            <button onClick={onSearchClick} className="text-stone-500 hover:text-stone-900 transition-colors">
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"/></svg>
            </button>
            <div className="h-4 w-[1px] bg-stone-200 hidden md:block"></div>
            <div className="flex gap-3 text-[10px] font-medium text-stone-400">
              <button className="hover:text-stone-900 transition-colors">FR</button>
              <button className="hover:text-stone-900 transition-colors">EN</button>
            </div>
            <button 
              onClick={() => onNavigate('pro')}
              className="hidden md:block bg-stone-900 text-white text-[10px] tracking-[0.2em] px-6 py-3 hover:bg-stone-800 transition-all uppercase"
            >
              Pro Area
            </button>
          </div>
        </div>
      </div>
    </header>
  );
};

export default Header;
