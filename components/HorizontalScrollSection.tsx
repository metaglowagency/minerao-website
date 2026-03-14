import React, { useRef, useEffect, useState } from 'react';

const PROJECTS = [
  {
    title: "Maison Minimal",
    location: "Casablanca",
    description: "Seamless white microcement across 300sqm of living space.",
    img: "/public/assets/images/projects/maison-minimal.jpg",
    fallback: "https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?auto=format&fit=crop&q=80&w=1600"
  },
  {
    title: "Azure Retreat",
    location: "Tangier",
    description: "Pool system integration with anti-slip mineral textures.",
    img: "/public/assets/images/projects/azure-retreat.jpg",
    fallback: "https://images.unsplash.com/photo-1512917774080-9991f1c4c750?auto=format&fit=crop&q=80&w=1600"
  },
  {
    title: "Concrete Concept Store",
    location: "Marrakech",
    description: "Industrial rock system for high-traffic retail environment.",
    img: "/public/assets/images/projects/concrete-store.jpg",
    fallback: "https://images.unsplash.com/photo-1556740734-7f9a2b7a0f4c?auto=format&fit=crop&q=80&w=1600"
  },
  {
    title: "The Wellness Suite",
    location: "Rabat",
    description: "Hygienic, waterproof surfaces for premium spa facilities.",
    img: "/public/assets/images/projects/wellness-suite.jpg",
    fallback: "https://images.unsplash.com/photo-1544161515-4ae6ce6db874?auto=format&fit=crop&q=80&w=1600"
  },
  {
    title: "Nordic Loft",
    location: "Casablanca",
    description: "Base-grain textures paired with natural wood architecture.",
    img: "/public/assets/images/projects/nordic-loft.jpg",
    fallback: "https://images.unsplash.com/photo-1493663284031-b7e3aefcae8e?auto=format&fit=crop&q=80&w=1600"
  }
];

const HorizontalScrollSection: React.FC = () => {
  const scrollRef = useRef<HTMLDivElement>(null);
  const triggerRef = useRef<HTMLDivElement>(null);
  const [translateX, setTranslateX] = useState(0);

  useEffect(() => {
    const handleScroll = () => {
      if (!triggerRef.current || !scrollRef.current) return;
      
      const offsetTop = triggerRef.current.offsetTop;
      const height = triggerRef.current.offsetHeight;
      const windowHeight = window.innerHeight;
      const scrollPos = window.scrollY;

      const start = offsetTop;
      const end = offsetTop + height - windowHeight;
      
      if (scrollPos < start) {
        setTranslateX(0);
      } else if (scrollPos > end) {
        setTranslateX(100);
      } else {
        const progress = ((scrollPos - start) / (end - start)) * 100;
        setTranslateX(progress);
      }
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <section 
      ref={triggerRef} 
      className="relative" 
      style={{ height: `${PROJECTS.length * 100}vh` }}
    >
      <div className="sticky top-0 h-screen w-full overflow-hidden bg-stone-900">
        <div 
          ref={scrollRef}
          className="flex h-full transition-transform duration-100 ease-out will-change-transform"
          style={{ 
            width: `${PROJECTS.length * 100}%`,
            transform: `translateX(-${(translateX / 100) * (1 - 1 / PROJECTS.length) * 100}%)`
          }}
        >
          {PROJECTS.map((project, idx) => (
            <div key={idx} className="relative h-full w-screen flex-shrink-0">
              <img 
                src={project.img} 
                onError={(e) => {
                  e.currentTarget.src = project.fallback;
                  e.currentTarget.onerror = null;
                }}
                alt={project.title} 
                className="absolute inset-0 h-full w-full object-cover opacity-60"
              />
              <div className="absolute inset-0 flex items-center justify-center p-6 md:p-24">
                <div className="max-w-4xl w-full text-white">
                  <div className="flex items-center gap-4 mb-6">
                    <span className="text-[10px] tracking-[0.5em] uppercase text-stone-400">Project {idx + 1}</span>
                    <div className="h-[1px] w-12 bg-stone-600"></div>
                    <span className="text-[10px] tracking-[0.5em] uppercase text-stone-400">{project.location}</span>
                  </div>
                  <h3 className="text-5xl md:text-8xl font-display italic mb-8 leading-tight">
                    {project.title}
                  </h3>
                  <p className="text-lg md:text-xl text-stone-300 font-light max-w-xl leading-relaxed">
                    {project.description}
                  </p>
                  <button className="mt-12 text-[11px] tracking-[0.4em] uppercase border-b border-white pb-2 hover:text-stone-300 hover:border-stone-300 transition-all">
                    View Case Study
                  </button>
                </div>
              </div>
              <div className="absolute bottom-12 right-12 text-[40px] font-display italic text-white/10 select-none">
                0{idx + 1}
              </div>
            </div>
          ))}
        </div>

        <div className="absolute bottom-12 left-12 right-12 h-[1px] bg-white/10">
          <div 
            className="h-full bg-white transition-all duration-100" 
            style={{ width: `${translateX}%` }}
          ></div>
        </div>
      </div>
    </section>
  );
};

export default HorizontalScrollSection;