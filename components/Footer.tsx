
import React from 'react';
import { Page } from '../types';

interface FooterProps {
  onNavigate: (p: Page) => void;
}

const Footer: React.FC<FooterProps> = ({ onNavigate }) => {
  return (
    <footer className="bg-stone-900 text-stone-400 pt-32 pb-12 border-t border-stone-800">
      <div className="container mx-auto px-6">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-16 mb-24">
          {/* Logo Column */}
          <div className="lg:col-span-2">
            <div className="mb-10">
              <span className="text-3xl font-light tracking-[0.2em] text-white">MINERAO®</span>
              <p className="text-[10px] tracking-[0.5em] mt-3 uppercase text-stone-500">Architectural Mineral Surfaces</p>
            </div>
            <p className="text-sm font-light max-w-sm mb-12 leading-relaxed text-stone-500">
              MINERAO designs and manufactures advanced mineral systems that define contemporary architectural spaces.
            </p>
            <div className="flex gap-8 text-[11px] tracking-widest uppercase font-bold">
              <a href="#" className="text-stone-400 hover:text-white transition-colors">Instagram</a>
              <a href="#" className="text-stone-400 hover:text-white transition-colors">LinkedIn</a>
            </div>
          </div>

          {/* Nav Links */}
          <div>
            <h5 className="text-[11px] tracking-widest uppercase text-white font-bold mb-10 border-b border-stone-800 pb-4">Solutions</h5>
            <ul className="space-y-4 text-xs tracking-widest uppercase font-medium">
              <li><button onClick={() => onNavigate('products')} className="hover:text-white transition-colors">Systems</button></li>
              <li><button onClick={() => onNavigate('microcement')} className="hover:text-white transition-colors">Microcement</button></li>
              <li><button onClick={() => onNavigate('finishes')} className="hover:text-white transition-colors">Finishes</button></li>
              <li><button onClick={() => onNavigate('inspiration')} className="hover:text-white transition-colors">Applications</button></li>
            </ul>
          </div>

          {/* Resources */}
          <div>
            <h5 className="text-[11px] tracking-widest uppercase text-white font-bold mb-10 border-b border-stone-800 pb-4">Resources</h5>
            <ul className="space-y-4 text-xs tracking-widest uppercase font-medium">
              <li><button onClick={() => onNavigate('pro')} className="hover:text-white transition-colors">Pro Area</button></li>
              <li><button onClick={() => onNavigate('inspiration')} className="hover:text-white transition-colors">Inspiration</button></li>
              <li><button onClick={() => onNavigate('buy')} className="hover:text-white transition-colors">Where to Buy</button></li>
              <li><button className="hover:text-white transition-colors">Partnerships</button></li>
            </ul>
          </div>

          {/* Contact Column */}
          <div>
            <h5 className="text-[11px] tracking-widest uppercase text-white font-bold mb-10 border-b border-stone-800 pb-4">Contact</h5>
            <div className="space-y-6 text-xs tracking-wider leading-relaxed">
              <p className="text-stone-400">Headquarters<br />Industrial Zone, Tangier</p>
              <p className="text-stone-400">hello@minerao.com<br />+212 5XX XX XX XX</p>
              <button onClick={() => onNavigate('contact')} className="text-white underline underline-offset-8 decoration-stone-700 hover:decoration-white transition-all uppercase text-[10px] font-bold">
                Get in touch
              </button>
            </div>
          </div>
        </div>

        <div className="pt-12 border-t border-stone-800/50 flex flex-col md:flex-row justify-between items-center gap-8 text-[9px] tracking-[0.3em] uppercase text-stone-600 font-bold">
          <p>© 2024 MINERAO® — ALL RIGHTS RESERVED.</p>
          <div className="flex gap-12">
            <a href="#" className="hover:text-stone-400 transition-colors">Legal Notice</a>
            <a href="#" className="hover:text-stone-400 transition-colors">Privacy Policy</a>
            <a href="#" className="hover:text-stone-400 transition-colors">Cookies</a>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
