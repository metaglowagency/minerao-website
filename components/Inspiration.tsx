
import React, { useState } from 'react';
import { Language } from '../types';

interface Props {
  limit?: number;
  lang: Language;
}

const FILTERS = ['All', 'Residential', 'Hospitality', 'Retail', 'Wellness'];

const PROJECTS = [
  { title: 'The Sand Villa', cat: 'Residential', img: 'images/gallery/project-1.jpg', fallback: 'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&q=80&w=800' },
  { title: 'Azure Wellness Spa', cat: 'Wellness', img: 'images/gallery/project-2.jpg', fallback: 'https://images.unsplash.com/photo-1544161515-4ae6ce6db874?auto=format&fit=crop&q=80&w=800' },
  { title: 'Urban Loft 42', cat: 'Residential', img: 'images/gallery/project-3.jpg', fallback: 'https://images.unsplash.com/photo-1493663284031-b7e3aefcae8e?auto=format&fit=crop&q=80&w=800' },
  { title: 'Maison Noir Concept', cat: 'Retail', img: 'images/gallery/project-4.jpg', fallback: 'https://images.unsplash.com/photo-1556740734-7f9a2b7a0f4c?auto=format&fit=crop&q=80&w=800' },
  { title: 'Horizon Hotel', cat: 'Hospitality', img: 'images/gallery/project-5.jpg', fallback: 'https://images.unsplash.com/photo-1512917774080-9991f1c4c750?auto=format&fit=crop&q=80&w=1600' },
  { title: 'Stone Kitchen', cat: 'Residential', img: 'images/gallery/project-6.jpg', fallback: 'https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?auto=format&fit=crop&q=80&w=800' },
];

const Inspiration: React.FC<Props> = ({ limit, lang }) => {
  const [activeFilter, setActiveFilter] = useState('All');
  const isFr = lang === 'fr';

  const allProjects = activeFilter === 'All' 
    ? PROJECTS 
    : PROJECTS.filter(p => p.cat === activeFilter);
  
  const items = limit ? allProjects.slice(0, limit) : allProjects;

  return (
    <section className="py-32 bg-stone-50">
      <div className="container mx-auto px-6">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-8 mb-20">
          <div>
            <h2 className="text-[10px] tracking-[0.5em] uppercase text-stone-400 mb-4 font-bold">Inspiration</h2>
            <h3 className="text-5xl font-display">
              {isFr ? 'Imaginez votre projet.' : 'Imagine your project.'}
            </h3>
          </div>
          
          <div className="flex flex-wrap gap-8">
            {FILTERS.map((f) => (
              <button
                key={f}
                onClick={() => setActiveFilter(f)}
                className={`text-[10px] tracking-widest uppercase transition-all pb-2 border-b-2 ${activeFilter === f ? 'border-stone-900 text-stone-900 font-bold' : 'border-transparent text-stone-400 hover:text-stone-600'}`}
              >
                {f}
              </button>
            ))}
          </div>
        </div>

        <div className="columns-1 md:columns-2 lg:columns-3 gap-8 space-y-8">
          {items.map((p, i) => (
            <div key={i} className="break-inside-avoid group cursor-pointer relative overflow-hidden bg-stone-200">
              <img 
                src={p.img} 
                onError={(e) => {
                  e.currentTarget.src = p.fallback;
                  e.currentTarget.onerror = null;
                }}
                alt={p.title} 
                className="w-full grayscale group-hover:grayscale-0 transition-all duration-1000"
              />
              <div className="absolute inset-0 bg-stone-900/40 opacity-0 group-hover:opacity-100 transition-opacity p-10 flex flex-col justify-end text-white">
                <span className="text-[10px] tracking-widest uppercase mb-2 text-stone-300">{p.cat}</span>
                <h4 className="text-2xl font-display mb-4">{p.title}</h4>
                <div className="w-10 h-[1px] bg-white transition-all group-hover:w-full"></div>
              </div>
            </div>
          ))}
        </div>

        {!limit && (
          <div className="mt-24 text-center">
            <button className="text-[11px] tracking-[0.3em] uppercase border border-stone-200 px-12 py-5 hover:border-stone-900 hover:bg-stone-900 hover:text-white transition-all font-bold">
              {isFr ? 'Charger plus de projets' : 'Load More Projects'}
            </button>
          </div>
        )}
      </div>
    </section>
  );
};

export default Inspiration;
