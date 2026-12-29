import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

const navLinks = [
  { name: 'Inicio', href: 'inicio' },
  { name: 'Sobre mí', href: 'sobre-mi' },
  { name: 'Conocimientos', href: 'conocimientos' },
  { name: 'Experiencia', href: 'experiencia' },
  { name: 'Proyectos', href: 'proyectos' },
  { name: 'Certificaciones', href: 'certificaciones' },
  { name: 'Testimonios', href: 'testimonios' },
];

const Navbar: React.FC = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [activeSection, setActiveSection] = useState('inicio');

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 36);

      const sectionIds = [...navLinks.map(l => l.href), 'contacto'];
      const scrollPos = window.scrollY + 140;
      for (let i = sectionIds.length - 1; i >= 0; i--) {
        const el = document.getElementById(sectionIds[i]);
        if (el && el.offsetTop <= scrollPos) {
          setActiveSection(sectionIds[i]);
          break;
        }
      }
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    handleScroll();
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleNavLinkClick = (e: React.MouseEvent<HTMLAnchorElement | HTMLButtonElement>, id: string) => {
    e.preventDefault();
    const element = document.getElementById(id);
    if (element) {
      const offset = 92;
      const bodyRect = document.body.getBoundingClientRect().top;
      const elementRect = element.getBoundingClientRect().top;
      const elementPosition = elementRect - bodyRect;
      const offsetPosition = elementPosition - offset;

      window.scrollTo({
        top: offsetPosition,
        behavior: 'smooth'
      });
      setActiveSection(id);
      setIsOpen(false);
    }
  };

  return (
    <header className="fixed top-0 left-0 w-full z-50 px-4 sm:px-6 pt-3 sm:pt-4 pointer-events-none">
      <div
        className={`pointer-events-auto max-w-7xl mx-auto rounded-2xl transition-all duration-300 border ${
          scrolled
            ? 'bg-dark-bg/80 backdrop-blur-xl border-white/10 shadow-[0_12px_40px_rgba(0,0,0,0.45)] px-4 sm:px-6 py-2.5'
            : 'bg-dark-bg/45 backdrop-blur-md border-white/[0.06] px-4 sm:px-6 py-3.5'
        }`}
      >
        <div className="flex items-center justify-between gap-4">
          {/* Brand */}
          <motion.button
            type="button"
            initial={{ opacity: 0, x: -16 }}
            animate={{ opacity: 1, x: 0 }}
            onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
            className="flex items-center gap-3 cursor-pointer group shrink-0 text-left"
            aria-label="Ir al inicio"
          >
            <div className="w-9 h-9 rounded-xl bg-gradient-to-br from-primary-500 to-blue-700 flex items-center justify-center text-white shadow-lg shadow-primary-500/25 ring-1 ring-white/15 group-hover:scale-105 transition-transform">
              <span className="material-symbols-outlined text-[20px]">terminal</span>
            </div>
            <div className="flex flex-col leading-none">
              <span className="text-[15px] font-extrabold tracking-tight text-white hidden sm:block">
                Davide Contreras
              </span>
              <span className="text-[15px] font-extrabold tracking-tight text-white sm:hidden">
                DC Tech
              </span>
              <span className="text-[10px] font-semibold uppercase tracking-[0.16em] text-primary-400/90 hidden sm:block mt-0.5">
                DC Technology
              </span>
            </div>
          </motion.button>

          {/* Desktop Navigation */}
          <nav aria-label="Navegación principal" className="hidden lg:flex items-center gap-1 bg-white/[0.03] border border-white/[0.06] rounded-xl p-1">
            {navLinks.map((link) => {
              const isActive = activeSection === link.href;
              return (
                <a
                  key={link.name}
                  href={`#${link.href}`}
                  onClick={(e) => handleNavLinkClick(e, link.href)}
                  className={`relative px-3.5 py-1.5 text-[13px] font-medium rounded-lg transition-colors cursor-pointer ${
                    isActive ? 'text-white' : 'text-slate-400 hover:text-white'
                  }`}
                >
                  {isActive && (
                    <motion.span
                      layoutId="activeNavPill"
                      transition={{ type: 'spring', stiffness: 380, damping: 32 }}
                      className="absolute inset-0 rounded-lg bg-white/10 border border-white/10 shadow-sm -z-10"
                    />
                  )}
                  {link.name}
                </a>
              );
            })}
          </nav>

          {/* Right Action + Mobile Toggle */}
          <div className="flex items-center gap-2.5 shrink-0">
            <a
              href="#contacto"
              onClick={(e) => handleNavLinkClick(e, 'contacto')}
              className="hidden sm:inline-flex items-center gap-1.5 h-9 px-4 rounded-xl bg-primary-500 hover:bg-primary-600 text-white text-[13px] font-semibold transition-all shadow-lg shadow-primary-500/20 ring-1 ring-white/15 hover:shadow-primary-500/35"
            >
              <span>Contactar</span>
              <span className="material-symbols-outlined text-[16px]">arrow_outward</span>
            </a>

            <button
              type="button"
              className="lg:hidden w-9 h-9 rounded-xl bg-white/[0.06] border border-white/10 flex items-center justify-center text-white hover:bg-white/10 transition-colors"
              onClick={() => setIsOpen(!isOpen)}
              aria-label={isOpen ? 'Cerrar menú' : 'Abrir menú'}
              aria-expanded={isOpen}
            >
              <span className="material-symbols-outlined text-[22px]">
                {isOpen ? 'close' : 'menu'}
              </span>
            </button>
          </div>
        </div>

        {/* Mobile Menu */}
        <AnimatePresence>
          {isOpen && (
            <motion.nav
              aria-label="Navegación móvil"
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: 'auto' }}
              exit={{ opacity: 0, height: 0 }}
              transition={{ duration: 0.25 }}
              className="lg:hidden overflow-hidden"
            >
              <div className="flex flex-col pt-4 pb-2 mt-3 border-t border-white/10 gap-1">
                {navLinks.map((link) => {
                  const isActive = activeSection === link.href;
                  return (
                    <a
                      key={link.name}
                      href={`#${link.href}`}
                      onClick={(e) => handleNavLinkClick(e, link.href)}
                      className={`flex items-center justify-between px-3.5 py-2.5 rounded-xl text-sm font-medium transition-colors ${
                        isActive
                          ? 'bg-primary-500/15 text-white border border-primary-500/30'
                          : 'text-slate-300 hover:text-white hover:bg-white/5'
                      }`}
                    >
                      <span>{link.name}</span>
                      {isActive && <span className="w-1.5 h-1.5 rounded-full bg-primary-400" />}
                    </a>
                  );
                })}
                <a
                  href="#contacto"
                  onClick={(e) => handleNavLinkClick(e, 'contacto')}
                  className="mt-2 flex items-center justify-center gap-2 h-11 rounded-xl bg-primary-500 hover:bg-primary-600 text-white text-sm font-semibold transition-all shadow-lg shadow-primary-500/20"
                >
                  <span>Contactar</span>
                  <span className="material-symbols-outlined text-[18px]">arrow_outward</span>
                </a>
              </div>
            </motion.nav>
          )}
        </AnimatePresence>
      </div>
    </header>
  );
};

export default Navbar;
