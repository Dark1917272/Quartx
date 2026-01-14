
import React, { useState, useEffect } from 'react';

interface NavbarProps {
  onHome: () => void;
  onNavigate: (page: string) => void;
}

const Navbar: React.FC<NavbarProps> = ({ onHome, onNavigate }) => {
  const [scrolled, setScrolled] = useState(false);
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const DISCORD_LINK = "https://discord.gg/quartzexch";
  const LOGO_URL = "https://i.ibb.co/xSVjRcGh/06-E01-B9-E-8793-456-C-A012-1-EE26006-F894.png";

  const toggleMenu = () => setIsMenuOpen(!isMenuOpen);
  const closeMenu = () => setIsMenuOpen(false);

  const handleNav = (page: string) => {
    onNavigate(page);
    closeMenu();
    if (page === 'home') {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  };

  return (
    <>
      <nav className={`fixed top-0 left-0 right-0 z-[100] transition-all duration-300 ${scrolled || isMenuOpen ? 'py-3 glass shadow-2xl' : 'py-6 bg-transparent'}`}>
        <div className="container mx-auto px-6 flex justify-between items-center">
          <div className="flex items-center gap-3 cursor-pointer group" onClick={() => handleNav('home')}>
            <img 
              src={LOGO_URL} 
              alt="QuartzExchange Logo" 
              className="w-10 h-10 rounded-full shadow-[0_0_15px_rgba(59,130,246,0.5)] border border-blue-400/30 object-cover bg-slate-800 transition-transform group-hover:scale-110"
            />
            <span className="text-xl font-bold text-white tracking-tight">Quartz<span className="text-blue-400">Exchange</span></span>
          </div>
          
          {/* Desktop Links */}
          <div className="hidden md:flex items-center gap-8 text-gray-300 font-medium">
            <button onClick={() => handleNav('home')} className="hover:text-blue-400 transition-colors text-sm font-semibold">Home</button>
            <button onClick={() => handleNav('rates')} className="hover:text-blue-400 transition-colors text-sm font-semibold">Rates</button>
            <button onClick={() => handleNav('vouches')} className="hover:text-blue-400 transition-colors text-sm font-semibold">Vouches</button>
            <button onClick={() => handleNav('mods')} className="hover:text-blue-400 transition-colors text-sm font-semibold">Staff Team</button>
            <button onClick={() => handleNav('safety')} className="hover:text-blue-400 transition-colors text-sm font-semibold">Safety Guide</button>
            <a href={DISCORD_LINK} target="_blank" rel="noopener noreferrer" className="px-5 py-2 bg-blue-600 text-white rounded-xl shadow-lg shadow-blue-900/20 hover:bg-blue-500 hover:scale-105 transition-all text-sm font-bold">
              <i className="fa-brands fa-discord mr-2"></i>Join Discord
            </a>
          </div>

          {/* Mobile Toggle */}
          <button 
            onClick={toggleMenu}
            className="md:hidden text-white text-2xl w-10 h-10 flex items-center justify-center focus:outline-none"
            aria-label="Toggle menu"
          >
            <i className={`fa-solid ${isMenuOpen ? 'fa-xmark' : 'fa-bars-staggered'} transition-all`}></i>
          </button>
        </div>
      </nav>

      {/* Mobile Menu Overlay */}
      <div 
        className={`fixed inset-0 bg-[#0f172a]/98 z-[90] md:hidden transition-all duration-300 ${isMenuOpen ? 'opacity-100 translate-y-0' : 'opacity-0 -translate-y-full pointer-events-none'}`}
      >
        <div className="flex flex-col items-center justify-center h-full gap-6 p-6 text-center">
          <button onClick={() => handleNav('home')} className="text-2xl font-bold text-white hover:text-blue-400 transition-colors">Home</button>
          <button onClick={() => handleNav('rates')} className="text-2xl font-bold text-white hover:text-blue-400 transition-colors">Live Rates</button>
          <button onClick={() => handleNav('vouches')} className="text-2xl font-bold text-white hover:text-blue-400 transition-colors">Vouches</button>
          <button onClick={() => handleNav('mods')} className="text-2xl font-bold text-white hover:text-blue-400 transition-colors">Staff Team</button>
          <button onClick={() => handleNav('safety')} className="text-2xl font-bold text-white hover:text-blue-400 transition-colors">Safety Guide</button>
          
          <div className="w-full max-w-xs h-px bg-white/10 my-4"></div>
          
          <a 
            href={DISCORD_LINK} 
            target="_blank" 
            rel="noopener noreferrer" 
            className="w-full max-w-xs py-4 bg-blue-600 text-white rounded-2xl shadow-xl font-bold text-xl flex items-center justify-center gap-3"
          >
            <i className="fa-brands fa-discord"></i> Join Discord
          </a>
          
          <p className="text-gray-500 text-sm mt-4 italic">Secure Manual Exchanges</p>
        </div>
      </div>
    </>
  );
};

export default Navbar;
