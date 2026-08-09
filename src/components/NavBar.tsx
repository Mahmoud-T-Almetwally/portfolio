import { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { FiMenu, FiX } from 'react-icons/fi'; // Make sure to: npm install react-icons

export default function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [showNav, setShowNav] = useState(true);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const location = useLocation();

  useEffect(() => {
    let lastScrollY = window.scrollY;
    const handleScroll = () => {
      const currentScrollY = window.scrollY;
      setIsScrolled(currentScrollY > 10);
      
      // Don't hide navbar if mobile menu is open
      if (currentScrollY > lastScrollY && currentScrollY > 100 && !mobileMenuOpen) {
        setShowNav(false);
      } else {
        setShowNav(true);
      }
      lastScrollY = currentScrollY;
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, [mobileMenuOpen]);

  const isActive = (path: string) => location.pathname.startsWith(path);

  return (
    <nav 
      className={`fixed w-full z-50 transition-transform duration-300 ${
        showNav ? 'translate-y-0' : '-translate-y-full'
      } ${isScrolled || mobileMenuOpen ? 'bg-slate-bg/90 backdrop-blur-md border-b border-white/5' : 'bg-transparent'}`}
    >
      <div className="max-w-6xl mx-auto px-6 py-4 flex justify-between items-center">
        <Link to="/" className="font-serif text-xl text-white z-50" onClick={() => setMobileMenuOpen(false)}>
          Mahmoud Tariq.
        </Link>
        
        <div className="hidden md:flex gap-8 font-sans text-sm">
          <Link to="/projects" className={`${isActive('/projects') ? 'text-accent' : 'text-gray-400'} hover:text-accent transition-colors`}>Projects</Link>
          <Link to="/blog" className={`${isActive('/blog') ? 'text-accent' : 'text-gray-400'} hover:text-accent transition-colors`}>Blog</Link>
          <Link to="/about" className={`${isActive('/about') ? 'text-accent' : 'text-gray-400'} hover:text-accent transition-colors`}>About</Link>
        </div>

        <button 
          className="md:hidden text-gray-400 hover:text-white z-50"
          onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
        >
          {mobileMenuOpen ? <FiX size={24} /> : <FiMenu size={24} />}
        </button>
      </div>

      <div className={`md:hidden absolute top-full left-0 w-full bg-slate-bg/95 backdrop-blur-md border-b border-white/5 transition-all duration-300 overflow-hidden ${mobileMenuOpen ? 'max-h-64 py-4' : 'max-h-0 py-0'}`}>
        <div className="flex flex-col items-center gap-6 font-sans text-sm">
          <Link to="/projects" onClick={() => setMobileMenuOpen(false)} className={`${isActive('/projects') ? 'text-accent' : 'text-gray-400'} hover:text-accent transition-colors`}>Projects</Link>
          <Link to="/blog" onClick={() => setMobileMenuOpen(false)} className={`${isActive('/blog') ? 'text-accent' : 'text-gray-400'} hover:text-accent transition-colors`}>Blog</Link>
          <Link to="/about" onClick={() => setMobileMenuOpen(false)} className={`${isActive('/about') ? 'text-accent' : 'text-gray-400'} hover:text-accent transition-colors`}>About</Link>
        </div>
      </div>
    </nav>
  );
}