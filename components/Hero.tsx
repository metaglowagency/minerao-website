
import React, { useEffect, useState, useRef } from 'react';
import { Page, Language } from '../types';
import { translations } from '../translations';

interface HeroProps {
  onNavigate: (page: Page) => void;
  lang: Language;
}

const Hero: React.FC<HeroProps> = ({ onNavigate, lang }) => {
  const t = translations[lang].hero;
  const [isLoaded, setIsLoaded] = useState(false);
  const [mousePos, setMousePos] = useState({ x: 0, y: 0 });
  const sectionRef = useRef<HTMLElement>(null);
  
  const primaryImg = "./images/hero/mineral-surface-hero.jpg";
  const fallbackImg = "https://images.unsplash.com/photo-1615874959474-d609969a20ed?auto=format&fit=crop&q=80&w=1600";

  useEffect(() => {
    setIsLoaded(true);
    const handleMouseMove = (e: MouseEvent) => {
      if (!sectionRef.current) return;
      const { clientX, clientY } = e;
      const { innerWidth, innerHeight } = window;
      const x = (clientX / innerWidth - 0.5) * 20;
      const y = (clientY / innerHeight - 0.5) * 20;
      setMousePos({ x, y });
    };
    window.addEventListener('mousemove', handleMouseMove);
    return () => window.removeEventListener('mousemove', handleMouseMove);
  }, []);

  return (
    <section ref={sectionRef} className="relative min-h-screen flex items-center overflow-hidden bg-stone-50">
      {/* Background Decorative Element */}
      <div 
        className="absolute top-0 right-0 w-1/3 h-full bg-stone-100/30 -z-10 transform skew-x-[-10deg] transition-transform duration-700 ease-out"
        style={{ transform: `skewX(-10deg) translate(${mousePos.x * -0.5}px, ${mousePos.y * -0.5}px)` }}
      ></div>
      
      <div className="container mx-auto px-8 lg:px-16 grid grid-cols-1 lg:grid-cols-12 gap-16 lg:gap-8 items-center pt-56 pb-24 lg:pt-48 lg:pb-32">
        
        {/* Left Column: Content */}
        <div 
          className={`lg:col-span-5 z-10 transition-all duration-1000 transform ${isLoaded ? 'translate-y-0 opacity-100' : 'translate-y-10 opacity-0'}`}
          style={{ transform: `translate(${mousePos.x * 0.2}px, ${mousePos.y * 0.2}px)` }}
        >
          <div className="inline-block py-2 px-5 border border-stone-200 mb-10">
            <h2 className="text-[9.5px] tracking-[0.55em] uppercase text-stone-500 font-bold whitespace-nowrap leading-none">
              {t.tag}
            </h2>
          </div>
          
          <h1 className="text-5xl md:text-7xl lg:text-[5.5rem] font-display leading-[1.05] text-stone-900 mb-10 tracking-tight">
            {lang === 'fr' ? (
              <>Surfaces <br /><span className="italic text-stone-400">Minérales.</span></>
            ) : (
              <>Continuous <br /><span className="italic text-stone-400">Surfaces.</span></>
            )}
          </h1>
          
          <p className="text-base md:text-lg text-stone-600 max-w-sm mb-14 font-light leading-relaxed">
            {t.desc}
          </p>
          
          <div className="flex flex-col sm:flex-row gap-6">
            <button 
              onClick={() => onNavigate('products')}
              className="group relative px-12 py-5 bg-stone-900 text-white text-[10px] tracking-[0.45em] uppercase transition-all overflow-hidden font-bold"
            >
              <span className="relative z-10">{t.cta_explore}</span>
              <div className="absolute inset-0 bg-stone-800 transform scale-x-0 group-hover:scale-x-100 transition-transform origin-left duration-500"></div>
            </button>
            <button 
              onClick={() => onNavigate('inspiration')}
              className="px-12 py-5 border border-stone-200 text-stone-900 text-[10px] tracking-[0.45em] uppercase hover:bg-stone-50 transition-all font-bold"
            >
              {t.cta_inspire}
            </button>
          </div>
        </div>

        {/* Right Column: Main Image with Parallax */}
        <div className={`lg:col-start-7 lg:col-span-6 relative group transition-all duration-[1200ms] delay-300 transform ${isLoaded ? 'translate-x-0 opacity-100' : 'translate-x-20 opacity-0'}`}>
          <div 
            className="relative aspect-[4/5] lg:aspect-[3.2/4] max-h-[75vh] overflow-hidden shadow-[0_60px_100px_-20px_rgba(0,0,0,0.1)] bg-stone-200 transition-transform duration-500 ease-out"
            style={{ transform: `translate(${mousePos.x * -0.3}px, ${mousePos.y * -0.3}px)` }}
          >
            <img 
              src={primaryImg}
              onError={(e) => {
                e.currentTarget.src = fallbackImg;
                e.currentTarget.onerror = null;
              }}
              alt="MINERAO Premium Surface" 
              className="w-full h-full object-cover transition-transform duration-[4000ms] ease-out group-hover:scale-105"
            />
            <div className="absolute inset-0 bg-stone-900/5 group-hover:bg-transparent transition-colors duration-1000"></div>
          </div>
          
          <div 
            className="absolute -bottom-10 -left-10 lg:-left-20 bg-white p-12 shadow-2xl hidden md:block max-w-xs border border-stone-50 z-20 transition-transform duration-500 ease-out"
            style={{ transform: `translate(${mousePos.x * 0.4}px, ${mousePos.y * 0.4}px)` }}
          >
            <p className="text-[9px] tracking-[0.6em] uppercase text-stone-400 mb-4 font-bold">Concept Vision</p>
            <p className="text-lg font-display italic text-stone-900 leading-relaxed">
              {lang === 'fr' 
                ? "Une fusion entre architecture et matérialité." 
                : "A fusion between architecture and materiality."}
            </p>
          </div>

          <div className="absolute top-20 -right-8 lg:-right-12 hidden xl:block">
            <div className="flex flex-col items-center gap-8">
               <div className="w-[1px] h-40 bg-stone-200"></div>
               <span className="text-[10px] tracking-[0.7em] uppercase text-stone-300 vertical-text py-6 font-bold">COLLECTION 01</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
