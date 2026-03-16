
import React, { useState, useRef } from 'react';
import { Language } from '../types';

interface Props {
  lang: Language;
}

const ComparisonSlider: React.FC<Props> = ({ lang }) => {
  const [position, setPosition] = useState(50);
  const containerRef = useRef<HTMLDivElement>(null);
  const isFr = lang === 'fr';

  const handleMove = (e: React.MouseEvent | React.TouchEvent) => {
    if (!containerRef.current) return;
    const rect = containerRef.current.getBoundingClientRect();
    const x = 'touches' in e ? e.touches[0].clientX : e.clientX;
    const newPos = ((x - rect.left) / rect.width) * 100;
    setPosition(Math.min(Math.max(newPos, 0), 100));
  };

  return (
    <section className="py-48 bg-stone-900 overflow-hidden">
      <div className="container mx-auto px-12 lg:px-16">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-20 items-center">
          <div className="lg:col-span-4 text-white">
            <h2 className="text-[10px] tracking-[0.6em] uppercase text-stone-500 mb-8 font-bold">
              {isFr ? 'L\'Impact Architectural' : 'Architectural Impact'}
            </h2>
            <h3 className="text-4xl md:text-5xl font-display mb-10 leading-tight italic">
              {isFr ? 'Transformez le Brut en Précieux.' : 'Transform Raw into Precious.'}
            </h3>
            <p className="text-stone-400 font-light leading-relaxed mb-12">
              {isFr 
                ? 'Visualisez la transition entre un support brut et la finition continue MINERAO. Une harmonie parfaite entre force structurelle et élégance visuelle.'
                : 'Visualize the transition from a raw substrate to the continuous MINERAO finish. A perfect harmony between structural strength and visual elegance.'}
            </p>
            <div className="flex gap-10 text-[9px] tracking-[0.4em] uppercase text-stone-500 font-bold">
              <div className="flex items-center gap-4">
                <div className="w-1.5 h-1.5 bg-white/20"></div>
                {isFr ? 'Avant' : 'Before'}
              </div>
              <div className="flex items-center gap-4">
                <div className="w-1.5 h-1.5 bg-white"></div>
                {isFr ? 'Après' : 'After'}
              </div>
            </div>
          </div>

          <div className="lg:col-start-6 lg:col-span-7 relative group cursor-ew-resize select-none"
               ref={containerRef}
               onMouseMove={handleMove}
               onTouchMove={handleMove}>
            <div className="relative aspect-[16/10] overflow-hidden shadow-2xl">
              {/* After Image */}
              <img 
                src="https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?auto=format&fit=crop&q=80&w=1600" 
                className="absolute inset-0 w-full h-full object-cover"
                alt="After Minerao"
              />
              <div className="absolute top-8 right-8 bg-black/40 backdrop-blur-md px-4 py-2 text-[8px] tracking-[0.4em] uppercase text-white font-bold z-10">
                MINERAO FINISH
              </div>

              {/* Before Image */}
              <div 
                className="absolute inset-0 w-full h-full overflow-hidden"
                style={{ width: `${position}%` }}
              >
                <img 
                  src="https://images.unsplash.com/photo-1541888941259-7b9d9ef9962a?auto=format&fit=crop&q=80&w=1600" 
                  className="absolute inset-0 w-[100vw] lg:w-[calc(100vw*0.58)] h-full object-cover grayscale brightness-75"
                  style={{ width: containerRef.current?.offsetWidth }}
                  alt="Before Minerao"
                />
                <div className="absolute top-8 left-8 bg-white/10 backdrop-blur-md px-4 py-2 text-[8px] tracking-[0.4em] uppercase text-white font-bold">
                  RAW CONCRETE
                </div>
              </div>

              {/* Slider Handle */}
              <div 
                className="absolute inset-y-0 w-[1px] bg-white/50 z-20 pointer-events-none"
                style={{ left: `${position}%` }}
              >
                <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-12 h-12 bg-white/10 backdrop-blur-xl border border-white/20 rounded-full flex items-center justify-center">
                  <div className="flex gap-1.5">
                    <div className="w-1 h-1 bg-white rounded-full"></div>
                    <div className="w-1 h-1 bg-white rounded-full"></div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default ComparisonSlider;
