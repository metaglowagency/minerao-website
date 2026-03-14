import React from 'react';

const ROLES = [
  { title: 'Architects & Interior Designers', desc: 'Technical Data Sheets (TDS), system specifications, and CAD/BIM resources.' },
  { title: 'Builders & Developers', desc: 'Project estimation data, performance certifications, and reliability guarantees.' },
  { title: 'Certified Applicators', desc: 'Detailed application guides, system training videos, and professional tool support.' }
];

const ProArea: React.FC = () => {
  return (
    <section className="py-32 bg-stone-50">
      <div className="container mx-auto px-6">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-24 items-center">
          <div>
            <h2 className="text-[10px] tracking-[0.5em] uppercase text-stone-400 mb-8">Professional Hub</h2>
            <h3 className="text-5xl font-display mb-10 leading-tight">MINERAO PRO.</h3>
            <p className="text-stone-600 text-lg font-light leading-relaxed mb-12 max-w-lg">
              MINERAO is developed specifically for the professional industry. Our Pro Area provides the technical backbone for executing precise mineral surfaces.
            </p>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-x-8 gap-y-4 text-[10px] tracking-widest uppercase text-stone-500 font-bold mb-12">
              <div className="flex items-center gap-3">
                <div className="w-1.5 h-1.5 bg-stone-900"></div>
                Technical Data Sheets
              </div>
              <div className="flex items-center gap-3">
                <div className="w-1.5 h-1.5 bg-stone-900"></div>
                System Specifications
              </div>
              <div className="flex items-center gap-3">
                <div className="w-1.5 h-1.5 bg-stone-900"></div>
                Application Guides
              </div>
              <div className="flex items-center gap-3">
                <div className="w-1.5 h-1.5 bg-stone-900"></div>
                Performance Data
              </div>
              <div className="flex items-center gap-3">
                <div className="w-1.5 h-1.5 bg-stone-900"></div>
                Certifications
              </div>
            </div>
            <button className="px-12 py-5 bg-stone-900 text-white text-[11px] tracking-[0.3em] uppercase hover:bg-stone-800 transition-all shadow-xl">
              Enter Pro Area
            </button>
          </div>

          <div className="space-y-6">
            {ROLES.map((role, i) => (
              <div key={i} className="bg-white p-12 hover:shadow-2xl transition-all group cursor-pointer border border-stone-100">
                <div className="flex justify-between items-start mb-6">
                  <h4 className="text-[13px] tracking-[0.2em] uppercase font-bold text-stone-900">{role.title}</h4>
                  <svg className="w-5 h-5 text-stone-200 group-hover:text-stone-900 group-hover:translate-x-1 transition-all" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M17 8l4 4m0 0l-4 4m4-4H3"/></svg>
                </div>
                <p className="text-stone-500 text-sm font-light leading-relaxed">{role.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default ProArea;