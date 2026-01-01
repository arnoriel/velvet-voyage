import React, { useState, useEffect } from 'react';
import { Menu, User, Globe } from 'lucide-react';
import { Link } from 'react-router-dom'; // Import sudah benar

const Navbar = () => {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 50);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <nav className={`fixed top-0 w-full z-50 transition-all duration-300 ${
      scrolled ? 'bg-brand-dark/95 backdrop-blur-md py-4 shadow-xl' : 'bg-transparent py-6'
    }`}>
      <div className="container mx-auto px-6 flex justify-between items-center text-white">
        {/* Logo - Klik untuk kembali ke Home */}
        <Link to="/" className="text-2xl font-serif font-bold tracking-widest text-brand-gold">
          VELVET.
        </Link>

        {/* Links - Perhatikan penggunaan <Link to="..."> dengan L KAPITAL */}
        <div className="hidden md:flex space-x-8 text-sm font-medium tracking-wide">
          <Link to="/flights" className="hover:text-brand-gold transition duration-300">
            Flights & Jets
          </Link>
          <Link to="/" className="hover:text-brand-gold transition duration-300">
            Luxury Stays
          </Link>
          <Link to="/experiences" className="hover:text-brand-gold transition duration-300">
            Experiences
          </Link>
          <Link to="/concierge" className="hover:text-brand-gold transition duration-300">
            Concierge
          </Link>
        </div>

        {/* Right Actions */}
        <div className="flex items-center space-x-6">
          <div className="hidden sm:flex items-center gap-2 cursor-pointer group">
            <Globe className="w-4 h-4 opacity-70 group-hover:text-brand-gold transition" />
            <span className="text-[10px] uppercase tracking-widest opacity-70 group-hover:opacity-100">EN</span>
          </div>
          
          <div className="flex items-center space-x-3 bg-white/5 border border-white/10 px-4 py-2 rounded-full cursor-pointer hover:bg-white/10 hover:border-brand-gold/50 transition duration-500">
            <Menu className="w-4 h-4 text-brand-gold" />
            <div className="w-6 h-6 bg-brand-gold rounded-full flex items-center justify-center">
              <User className="w-3 h-3 text-brand-dark" fill="currentColor" />
            </div>
          </div>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;