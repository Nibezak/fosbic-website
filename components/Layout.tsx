import React, { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Menu, X } from 'lucide-react';

const Layout: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const location = useLocation();

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    window.scrollTo(0, 0);
    setIsMobileMenuOpen(false);
  }, [location.pathname]);

  const navLinks = [
    { name: 'Home', path: '/' },
    { name: 'About', path: '/about' },
    { name: 'Services', path: '/services' },
    { name: 'Commodities', path: '/commodities' },
    { name: 'Network', path: '/network' },
    { name: 'Contact', path: '/contact' },
  ];

  const isHome = location.pathname === '/';

  // Logic to determine header background class
  // If mobile menu is open, we want the header to be transparent so the black overlay is visible (or effectively black)
  // If scrolled or not home, black background.
  const headerClass = isMobileMenuOpen 
    ? 'bg-transparent py-2 border-transparent' 
    : (scrolled || !isHome)
      ? 'bg-fosbic-black py-2 border-white/10 shadow-lg'
      : 'bg-transparent py-6 border-transparent';

  return (
    <div className="flex flex-col min-h-screen bg-fosbic-light selection:bg-fosbic-bronze selection:text-white">
      {/* Main Navigation */}
      <header 
        className={`fixed top-0 w-full z-50 transition-all duration-300 ease-in-out border-b ${headerClass}`}
      >
        <div className="container mx-auto px-6 md:px-12 flex justify-between items-center">
          {/* Logo */}
          <Link to="/" className="z-50 group block">
             <img 
              src="https://i.ibb.co/S4s859Lx/image-removebg-preview-1.png" 
              alt="FOSBIC Logo" 
              className="h-24 w-auto object-contain transition-all duration-300"
            />
          </Link>

          {/* Desktop Menu */}
          <nav className="hidden lg:flex items-center space-x-8">
            {navLinks.map((link) => (
              <Link
                key={link.path}
                to={link.path}
                className={`text-xs uppercase tracking-widest font-medium transition-all hover:text-fosbic-bronze relative group text-white/90`}
              >
                {link.name}
                <span className="absolute -bottom-2 left-0 w-0 h-px bg-fosbic-bronze transition-all duration-300 group-hover:w-full"></span>
              </Link>
            ))}
            <Link 
              to="/contact" 
              className={`ml-4 px-6 py-2 border text-xs uppercase tracking-widest transition-all hover:bg-fosbic-bronze hover:border-fosbic-bronze hover:text-white border-white text-white`}
            >
              Get in Touch
            </Link>
          </nav>

          {/* Mobile Menu Button */}
          <button
            className={`lg:hidden z-50 transition-colors text-white`}
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
          >
            {isMobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>

        {/* Mobile Menu Overlay - Solid Black */}
        <div className={`fixed inset-0 bg-black z-40 transition-transform duration-500 ease-in-out transform ${isMobileMenuOpen ? 'translate-x-0' : 'translate-x-full'} lg:hidden`}>
          <div className="flex flex-col h-full justify-center px-12 space-y-8">
             <div className="absolute top-6 left-6">
                <img 
                  src="https://i.ibb.co/S4s859Lx/image-removebg-preview-1.png" 
                  alt="FOSBIC Logo" 
                  className="h-20 w-auto object-contain"
                />
             </div>
            {navLinks.map((link) => (
              <Link
                key={link.path}
                to={link.path}
                className="text-3xl font-serif text-white hover:text-fosbic-bronze transition-colors"
                onClick={() => setIsMobileMenuOpen(false)}
              >
                {link.name}
              </Link>
            ))}
            <div className="pt-8 border-t border-white/10 flex flex-col space-y-4">
              <Link to="/buyers" className="text-sm uppercase tracking-widest text-gray-400 hover:text-white" onClick={() => setIsMobileMenuOpen(false)}>For Buyers</Link>
              <Link to="/sellers" className="text-sm uppercase tracking-widest text-gray-400 hover:text-white" onClick={() => setIsMobileMenuOpen(false)}>For Sellers</Link>
            </div>
          </div>
        </div>
      </header>

      {/* Page Content */}
      <main className="flex-grow">
        {children}
      </main>

      {/* Footer */}
      <footer className="bg-fosbic-black text-white py-20 border-t border-white/10">
        <div className="container mx-auto px-6 md:px-12">
          <div className="flex flex-col md:flex-row justify-between items-start mb-20">
            <div className="mb-10 md:mb-0 max-w-md">
              <img 
                  src="https://i.ibb.co/S4s859Lx/image-removebg-preview-1.png" 
                  alt="FOSBIC Logo" 
                  className="h-28 w-auto object-contain mb-6 opacity-90"
              />
              <p className="text-gray-400 font-light leading-relaxed">
                Connect with global businesses. We are an international brokerage platform bridging the gap between legitimate buyers and sellers worldwide.
              </p>
            </div>
            <div className="flex flex-col md:flex-row gap-12 md:gap-24">
              <div>
                <h4 className="text-xs uppercase tracking-widest text-fosbic-bronze mb-6">Explore</h4>
                <ul className="space-y-4 text-sm text-gray-300 font-light">
                  <li><Link to="/about" className="hover:text-white transition-colors">About Us</Link></li>
                  <li><Link to="/services" className="hover:text-white transition-colors">Services</Link></li>
                  <li><Link to="/commodities" className="hover:text-white transition-colors">Commodities</Link></li>
                  <li><Link to="/network" className="hover:text-white transition-colors">Global Network</Link></li>
                </ul>
              </div>
              <div>
                <h4 className="text-xs uppercase tracking-widest text-fosbic-bronze mb-6">Legal</h4>
                <ul className="space-y-4 text-sm text-gray-300 font-light">
                  <li><Link to="/compliance" className="hover:text-white transition-colors">Compliance & KYC</Link></li>
                  <li><Link to="/process" className="hover:text-white transition-colors">Trading Process</Link></li>
                  <li><Link to="/compliance" className="hover:text-white transition-colors">Privacy Policy</Link></li>
                </ul>
              </div>
              <div>
                <h4 className="text-xs uppercase tracking-widest text-fosbic-bronze mb-6">Contact</h4>
                <ul className="space-y-4 text-sm text-gray-300 font-light">
                  <li className="flex items-center gap-2">Nairobi, Kenya</li>
                  <li>+254 070 646 4626</li>
                  <li>fosbiccompany@gmail.com</li>
                </ul>
              </div>
            </div>
          </div>

          <div className="flex flex-col md:flex-row justify-between items-center pt-8 border-t border-white/10 text-xs text-gray-500 uppercase tracking-widest">
            <p>© {new Date().getFullYear()} FOSBIC. All rights reserved.</p>
            <div className="flex items-center gap-2 mt-4 md:mt-0">
               <span>Designed for Excellence</span>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default Layout;