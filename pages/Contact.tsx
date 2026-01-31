
import React, { useState } from 'react';

const Contact: React.FC = () => {
  const [success, setSuccess] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSuccess(true);
  };

  return (
    <div className="bg-[#fcfcfb] min-h-screen py-32">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-24 max-w-3xl mx-auto">
          <span className="text-gold font-bold uppercase tracking-[0.5em] text-[10px] mb-6 block">Member Suitability</span>
          <h1 className="text-5xl md:text-7xl font-serif font-black text-midnight italic mb-8">Investor <br/> <span className="text-gold">Qualification.</span></h1>
          <p className="text-xl text-stone-500 font-light leading-relaxed">
            In order to share our private placement memorandums (PPM) and specific deal data, we must establish a substantive relationship per SEC guidelines.
          </p>
        </div>

        <div className="bg-white rounded-3xl shadow-[0_50px_100px_-20px_rgba(0,0,0,0.1)] border border-stone-200 overflow-hidden grid grid-cols-1 lg:grid-cols-12">
          
          <div className="lg:col-span-5 bg-midnight p-12 lg:p-20 text-white relative">
            <div className="absolute top-0 right-0 w-full h-full opacity-10 bg-[url('https://www.transparenttextures.com/patterns/black-linen.png')]"></div>
            <div className="relative z-10 space-y-16">
              <div>
                <h3 className="text-3xl font-serif font-bold mb-8 italic">Member Access</h3>
                <p className="text-stone-400 text-sm font-light leading-relaxed">
                  Join a private network of high-achieving investors who prioritize wealth preservation and tax-efficient growth.
                </p>
              </div>

              <div className="space-y-10">
                <div className="flex gap-6">
                  <div className="w-10 h-10 rounded-full border border-gold/30 flex items-center justify-center text-gold font-serif italic text-xl">1</div>
                  <div>
                    <h5 className="font-bold text-lg mb-1 italic">Verified Eligibility</h5>
                    <p className="text-[11px] text-stone-500 uppercase tracking-widest leading-loose">Determining accreditation status</p>
                  </div>
                </div>
                <div className="flex gap-6">
                  <div className="w-10 h-10 rounded-full border border-gold/30 flex items-center justify-center text-gold font-serif italic text-xl">2</div>
                  <div>
                    <h5 className="font-bold text-lg mb-1 italic">Personal Strategy</h5>
                    <p className="text-[11px] text-stone-500 uppercase tracking-widest leading-loose">Aligning deals with your tax goals</p>
                  </div>
                </div>
                <div className="flex gap-6">
                  <div className="w-10 h-10 rounded-full border border-gold/30 flex items-center justify-center text-gold font-serif italic text-xl">3</div>
                  <div>
                    <h5 className="font-bold text-lg mb-1 italic">Private Portal</h5>
                    <p className="text-[11px] text-stone-500 uppercase tracking-widest leading-loose">24/7 Access to underwriting models</p>
                  </div>
                </div>
              </div>

              <div className="pt-12 border-t border-white/5">
                <blockquote className="text-sm font-light italic text-stone-300 leading-relaxed">
                  "Legacy Peak doesn't just manage my money; they protect my family's future while I focus on my practice."
                </blockquote>
                <p className="text-[10px] text-gold font-black uppercase tracking-[0.3em] mt-4">— Dr. James Miller, LP</p>
              </div>
            </div>
          </div>

          <div className="lg:col-span-7 p-12 lg:p-24 relative">
            {success ? (
              <div className="h-full flex flex-col items-center justify-center text-center animate-in zoom-in duration-500">
                <div className="w-24 h-24 bg-gold/10 rounded-full flex items-center justify-center text-gold mb-8">
                  <svg className="w-12 h-12" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                  </svg>
                </div>
                <h3 className="text-3xl font-serif font-black text-midnight mb-4 italic">Request Received.</h3>
                <p className="text-stone-500 font-light mb-8">One of our Managing Principals will reach out within 24 hours to schedule a brief introductory call.</p>
                <button onClick={() => setSuccess(false)} className="text-gold font-bold uppercase tracking-widest text-xs underline underline-offset-8">Return to Portal</button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-12">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
                  <div className="group">
                    <label className="text-[10px] font-black uppercase tracking-[0.25em] text-slate-400 block mb-4 group-focus-within:text-gold transition-colors">First Name</label>
                    <input required type="text" className="w-full pb-4 border-b border-stone-200 outline-none focus:border-gold transition-all text-base font-medium placeholder-stone-300" placeholder="John" />
                  </div>
                  <div className="group">
                    <label className="text-[10px] font-black uppercase tracking-[0.25em] text-slate-400 block mb-4 group-focus-within:text-gold transition-colors">Last Name</label>
                    <input required type="text" className="w-full pb-4 border-b border-stone-200 outline-none focus:border-gold transition-all text-base font-medium placeholder-stone-300" placeholder="Doe" />
                  </div>
                </div>

                <div className="group">
                  <label className="text-[10px] font-black uppercase tracking-[0.25em] text-slate-400 block mb-4 group-focus-within:text-gold transition-colors">Preferred Email Address</label>
                  <input required type="email" className="w-full pb-4 border-b border-stone-200 outline-none focus:border-gold transition-all text-base font-medium placeholder-stone-300" placeholder="j.doe@executive.com" />
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
                  <div className="group">
                    <label className="text-[10px] font-black uppercase tracking-[0.25em] text-slate-400 block mb-4 group-focus-within:text-gold transition-colors">Investor Type</label>
                    <select className="w-full pb-4 border-b border-stone-200 outline-none focus:border-gold bg-transparent transition-all text-base font-medium cursor-pointer">
                      <option>Accredited Investor</option>
                      <option>Sophisticated Investor</option>
                      <option>Institutional / Family Office</option>
                    </select>
                  </div>
                  <div className="group">
                    <label className="text-[10px] font-black uppercase tracking-[0.25em] text-slate-400 block mb-4 group-focus-within:text-gold transition-colors">Est. Investment Range</label>
                    <select className="w-full pb-4 border-b border-stone-200 outline-none focus:border-gold bg-transparent transition-all text-base font-medium cursor-pointer">
                      <option>$50k - $100k</option>
                      <option>$100k - $250k</option>
                      <option>$250k - $500k</option>
                      <option>$1,000,000+</option>
                    </select>
                  </div>
                </div>

                <div className="pt-10">
                  <button type="submit" className="w-full gradient-gold text-white font-black py-6 rounded-sm uppercase tracking-[0.4em] text-xs shadow-2xl hover:scale-[1.01] active:scale-[0.99] transition-all">
                    Initiate Member Verification
                  </button>
                  <p className="mt-8 text-[9px] text-stone-400 text-center uppercase tracking-[0.2em] leading-loose max-w-sm mx-auto">
                    Submission of this form does not constitute an offer to sell or a solicitation of an offer to buy any securities.
                  </p>
                </div>
              </form>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default Contact;
