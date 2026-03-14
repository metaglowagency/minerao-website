import React from 'react';

const DISCOVERY_TILES = [
  { label: 'Microcement', img: '/public/assets/images/collections/microcement.jpg', fallback: 'https://images.unsplash.com/photo-1595428774223-ef0486e1c245?auto=format&fit=crop&q=80&w=800' },
  { label: 'Concrete Effect', img: '/public/assets/images/collections/concrete-effect.jpg', fallback: 'https://images.unsplash.com/photo-1533090161767-e6ffed986c88?auto=format&fit=crop&q=80&w=800' },
  { label: 'Oxide & Rust Effect', img: '/public/assets/images/collections/oxide-rust.jpg', fallback: 'https://images.unsplash.com/photo-1621505671047-b2861a7a287a?auto=format&fit=crop&q=80&w=800' },
  { label: 'Terrazzo Effect', img: '/public/assets/images/collections/terrazzo-effect.jpg', fallback: 'https://images.unsplash.com/photo-1597239450996-ea7c2c564412?auto=format&fit=crop&q=80&w=800' },
  { label: 'Metallic Finishes', img: '/public/assets/images/collections/metallic-finishes.jpg', fallback: 'https://images.unsplash.com/photo-1558442086-8ea19a79cd4d?auto=format&fit=crop&q=80&w=800' },
  { label: 'Decorative Self-Leveling', img: '/public/assets/images/collections/self-leveling.jpg', fallback: 'https://images.unsplash.com/photo-1517581177682-a085bb7ffb15?auto=format&fit=crop&q=80&w=800' },
  { label: 'Pool Systems', img: '/public/assets/images/collections/pool-systems.jpg', fallback: 'https://images.unsplash.com/photo-1563222521-4204d8021d78?auto=format&fit=crop&q=80&w=800' },
  { label: 'Wet Area Systems', img: '/public/assets/images/collections/wet-areas.jpg', fallback: 'https://images.unsplash.com/photo-1620626011761-9963d7521476?auto=format&fit=crop&q=80&w=800' },
];

const DiscoveryGrid: React.FC = () => {
  return (
    <section className="py-20 bg-stone-50">
      <div className="container mx-auto px-6">
        <div className="flex flex-col md:flex-row justify-between items-end mb-16 gap-4">
          <div>
            <h2 className="text-[10px] tracking-[0.5em] uppercase text-stone-400 mb-4">Find Your Continuous Coating</h2>
            <h3 className="text-4xl font-display uppercase tracking-tight">Mineral Surface Collections.</h3>
          </div>
          <p className="text-stone-500 text-sm font-light max-w-sm">
            Each collection is available in multiple textures and finishes to adapt to every architectural project.
          </p>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          {DISCOVERY_TILES.map((tile, idx) => (
            <div key={idx} className="group relative aspect-square overflow-hidden cursor-pointer bg-stone-200">
              <img 
                src={tile.img} 
                onError={(e) => {
                  e.currentTarget.src = tile.fallback;
                  e.currentTarget.onerror = null;
                }}
                alt={tile.label} 
                className="w-full h-full object-cover grayscale transition-all duration-700 group-hover:grayscale-0 group-hover:scale-110"
              />
              <div className="absolute inset-0 bg-stone-900/10 group-hover:bg-black/0 transition-colors"></div>
              <div className="absolute bottom-6 left-6 right-6">
                <p className="text-white text-[11px] tracking-[0.3em] uppercase font-bold">{tile.label}</p>
                <div className="w-0 h-[1px] bg-white mt-2 group-hover:w-full transition-all duration-500"></div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default DiscoveryGrid;