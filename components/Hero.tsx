import React from 'react';
import { Page } from '../types';

interface HeroProps {
  onNavigate: (page: Page) => void;
}

const Hero: React.FC<HeroProps> = ({ onNavigate }) => {
  const primaryImg = "/public/assets/images/hero/mineral-surface-hero.jpg";
  const fallbackImg = "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&q=80&w=1200";

  return (
    <section className="relative min-h-screen flex items-center pt-20">
      <div className="container mx-auto px-6 grid grid-cols-1 lg:grid-cols-2 gap-20 items-center">
        <div className="animate-fadeIn">
          <h2 className="text-[10px] tracking-[0.5em] uppercase text-stone-400 mb-6">MINERAO® Architectural Mineral Surfaces</h2>
          <h1 className="text-5xl md:text-7xl font-display leading-[1.1] text-stone-900 mb-8">
            Continuous <span className="italic">Mineral Surfaces</span> <br />
            for Contemporary Architecture.
          </h1>
          <p className="text-lg text-stone-600 max-w-lg mb-12 font-light leading-relaxed">
            MINERAO designs and manufactures advanced mineral coating systems that transform floors, walls, and spaces into seamless architectural surfaces. Inspired by raw materials and refined by technology, our systems combine performance, durability, and timeless aesthetics.
          </p>
          <div className="flex flex-wrap gap-6">
            <button 
              onClick={() => onNavigate('products')}
              className="px-10 py-4 bg-stone-900 text-white text-[11px] tracking-[0.2em] uppercase hover:bg-stone-800 transition-all transform hover:-translate-y-1"
            >
              Explore Systems
            </button>
            <button 
              onClick={() => onNavigate('inspiration')}
              className="px-10 py-4 border border-stone-200 text-stone-900 text-[11px] tracking-[0.2em] uppercase hover:border-stone-900 transition-all transform hover:-translate-y-1"
            >
              View Inspiration
            </button>
          </div>
          <div className="mt-12 flex gap-4 text-[9px] tracking-[0.3em] uppercase text-stone-400 font-medium">
            <span>Floors</span> <span className="text-stone-200">·</span> 
            <span>Walls</span> <span className="text-stone-200">·</span> 
            <span>Bathrooms</span> <span className="text-stone-200">·</span> 
            <span>Kitchens</span> <span className="text-stone-200">·</span> 
            <span>Outdoors</span> <span className="text-stone-200">·</span> 
            <span>Pools</span>
          </div>
        </div>

        <div className="relative group overflow-hidden">
          <div className="aspect-[4/5] overflow-hidden bg-stone-200 shadow-2xl">
            <img 
              src={primaryImg}
              onError={(e) => {
                e.currentTarget.src = fallbackImg;
                e.currentTarget.onerror = null;
              }}
              alt="Mineral Surface Detail" 
              className="w-full h-full object-cover transition-transform duration-1000 group-hover:scale-105"
            />
          </div>
          <div className="absolute inset-0 bg-stone-900/5 group-hover:bg-transparent transition-colors"></div>
        </div>
      </div>
      <div className="absolute top-0 right-0 w-1/3 h-full bg-stone-100 -z-10 hidden lg:block"></div>
    </section>
  );
};

export default Hero;