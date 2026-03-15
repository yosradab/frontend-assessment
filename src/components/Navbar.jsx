import React from 'react';
import { motion, AnimatePresence } from 'framer-motion';

const Navbar = () => {
  const [isLight, setIsLight] = React.useState(document.body.classList.contains('light-mode'));
  const [scrolled, setScrolled] = React.useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = React.useState(false);

  const toggleTheme = () => {
    const newIsLight = !isLight;
    setIsLight(newIsLight);
    document.body.classList.toggle('light-mode', newIsLight);
  };

  React.useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    
    const observer = new MutationObserver((mutations) => {
      mutations.forEach((mutation) => {
        if (mutation.attributeName === 'class') {
          setIsLight(document.body.classList.contains('light-mode'));
        }
      });
    });
    observer.observe(document.body, { attributes: true });
    
    return () => {
      window.removeEventListener('scroll', handleScroll);
      observer.disconnect();
    };
  }, [isLight]);

  const navLinks = ['Home', 'Labs', 'Case Studies', 'How it works', 'FAQ'];

  return (
    <nav className={`fixed top-0 left-0 w-full z-[100] flex justify-center px-4 transition-all duration-300 ${scrolled ? 'pt-4' : 'pt-8'}`}>
      <div 
        className="relative flex items-center justify-between px-6 w-full max-w-[1090px] transition-all duration-300 z-[101]"
        style={{
          height: scrolled ? '54px' : '64px',
          background: 'var(--nav-bg)',
          boxShadow: `inset 0px 2px 0px var(--nav-border), 0px 4px 17.2px ${isLight ? 'rgba(0,0,0,0.05)' : 'rgba(255,255,255,0.05)'}`,
          borderRadius: scrolled ? '15px' : '10px',
          backdropFilter: 'blur(12px)',
          border: '1px solid var(--nav-border)'
        }}
      >
        {/* LOGO */}
        <div className={`font-inter font-semibold transition-all duration-300 ${scrolled ? 'text-[22px]' : 'text-[28px]'} leading-[34px]`} style={{ color: 'var(--text-color)' }}>
          LOGO
        </div>

        {/* Desktop Links Container */}
        <div className="hidden md:flex flex-row items-center gap-[25px] absolute left-1/2 -translate-x-1/2">
          {navLinks.map((link) => (
            <a 
              key={link}
              href={`#${link.toLowerCase().replace(/\s+/g, '')}`} 
              className="font-poppins font-normal text-[14px] lg:text-[16px] transition-colors hover:opacity-80"
              style={{ color: 'var(--sub-text)' }}
            >
              {link}
            </a>
          ))}
        </div>

        {/* Contact & Theme Container */}
        <div className="flex items-center gap-3 md:gap-4">
          {/* Mobile Menu Toggle */}
          <button 
            className="md:hidden p-1"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            style={{ color: 'var(--text-color)' }}
          >
            {mobileMenuOpen ? (
               <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" /></svg>
            ) : (
               <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16m-7 6h7" /></svg>
            )}
          </button>

          {/* Theme Switcher Button */}
          <button 
            onClick={toggleTheme}
            className="flex items-center justify-center w-8 h-8 rounded-full border border-white/10 transition-all hover:bg-white/5"
            style={{ 
              color: 'var(--text-color)',
            }}
            title="Toggle Light/Dark Mode"
          >
            {isLight ? (
              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M20.354 15.354A9 9 0 018.646 3.646 9.003 9.003 0 0012 21a9.003 9.003 0 008.354-5.646z" />
              </svg>
            ) : (
              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                 <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 3v1m0 16v1m9-9h-1M4 12H3m15.364-6.364l-.707.707M6.343 17.657l-.707.707M17.657 17.657l-.707-.707M6.343 6.343l-.707-.707M14.5 12a2.5 2.5 0 11-5 0 2.5 2.5 0 015 0z" />
              </svg>
            )}
          </button>

          <div className="transition-all duration-300 hidden sm:block" style={{ width: scrolled ? '85px' : '94px', height: scrolled ? '28px' : '32px' }}>
            <button 
              className="w-full h-full flex items-center justify-center font-poppins font-semibold text-[10px] uppercase text-center cursor-pointer transition-transform hover:scale-105 relative overflow-hidden"
              style={{
                background: 'var(--cta-bg)', 
                color: 'var(--cta-text)',
                borderRadius: '8px',
                border: '1px solid var(--cta-border)'
              }}
            >
              GET IN TOUCH
              <div className="absolute bottom-[-2px] left-1/2 -translate-x-1/2 w-[60px] h-[4px] rounded-full blur-[4px]" style={{ background: '#FFFFFF', mixBlendMode: 'plus-lighter' }}></div>
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu Overlay */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            className="absolute top-[calc(100%+10px)] left-0 w-full px-4 md:hidden pointer-events-auto"
          >
            <div 
              className="flex flex-col gap-4 p-6 rounded-[20px]"
              style={{ 
                background: 'var(--nav-bg)', 
                backdropFilter: 'blur(20px)',
                border: '1px solid var(--nav-border)'
              }}
            >
              {navLinks.map((link) => (
                <a 
                  key={link}
                  href={`#${link.toLowerCase().replace(/\s+/g, '')}`} 
                  className="font-poppins text-[18px] font-medium transition-colors"
                  style={{ color: 'var(--text-color)' }}
                  onClick={() => setMobileMenuOpen(false)}
                >
                  {link}
                </a>
              ))}
              <button 
                className="mt-2 w-full h-[48px] flex items-center justify-center font-poppins font-semibold text-[14px] uppercase"
                style={{
                  background: 'var(--cta-bg)', 
                  color: 'var(--cta-text)',
                  borderRadius: '10px',
                }}
              >
                GET IN TOUCH
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
};

export default Navbar;
