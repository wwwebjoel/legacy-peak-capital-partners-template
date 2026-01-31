
import React, { useState } from 'react';
import { Link, useLocation } from 'react-router-dom';

const Navbar: React.FC = () => {
  const [isOpen, setIsOpen] = useState(false);
  const location = useLocation();

  const isActive = (path: string) => location.pathname === path;

  return (
    <nav className="bg-white/80 backdrop-blur-md border-b border-stone-200 sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between h-20">
          <div className="flex items-center">
            <Link to="/" className="group">
              <span className="text-2xl font-serif font-black tracking-tight text-midnight leading-none block">LEGACY PEAK</span>
              <div className="flex items-center gap-2 mt-0.5">
                <div className="h-[1px] w-4 bg-gold"></div>
                <span className="text-[10px] tracking-[0.3em] text-gold font-bold uppercase">Capital Partners</span>
              </div>
            </Link>
          </div>
          
          <div className="hidden md:flex items-center space-x-10">
            <Link to="/" className={`text-sm font-bold uppercase tracking-widest transition-colors ${isActive('/') ? 'text-gold underline underline-offset-8 decoration-2' : 'text-slate-500 hover:text-midnight'}`}>Home</Link>
            <Link to="/about" className={`text-sm font-bold uppercase tracking-widest transition-colors ${isActive('/about') ? 'text-gold underline underline-offset-8 decoration-2' : 'text-slate-500 hover:text-midnight'}`}>Philosophy</Link>
            <Link to="/contact" className={`text-sm font-bold uppercase tracking-widest transition-colors ${isActive('/contact') ? 'text-gold underline underline-offset-8 decoration-2' : 'text-slate-500 hover:text-midnight'}`}>Investor Portal</Link>
            <Link to="/contact" className="gradient-gold text-white px-7 py-3 rounded-sm font-bold text-xs uppercase tracking-[0.2em] shadow-lg shadow-amber-900/20 hover:scale-105 transition-transform">
              Join The Club
            </Link>
          </div>

          <div className="md:hidden flex items-center">
            <button onClick={() => setIsOpen(!isOpen)} className="text-midnight">
              <svg className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                {isOpen ? <path d="M6 18L18 6M6 6l12 12" strokeWidth={2}/> : <path d="M4 6h16M4 12h16M4 18h16" strokeWidth={2}/>}
              </svg>
            </button>
          </div>
        </div>
      </div>

      {isOpen && (
        <div className="md:hidden bg-white border-b border-stone-200 animate-in slide-in-from-top duration-300">
          <div className="px-4 pt-4 pb-6 space-y-4">
            <Link to="/" className="block text-lg font-serif font-bold text-midnight" onClick={() => setIsOpen(false)}>Home</Link>
            <Link to="/about" className="block text-lg font-serif font-bold text-midnight" onClick={() => setIsOpen(false)}>Philosophy</Link>
            <Link to="/contact" className="block text-lg font-serif font-bold text-midnight" onClick={() => setIsOpen(false)}>Investor Portal</Link>
            <Link to="/contact" className="block text-center gradient-gold text-white py-4 rounded-sm font-bold uppercase tracking-widest" onClick={() => setIsOpen(false)}>Register Now</Link>
          </div>
        </div>
      )}
    </nav>
  );
};

export default Navbar;
