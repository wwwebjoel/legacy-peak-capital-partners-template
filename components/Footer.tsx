
import React from 'react';
import { Link } from 'react-router-dom';

const Footer: React.FC = () => {
  return (
    <footer className="bg-midnight text-stone-500 py-20 border-t border-white/5">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-20">
          
          <div className="col-span-1">
            <Link to="/" className="inline-block mb-8">
              <span className="text-xl font-serif font-black tracking-tight text-white leading-none block">LEGACY PEAK</span>
              <span className="text-[9px] tracking-[0.3em] text-gold font-bold uppercase mt-1">Capital Partners</span>
            </Link>
            <p className="text-xs leading-relaxed max-w-xs font-light">
              An investment group founded on transparency, data-driven underwriting, and long-term generational wealth preservation.
            </p>
          </div>

          <div className="grid grid-cols-2 gap-8 md:col-span-2">
            <div>
              <h4 className="text-white text-[10px] font-bold uppercase tracking-[0.3em] mb-6">Explore</h4>
              <ul className="space-y-3 text-[11px] uppercase tracking-widest font-bold">
                <li><Link to="/" className="hover:text-gold transition-colors">The Fund</Link></li>
                <li><Link to="/about" className="hover:text-gold transition-colors">Philosophy</Link></li>
                <li><Link to="/contact" className="hover:text-gold transition-colors">Onboarding</Link></li>
              </ul>
            </div>
            <div>
              <h4 className="text-white text-[10px] font-bold uppercase tracking-[0.3em] mb-6">Contact</h4>
              <div className="text-[11px] uppercase tracking-widest leading-relaxed font-medium">
                123 Heritage Tower<br/>
                Dallas, TX 75001<br/>
                <a href="mailto:access@legacypeak.com" className="text-gold block mt-2">access@legacypeak.com</a>
              </div>
            </div>
          </div>
        </div>

        <div className="mt-20 pt-10 border-t border-white/5">
          <div className="text-[9px] text-stone-600 uppercase tracking-widest mb-8 leading-loose">
            <span className="text-white font-bold block mb-2">Notice to Investors</span>
            Private placements are highly speculative and involve a high degree of risk. Investors should not invest unless they can afford to lose their entire investment. No offering of securities will be made except by means of a confidential private placement memorandum. Past performance of Legacy Peak Capital and its principals is not indicative of future results. All figures quoted are targets and not guarantees. 
          </div>
          <div className="flex flex-col sm:flex-row justify-between items-center gap-4 text-[9px] uppercase tracking-[0.3em] font-bold">
            <p>&copy; {new Date().getFullYear()} Legacy Peak Capital Partners</p>
            <div className="flex gap-8">
              <a href="#" className="hover:text-white transition-colors">Privacy</a>
              <a href="#" className="hover:text-white transition-colors">Compliance</a>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
