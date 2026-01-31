
import React from 'react';

const About: React.FC = () => {
  return (
    <div className="bg-white">
      {/* Editorial Header */}
      <section className="pt-32 pb-24 border-b border-stone-100 bg-[#f9f9f8]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col items-center text-center">
            <span className="text-gold font-bold uppercase tracking-[0.4em] text-[10px] mb-10">Beyond Property Management</span>
            <h1 className="text-5xl md:text-[6.5rem] font-serif font-black text-midnight leading-[0.9] mb-16 italic tracking-tight">
              A Fiduciary <br/> <span className="text-gold">Commitment.</span>
            </h1>
            <div className="w-24 h-[2px] bg-gold mb-16"></div>
            <p className="max-w-3xl text-2xl text-slate-600 font-light leading-relaxed">
              Legacy Peak Capital was founded in Dallas with a singular objective: to provide sophisticated individual investors with the same level of asset precision enjoyed by major life insurance companies and institutional endowments.
            </p>
          </div>
        </div>
      </section>

      {/* The Edge - Market Specificity */}
      <section className="py-32">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-24 items-center">
            <div className="relative">
              <div className="absolute top-0 left-0 w-full h-full border-2 border-gold/20 rounded-[2.5rem] -translate-x-6 -translate-y-6 -z-10"></div>
              <img 
                src="https://images.unsplash.com/photo-1497366754035-f200968a6e72?auto=format&fit=crop&q=80&w=1200" 
                alt="Executive Boardroom" 
                className="rounded-[2.5rem] shadow-2xl grayscale"
              />
            </div>
            
            <div className="space-y-12">
              <h2 className="text-4xl font-serif font-black text-midnight italic">The "Buy Right" <span className="text-gold">Standard.</span></h2>
              <p className="text-xl text-slate-600 leading-relaxed font-light">
                We are not asset gatherers; we are opportunity hunters. Our investment team applies strict, data-driven criteria to filter and source only the highest-potential properties. We analyze over 1,000 properties annually, but we only acquire a select few that meet our rigorous underwriting parameters.
              </p>
              
              <div className="grid grid-cols-1 md:grid-cols-2 gap-10">
                <div className="space-y-4">
                  <div className="h-1 w-10 bg-gold"></div>
                  <h4 className="font-black uppercase tracking-widest text-xs text-midnight">Sun Belt Purity</h4>
                  <p className="text-sm text-stone-500 leading-relaxed">We focus exclusively on states with high net-migration, job-friendly policies, and no rent control, ensuring long-term asset viability.</p>
                </div>
                <div className="space-y-4">
                  <div className="h-1 w-10 bg-gold"></div>
                  <h4 className="font-black uppercase tracking-widest text-xs text-midnight">Value-Add Execution</h4>
                  <p className="text-sm text-stone-500 leading-relaxed">By identifying under-managed assets, we force equity growth through strategic renovations and operational optimizations.</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Strategy Detail Section */}
      <section className="py-32 bg-stone-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto mb-20">
            <h2 className="text-4xl font-serif font-black text-midnight mb-6 italic">Built For <span className="text-gold">Stability.</span></h2>
            <p className="text-slate-600 font-light leading-relaxed">
              We focus on apartment communities because we believe they offer the strongest opportunity for building wealth while significantly limiting exposure to market volatility.
            </p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
            {[
              { title: "Risk Mitigation", desc: "Our underwriting assumes conservative market shifts. We stress-test every deal against rising interest rates and occupancy dips before committing a single dollar." },
              { title: "Vertical Integration", desc: "By maintaining tight control over the General Partner functions—from identification to exit—we ensure your capital is treated with the reverence it deserves." },
              { title: "Investor Alignment", desc: "Our principals co-invest in every project. We have 'skin in the game,' ensuring our interests are perfectly aligned with our Limited Partners." }
            ].map((item, i) => (
              <div key={i} className="bg-white p-10 rounded-2xl border border-stone-100 shadow-sm">
                <h3 className="text-lg font-bold text-midnight mb-4 italic text-gold">{item.title}</h3>
                <p className="text-stone-500 text-sm leading-relaxed">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Leadership Section */}
      <section className="py-32 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-20">
            <span className="text-gold font-bold uppercase tracking-[0.4em] text-[10px] mb-4 block">Our Team</span>
            <h2 className="text-4xl font-serif font-black text-midnight">Expert <span className="italic text-gold">Stewardship.</span></h2>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-16 max-w-4xl mx-auto">
            <div className="group text-center">
              <div className="aspect-[4/5] overflow-hidden rounded-2xl bg-stone-100 mb-8 grayscale group-hover:grayscale-0 transition-all duration-700 shadow-xl">
                <img src="https://i.pravatar.cc/600?u=marcus" alt="Partner" className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-1000" />
              </div>
              <h3 className="text-2xl font-serif font-black text-midnight italic mb-1">Marcus Thorne</h3>
              <p className="text-gold font-bold uppercase tracking-widest text-[10px] mb-4">Managing Principal</p>
              <p className="text-stone-500 text-sm leading-relaxed px-6">Directing our Sun Belt acquisition strategy with over 20 years of commercial real estate experience.</p>
            </div>
            
            <div className="group text-center">
              <div className="aspect-[4/5] overflow-hidden rounded-2xl bg-stone-100 mb-8 grayscale group-hover:grayscale-0 transition-all duration-700 shadow-xl">
                <img src="https://i.pravatar.cc/600?u=elena" alt="Partner" className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-1000" />
              </div>
              <h3 className="text-2xl font-serif font-black text-midnight italic mb-1">Elena Vance</h3>
              <p className="text-gold font-bold uppercase tracking-widest text-[10px] mb-4">Chief Operations Officer</p>
              <p className="text-stone-500 text-sm leading-relaxed px-6">Optimizing asset performance and overseeing our vertically integrated property management teams.</p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default About;
