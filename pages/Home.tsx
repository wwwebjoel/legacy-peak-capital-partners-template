
import React from 'react';
import LeadForm from '../components/LeadForm';
import { Link } from 'react-router-dom';

const Home: React.FC = () => {
  return (
    <div className="bg-white">
      {/* Hero Section */}
      <section className="relative min-h-[90vh] flex items-center bg-midnight overflow-hidden">
        <div className="absolute inset-0 opacity-20 bg-[url('https://www.transparenttextures.com/patterns/black-linen.png')]"></div>
        <div className="absolute right-0 top-0 w-2/3 h-full bg-gradient-to-l from-gold/15 to-transparent pointer-events-none"></div>
        
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 py-24">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            <div className="space-y-12">
              <div className="inline-flex items-center gap-3 px-5 py-2.5 border border-gold/40 rounded-full bg-gold/10 backdrop-blur-md">
                <span className="flex h-2 w-2 rounded-full bg-gold animate-pulse"></span>
                <span className="text-[11px] font-black text-gold uppercase tracking-[0.25em]">Exclusive Investor Intake Open</span>
              </div>
              
              <h1 className="text-6xl md:text-[5.5rem] font-serif font-black text-white leading-[0.95] tracking-tight">
                Architecting <br/>
                <span className="italic font-light text-gold">Generational</span> <br/>
                Wealth.
              </h1>
              
              <p className="text-xl text-stone-400 max-w-xl leading-relaxed font-light">
                Preserve capital and generate passive income through institutional-grade multifamily real estate syndications. Invest alongside specialists who acquire, manage, and optimize high-performing apartment communities.
              </p>
              
              <div className="flex flex-wrap gap-8 items-center pt-4">
                <Link to="/contact" className="gradient-gold text-white px-12 py-6 rounded-sm font-black text-sm uppercase tracking-[0.3em] hover:shadow-[0_0_40px_rgba(180,83,9,0.5)] transition-all transform hover:-translate-y-1">
                  Access The Deal Portal
                </Link>
                <div className="flex flex-col border-l border-stone-800 pl-8">
                  <span className="text-white font-serif italic text-3xl">18.4%</span>
                  <span className="text-[10px] text-stone-500 font-bold uppercase tracking-widest mt-1">Avg. Historical IRR</span>
                </div>
              </div>
            </div>
            
            <div className="hidden lg:block animate-in fade-in slide-in-from-right duration-1000">
              <LeadForm />
            </div>
          </div>
        </div>
      </section>

      {/* The Pain Points & Solution Section */}
      <section className="py-32 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-24 items-start">
            <div className="space-y-8">
              <span className="text-gold font-bold uppercase tracking-[0.4em] text-[10px]">The Investor's Dilemma</span>
              <h2 className="text-4xl md:text-5xl font-serif font-black text-midnight leading-tight">
                Frustrated by Volatility and <span className="italic text-gold">Diminishing Returns?</span>
              </h2>
              <p className="text-lg text-slate-600 leading-relaxed font-light">
                Many discerning investors today find themselves dissatisfied with the low yields offered by traditional savings accounts and treasury bonds. Simultaneously, the unpredictable volatility of the public stock market creates a "paper wealth" roller coaster that lacks the security of tangible assets.
              </p>
              <p className="text-lg text-slate-600 leading-relaxed font-light">
                Legacy Peak Capital helps you put your capital to work where it matters most: in carefully vetted multifamily properties within the nation's strongest growth markets.
              </p>
              <div className="pt-8 grid grid-cols-1 md:grid-cols-2 gap-8">
                <div className="p-6 bg-stone-50 rounded-xl border border-stone-100">
                  <h4 className="font-bold text-midnight mb-2">Rising Demand</h4>
                  <p className="text-sm text-stone-500">A growing preference for rental living and the decreasing affordability of single-family homes are driving unprecedented demand for multifamily units.</p>
                </div>
                <div className="p-6 bg-stone-50 rounded-xl border border-stone-100">
                  <h4 className="font-bold text-midnight mb-2">Passive Freedom</h4>
                  <p className="text-sm text-stone-500">Access the stability of high-end real estate without the operational stress of direct property ownership or day-to-day management.</p>
                </div>
              </div>
            </div>
            <div className="bg-midnight p-12 rounded-[3rem] text-white relative overflow-hidden group">
              <div className="absolute top-0 right-0 w-64 h-64 bg-gold/10 -mr-32 -mt-32 rounded-full blur-3xl group-hover:bg-gold/20 transition-all"></div>
              <h3 className="text-3xl font-serif font-bold mb-8 italic text-gold">The Syndication Model</h3>
              <p className="text-stone-400 mb-8 leading-relaxed font-light">
                Real estate syndication is a powerful partnership that allows a group of investors to pool their resources to acquire large, institutional-grade assets that would otherwise be out of reach for individual buyers.
              </p>
              <div className="space-y-6">
                <div className="border-l-2 border-gold pl-6 py-2">
                  <h4 className="font-bold text-lg mb-1">Our Role (General Partner)</h4>
                  <p className="text-sm text-stone-500">As the Sponsor, we handle every element: identification, acquisition, financing, asset management, and final exit optimization.</p>
                </div>
                <div className="border-l-2 border-stone-700 pl-6 py-2">
                  <h4 className="font-bold text-lg mb-1">Your Role (Limited Partner)</h4>
                  <p className="text-sm text-stone-500">You provide the capital and enjoy the benefits—including passive income streams and potential tax advantages—while we do the heavy lifting.</p>
                </div>
              </div>
              <Link to="/contact" className="mt-12 block text-center py-4 border border-gold/30 text-gold font-bold uppercase tracking-widest text-xs hover:bg-gold hover:text-white transition-all">
                Become a Limited Partner
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* The Advantages Section */}
      <section className="py-32 bg-stone-50 border-y border-stone-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-20 max-w-3xl mx-auto">
            <span className="text-gold font-bold uppercase tracking-[0.4em] text-[10px] mb-4 block">The Multifamily Edge</span>
            <h2 className="text-4xl md:text-5xl font-serif font-black text-midnight italic">Proven Advantages of <br/> <span className="text-gold">Apartment Investing</span></h2>
            <p className="text-stone-500 mt-6 font-light">We focus exclusively on apartment communities because they offer a superior balance of wealth creation and downside protection.</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
            {[
              {
                title: "Historically Stable Performance",
                desc: "Multifamily properties have demonstrated remarkable resilience during economic downturns. This asset class has a decades-long history of building wealth through consistent appreciation and occupancy stability.",
                icon: "M13 7h8m0 0v8m0-8l-8 8-4-4-6 6"
              },
              {
                title: "Exceptional Tax Efficiency",
                desc: "Real estate offers unparalleled tax benefits. Through cost segregation and accelerated depreciation, passive income from your investments is often shielded from immediate taxation, allowing for faster compounding.",
                icon: "M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z"
              },
              {
                title: "Intrinsic Inflation Hedge",
                desc: "Unlike office or retail with long-term leases, apartments have shorter lease cycles. This allows us to adjust rents as inflation rises, ensuring the property's income potential keeps pace with the broader economy.",
                icon: "M13 10V3L4 14h7v7l9-11h-7z"
              },
              {
                title: "The Power of Leverage",
                desc: "Syndication allows you to leverage collective resources to own 'Class A' properties previously reserved for institutions. We use conservative debt structures to amplify returns without increasing undue risk.",
                icon: "M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z"
              }
            ].map((adv, i) => (
              <div key={i} className="flex gap-8 p-10 bg-white rounded-3xl border border-stone-100 shadow-sm hover:shadow-xl transition-all duration-500 group">
                <div className="flex-shrink-0 w-16 h-16 bg-midnight text-gold rounded-2xl flex items-center justify-center group-hover:bg-gold group-hover:text-white transition-colors">
                  <svg className="w-8 h-8" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d={adv.icon} />
                  </svg>
                </div>
                <div>
                  <h4 className="text-xl font-bold text-midnight mb-4 font-serif italic">{adv.title}</h4>
                  <p className="text-slate-500 text-sm leading-relaxed">{adv.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* The Lifecycle Section (How It Works) */}
      <section className="py-32 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-24">
            <span className="text-gold font-bold uppercase tracking-[0.4em] text-[10px] mb-4 block">The Process</span>
            <h2 className="text-4xl md:text-5xl font-serif font-black text-midnight italic">The Path to <span className="text-gold">Passive Income</span></h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-5 gap-4">
            {[
              { step: "01", title: "Join Community", text: "Complete our secure intake form to establish a verified relationship and join our investor network." },
              { step: "02", title: "Review Deals", text: "Receive full access to detailed data rooms, offering memorandums, and financial projections." },
              { step: "03", title: "Strategy Call", text: "Schedule a one-on-one session with our investment team to discuss alignment with your personal goals." },
              { step: "04", title: "PPM Signing", text: "Complete the subscription paperwork and fund your investment as a verified Limited Partner." },
              { step: "05", title: "Enjoy Yield", text: "Relax and receive regular distributions and detailed asset performance reports directly to your portal." }
            ].map((step, i) => (
              <div key={i} className="relative group px-6 text-center">
                <div className="text-[60px] font-serif font-black text-stone-100 group-hover:text-gold/20 transition-colors absolute -top-12 left-1/2 -translate-x-1/2 -z-10 leading-none">{step.step}</div>
                <h4 className="font-bold text-midnight mb-4 mt-6 uppercase tracking-widest text-[11px]">{step.title}</h4>
                <p className="text-slate-500 text-xs leading-relaxed">{step.text}</p>
                {i < 4 && <div className="hidden md:block absolute top-6 -right-2 text-stone-200">
                  <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path d="M9 5l7 7-7 7" strokeWidth={2}/></svg>
                </div>}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Trust & Call to Action */}
      <section className="py-40 bg-midnight text-white text-center relative overflow-hidden">
        <div className="absolute inset-0 opacity-10 bg-[url('https://www.transparenttextures.com/patterns/cubes.png')]"></div>
        <div className="max-w-4xl mx-auto px-4 relative z-10">
          <h2 className="text-4xl md:text-6xl font-serif font-black mb-8 italic">Ready to Own <span className="text-gold">Institutional</span> Real Estate?</h2>
          <p className="text-xl text-stone-400 mb-12 font-light leading-relaxed max-w-2xl mx-auto">
            The transition from "earned income" to "passive wealth" is the single most important step in financial maturity. Let our expertise be your bridge.
          </p>
          <div className="flex flex-col sm:flex-row justify-center gap-6">
            <Link to="/contact" className="gradient-gold text-white px-12 py-6 rounded-sm font-black text-sm uppercase tracking-[0.4em] shadow-2xl hover:scale-105 transition-all">
              Initiate Onboarding
            </Link>
          </div>
          <p className="mt-12 text-[10px] text-stone-600 uppercase tracking-widest max-w-lg mx-auto">
            To comply with SEC guidelines, we are required to determine your investor profile before sharing specific opportunities.
          </p>
        </div>
      </section>
    </div>
  );
};

export default Home;
