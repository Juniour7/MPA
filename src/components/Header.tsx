import React, { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Menu, X, ShoppingBag } from 'lucide-react';
import { useCart } from '../context/CartContext';

const Header = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const location = useLocation();
  const { toggleCart, getTotalItems } = useCart();

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    setIsMenuOpen(false);
  }, [location]);

  const navItems = [
    { name: 'Accueil', path: '/' },
    { name: 'Filmographie', path: '/filmographie' },
    { name: 'Biographie', path: '/biographie' },
    { name: 'Merch', path: '/merch' },
    { name: 'Contact', path: '/contact' },
  ];

  return (
    <header className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
      isScrolled ? 'bg-black/95 backdrop-blur-md' : 'bg-transparent'
    }`}>
      <nav className="container mx-auto px-6 py-4">
        <div className="flex items-center justify-between">
          <Link to="/" className="text-2xl font-bold text-white hover:text-pink-400 transition-colors">
            Marie-Paule Adjé
          </Link>

          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center space-x-8">
            {navItems.map((item) => (
              <Link
                key={item.name}
                to={item.path}
                className={`text-white hover:text-pink-400 transition-colors font-medium ${
                  location.pathname === item.path ? 'text-pink-400' : ''
                }`}
              >
                {item.name}
              </Link>
            ))}
            
            {/* Cart Button */}
            <button
              onClick={toggleCart}
              className="relative text-white hover:text-pink-400 transition-colors"
            >
              <ShoppingBag size={24} />
              {getTotalItems() > 0 && (
                <span className="absolute -top-2 -right-2 bg-pink-500 text-white text-xs font-bold rounded-full w-5 h-5 flex items-center justify-center">
                  {getTotalItems()}
                </span>
              )}
            </button>
          </div>

          {/* Mobile Menu Button */}
          <button
            className="md:hidden text-white hover:text-pink-400 transition-colors"
            onClick={() => setIsMenuOpen(!isMenuOpen)}
          >
            {isMenuOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>

        {/* Mobile Navigation */}
        {isMenuOpen && (
          <div className="md:hidden mt-4 pb-4">
            <div className="flex flex-col space-y-4">
              {navItems.map((item) => (
                <Link
                  key={item.name}
                  to={item.path}
                  className={`text-white hover:text-pink-400 transition-colors font-medium ${
                    location.pathname === item.path ? 'text-pink-400' : ''
                  }`}
                >
                  {item.name}
                </Link>
              ))}
              
              {/* Mobile Cart Button */}
              <button
                onClick={toggleCart}
                className="flex items-center gap-3 text-white hover:text-pink-400 transition-colors font-medium"
              >
                <ShoppingBag size={20} />
                Panier ({getTotalItems()})
              </button>
            </div>
          </div>
        )}
      </nav>
    </header>
  );
};

export default Header;