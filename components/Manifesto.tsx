import React from 'react';

const Manifesto: React.FC = () => {
  return (
    <section className="py-32 bg-white">
      <div className="container mx-auto px-6 max-w-4xl text-center">
        <h2 className="text-[10px] tracking-[0.5em] uppercase text-stone-400 mb-12">Our Philosophy</h2>
        <h3 className="text-4xl md:text-5xl font-display italic text-stone-900 mb-8 leading-tight">
          "Mineral surfaces with soul."
        </h3>
        <p className="text-lg text-stone-600 font-light max-w-3xl mx-auto leading-relaxed mb-12">
          At MINERAO, we believe materials shape how spaces are lived and experienced. 
          We work with mineral intelligence to create continuous surfaces that respect architecture, light, and movement.
        </p>
        
        <div className="grid grid-cols-1 md:grid-cols-3 gap-12 text-[10px] tracking-[0.3em] uppercase text-stone-500 font-bold mb-16">
          <div className="flex flex-col items-center">
            <div className="w-[1px] bg-stone-200 h-12 mb-6"></div>
            Visual Continuity
          </div>
          <div className="flex flex-col items-center">
            <div className="w-[1px] bg-stone-200 h-12 mb-6"></div>
            Material Authenticity
          </div>
          <div className="flex flex-col items-center">
            <div className="w-[1px] bg-stone-200 h-12 mb-6"></div>
            Long-term Performance
          </div>
        </div>

        <p className="text-sm text-stone-400 font-light italic">
          Designed for professionals who seek precision, beauty, and reliability.
        </p>
      </div>
    </section>
  );
};

export default Manifesto;