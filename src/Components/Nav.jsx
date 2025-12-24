import React, { useState, useEffect } from 'react';
import { Menu, X, Mail } from 'lucide-react';
import { Link } from 'react-router-dom';

const Nav = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { name: 'HOME', href: '/', active: true },
    { name: 'SHOP', href: '/shop', active: false },
    { name: 'INVESTMENTS', href: '/investments', active: false },
    { name: 'ABOUT', href: '/about', active: false },
    { name: 'CONTACT US', href: '/contact', active: false }
  ];

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 bg-black transition-all duration-300">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-20">
          {/* Logo */}
          <div className="flex-shrink-0 -ml-4">
            <Link to="/" className="text-white text-2xl font-bold tracking-tight">
              Wealth Wise<span style={{color: '#FF9A27'}}>.</span>
            </Link>
          </div>

          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center space-x-8">
            {navLinks.map((link) => (
              <Link
                key={link.name}
                to={link.href}
                className={`text-sm font-medium tracking-wide transition-colors duration-200 ${
                  link.active 
                    ? '' 
                    : 'text-white hover:text-orange-500'
                }`}
                style={link.active ? {color: '#FF9A27'} : {}}
              >
                {link.name}
              </Link>
            ))}
          </div>

          {/* CTA Buttons */}
          <div className="hidden md:flex items-center space-x-4 mr-4">
            <Link to="/register" className="text-white px-6 py-2.5 rounded-full text-sm font-medium transition-all duration-200 hover:scale-105" style={{backgroundColor: '#FF9A27'}} onMouseEnter={(e) => e.currentTarget.style.backgroundColor = '#e68a1f'} onMouseLeave={(e) => e.currentTarget.style.backgroundColor = '#FF9A27'}>
              Start Investment
            </Link>
            <button className="bg-white hover:bg-gray-100 text-black p-2.5 rounded-full transition-all duration-200 hover:scale-105">
              <Mail size={20} />
            </button>
          </div>

          {/* Mobile menu button */}
          <div className="md:hidden">
            <button
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              className="transition-colors"
              style={{color: isMobileMenuOpen ? '#FF9A27' : 'white'}}
            >
              {isMobileMenuOpen ? <X size={28} /> : <Menu size={28} />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu - Compact Right-Aligned */}
      {isMobileMenuOpen && (
        <div className="md:hidden absolute right-4 top-20 w-64 animate-fadeIn">
          <div className="bg-black/98 backdrop-blur-lg rounded-lg shadow-2xl border border-gray-800 overflow-hidden">
            <div className="px-4 py-3 space-y-1">
              {navLinks.map((link) => (
                <Link
                  key={link.name}
                  to={link.href}
                  className={`block py-2 px-3 rounded-md text-sm font-medium transition-colors duration-200 ${
                    link.active 
                      ? 'bg-orange-500/10' 
                      : 'text-white hover:text-orange-500 hover:bg-white/5'
                  }`}
                  style={link.active ? {color: '#FF9A27'} : {}}
                  onClick={() => setIsMobileMenuOpen(false)}
                >
                  {link.name}
                </Link>
              ))}
            </div>
            <div className="border-t border-gray-800 px-4 py-3 space-y-2">
              <Link to="/register" className="w-full text-white px-4 py-2 rounded-full text-sm font-medium transition-all duration-200 block text-center" style={{backgroundColor: '#FF9A27'}} onMouseEnter={(e) => e.currentTarget.style.backgroundColor = '#e68a1f'} onMouseLeave={(e) => e.currentTarget.style.backgroundColor = '#FF9A27'} onClick={() => setIsMobileMenuOpen(false)}>
                Start Investment
              </Link>
              <button className="w-full bg-white hover:bg-gray-100 text-black px-4 py-2 rounded-full text-sm font-medium transition-all duration-200 flex items-center justify-center space-x-2">
                <Mail size={16} />
                <span>Contact</span>
              </button>
            </div>
          </div>
        </div>
      )}
    </nav>
  );
};

export default Nav;