import { Link, useLocation } from 'react-router-dom';
import { motion } from 'motion/react';
import { Menu, X } from 'lucide-react';
import { useState, useEffect } from 'react';
import { firebaseService, GlobalSettings } from '../services/firebaseService';

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [settings, setSettings] = useState<GlobalSettings | null>(null);
  const location = useLocation();

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener('scroll', handleScroll);
    
    firebaseService.getGlobalSettings().then(setSettings);
    
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { name: 'Home', path: '/' },
    { name: 'Demo', path: '/demo' },
    { name: 'Case Studies', path: '/case-studies' },
    { name: 'Contact', path: '/contact' },
  ];

  return (
    <nav className={`fixed w-full z-50 transition-all duration-500 ${scrolled ? 'py-3' : 'py-6'}`}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className={`transition-all duration-500 rounded-[2rem] px-6 py-3 flex justify-between items-center ${scrolled ? 'glass shadow-xl' : 'bg-transparent'}`}>
          <Link to="/" className="flex items-center space-x-3 group">
            <motion.div 
              whileHover={{ rotate: 10, scale: 1.1 }}
              className="w-10 h-10 flex items-center justify-center bg-brand/10 rounded-xl p-1.5 border border-brand/20 group-hover:border-brand/50 transition-colors"
            >
              <img 
                src={settings?.logo || "https://lh3.googleusercontent.com/d/1A1zuz18oeAo0RqmYinMwNZYAXmRFPZFM"} 
                alt={`${settings?.companyName || 'Weblozy'} Logo`} 
                className="w-full h-full object-contain"
                referrerPolicy="no-referrer"
              />
            </motion.div>
            <span className="text-2xl font-bold tracking-tighter text-text group-hover:text-brand transition-colors">{settings?.companyName || 'Weblozy'}</span>
          </Link>

          {/* Desktop Nav */}
          <div className="hidden md:flex items-center space-x-1">
            {navLinks.map((link) => (
              <Link
                key={link.name}
                to={link.path}
                className={`px-4 py-2 text-sm font-medium transition-all rounded-full hover:bg-brand/5 ${location.pathname === link.path ? 'text-brand bg-brand/10' : 'text-text-muted hover:text-text'}`}
              >
                {link.name}
              </Link>
            ))}
            <div className="w-px h-6 bg-border mx-4" />
            <Link
              to="/login"
              className="bg-brand text-white px-6 py-2.5 rounded-full text-sm font-bold hover:bg-brand-hover transition-all shadow-lg shadow-brand/20 hover:shadow-brand/40 hover:-translate-y-0.5 active:translate-y-0"
            >
              Login
            </Link>
          </div>

          {/* Mobile Menu Button */}
          <div className="md:hidden">
            <button onClick={() => setIsOpen(!isOpen)} className="text-text-muted">
              {isOpen ? <X /> : <Menu />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Nav */}
      {isOpen && (
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          className="md:hidden bg-bg border-t border-border absolute w-full left-0 py-4 px-4 shadow-xl"
        >
          <div className="flex flex-col space-y-4">
            {navLinks.map((link) => (
              <Link
                key={link.name}
                to={link.path}
                onClick={() => setIsOpen(false)}
                className={`text-lg font-medium ${location.pathname === link.path ? 'text-brand' : 'text-text-muted'}`}
              >
                {link.name}
              </Link>
            ))}
            <Link
              to="/contact"
              onClick={() => setIsOpen(false)}
              className="bg-brand text-white px-5 py-3 rounded-xl text-center font-medium"
            >
              Get Started
            </Link>
          </div>
        </motion.div>
      )}
    </nav>
  );
}
