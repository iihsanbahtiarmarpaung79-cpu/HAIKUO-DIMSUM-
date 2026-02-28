import { useState, useEffect } from 'react';
import { Menu, X, ShoppingBag } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { Link, useLocation } from 'react-router-dom';
import { useCart } from '../context/CartContext';
import CartModal from './CartModal';

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const location = useLocation();
  const { itemCount } = useCart();

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { name: 'Home', href: '/#hero' },
    { name: 'Menu', href: '/#menu' },
    { name: 'About', href: '/#about' },
    { name: 'Location', href: '/#location' },
  ];

  const isAdminPage = location.pathname.startsWith('/admin');

  return (
    <nav
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled || isAdminPage ? 'bg-white/90 backdrop-blur-md shadow-sm py-4' : 'bg-transparent py-6'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center">
          {/* Logo */}
          <Link to="/" className="flex items-center gap-2 group">
            <div className="w-10 h-10 bg-red-800 rounded-full flex items-center justify-center text-amber-400 font-serif font-bold text-xl border-2 border-amber-400 group-hover:scale-105 transition-transform">
              H
            </div>
            <div className="flex flex-col">
              <span className={`font-serif font-bold text-xl leading-none tracking-wide ${scrolled || isAdminPage ? 'text-red-900' : 'text-red-900 lg:text-white'}`}>
                HAIKOU
              </span>
              <span className={`text-[10px] tracking-[0.2em] uppercase ${scrolled || isAdminPage ? 'text-gray-600' : 'text-gray-600 lg:text-white/80'}`}>
                Dimsum Petisah
              </span>
            </div>
          </Link>

          {/* Desktop Nav */}
          <div className="hidden md:flex items-center gap-8">
            {!isAdminPage && navLinks.map((link) => (
              <a
                key={link.name}
                href={link.href}
                className={`text-sm font-medium tracking-wide hover:text-amber-500 transition-colors ${
                  scrolled ? 'text-gray-800' : 'text-white'
                }`}
              >
                {link.name}
              </a>
            ))}
            
            <Link 
              to="/admin/login"
              className={`text-sm font-medium tracking-wide hover:text-amber-500 transition-colors ${
                scrolled || isAdminPage ? 'text-gray-800' : 'text-white'
              }`}
            >
              Admin
            </Link>

            <button
              onClick={() => setIsCartOpen(true)}
              className={`relative p-2 rounded-full hover:bg-white/10 transition-colors ${
                scrolled || isAdminPage ? 'text-gray-800' : 'text-white'
              }`}
            >
              <ShoppingBag className="w-6 h-6" />
              {itemCount > 0 && (
                <span className="absolute -top-1 -right-1 bg-amber-500 text-white text-xs font-bold w-5 h-5 flex items-center justify-center rounded-full shadow-sm">
                  {itemCount}
                </span>
              )}
            </button>

            <a 
              href="https://wa.me/6281265616818" 
              target="_blank" 
              rel="noopener noreferrer"
              className="bg-amber-500 hover:bg-amber-600 text-white px-6 py-2 rounded-full font-medium transition-colors text-sm"
            >
              Reserve Table
            </a>
          </div>

          {/* Mobile Menu Button */}
          <div className="flex items-center gap-4 md:hidden">
            <button
              onClick={() => setIsCartOpen(true)}
              className={`p-2 rounded-full relative ${
                scrolled || isAdminPage ? 'text-gray-800' : 'text-gray-800 lg:text-white'
              }`}
            >
              <ShoppingBag className="w-6 h-6" />
              {itemCount > 0 && (
                <span className="absolute -top-1 -right-1 bg-amber-500 text-white text-xs font-bold w-5 h-5 flex items-center justify-center rounded-full shadow-sm">
                  {itemCount}
                </span>
              )}
            </button>
            <button
              onClick={() => setIsOpen(!isOpen)}
              className={`p-2 rounded-lg ${
                scrolled || isAdminPage ? 'text-gray-800' : 'text-gray-800 lg:text-white'
              }`}
            >
              {isOpen ? <X /> : <Menu />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Nav */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            className="md:hidden bg-white border-t border-gray-100 overflow-hidden"
          >
            <div className="px-4 py-6 space-y-4 flex flex-col items-center">
              {!isAdminPage && navLinks.map((link) => (
                <a
                  key={link.name}
                  href={link.href}
                  onClick={() => setIsOpen(false)}
                  className="text-gray-800 font-medium text-lg hover:text-red-800"
                >
                  {link.name}
                </a>
              ))}
              <Link
                to="/admin/login"
                onClick={() => setIsOpen(false)}
                className="text-gray-800 font-medium text-lg hover:text-red-800"
              >
                Admin Login
              </Link>
              <a 
                href="https://wa.me/6281265616818"
                target="_blank"
                rel="noopener noreferrer"
                className="w-full bg-red-800 text-white py-3 rounded-xl font-medium mt-4 text-center"
              >
                Reserve Table
              </a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      <CartModal isOpen={isCartOpen} onClose={() => setIsCartOpen(false)} />
    </nav>
  );
}
