
import React, { useState } from 'react';

const LeadForm: React.FC = () => {
  const [submitted, setSubmitted] = useState(false);

  if (submitted) {
    return (
      <div className="bg-midnight p-12 rounded-3xl text-center border border-gold/30 shadow-2xl">
        <div className="w-24 h-24 bg-gold/20 rounded-full flex items-center justify-center mx-auto mb-8 shadow-inner shadow-gold/20">
          <svg className="w-12 h-12 text-gold" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.2} d="M12 10v6m0 0l-3-3m3 3l3-3m2 8H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
          </svg>
        </div>
        <h3 className="text-3xl font-serif font-black text-white mb-3 italic">Verified Access.</h3>
        <p className="text-stone-400 text-sm font-light leading-relaxed">The "2025 Passive Income Playbook" has been delivered to your executive inbox. Please check your spam folder if it doesn't arrive within 2 minutes.</p>
      </div>
    );
  }

  return (
    <div className="bg-white p-10 md:p-14 rounded-[2.5rem] shadow-[0_50px_100px_-15px_rgba(0,0,0,0.25)] border border-stone-100 relative overflow-hidden group">
      <div className="absolute top-0 right-0 w-48 h-48 bg-gold/5 -mr-24 -mt-24 rounded-full blur-3xl transition-all duration-700 group-hover:bg-gold/10"></div>
      
      <div className="relative z-10">
        <div className="flex items-center gap-3 mb-6">
          <div className="h-[2px] w-8 bg-gold"></div>
          <span className="text-[11px] font-black uppercase tracking-[0.3em] text-gold">Exclusive Publication</span>
        </div>
        
        <h3 className="text-4xl font-serif font-black text-midnight mb-6 leading-tight">
          The 2025 <br/> <span className="italic text-gold">Wealth Guide.</span>
        </h3>
        
        <p className="text-stone-500 text-sm mb-10 leading-relaxed font-light">
          Request our masterclass briefing on why private real estate is the #1 hedge against currency debasement and inflation for the next decade.
        </p>

        <form onSubmit={(e) => { e.preventDefault(); setSubmitted(true); }} className="space-y-6">
          <div className="relative">
            <input required type="text" placeholder="Full Legal Name" className="w-full px-6 py-5 bg-stone-50 border border-stone-200 rounded-xl focus:ring-1 focus:ring-gold focus:border-gold outline-none text-sm transition-all placeholder-stone-400 font-medium" />
          </div>
          <div className="relative">
            <input required type="email" placeholder="Executive Email Address" className="w-full px-6 py-5 bg-stone-50 border border-stone-200 rounded-xl focus:ring-1 focus:ring-gold focus:border-gold outline-none text-sm transition-all placeholder-stone-400 font-medium" />
          </div>
          <button type="submit" className="w-full gradient-gold text-white font-black py-6 rounded-xl uppercase tracking-[0.3em] text-xs shadow-xl shadow-amber-900/40 hover:-translate-y-1 active:translate-y-0 transition-all">
            Secure Instant Access
          </button>
          
          <div className="pt-4 flex items-center justify-center gap-2 text-[10px] text-stone-400 font-bold uppercase tracking-[0.2em]">
            <svg className="w-3 h-3 text-gold" fill="currentColor" viewBox="0 0 20 20"><path d="M5 9V7a5 5 0 0110 0v2a2 2 0 012 2v5a2 2 0 01-2 2H5a2 2 0 01-2-2v-5a2 2 0 012-2zm8-2v2H7V7a3 3 0 016 0z"/></svg>
            Member Confidentiality Guaranteed
          </div>
        </form>
      </div>
    </div>
  );
};

export default LeadForm;
