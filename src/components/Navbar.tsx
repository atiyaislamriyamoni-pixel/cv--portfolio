import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Download, Menu, X } from 'lucide-react';
import { PROFILE } from '../data/portfolioData';

interface NavbarProps {
  onOpenCv: () => void;
}

const NAV_LINKS = [
  { label: 'Home', href: '#home' },
  { label: 'Projects', href: '#projects' },
  { label: 'About / CV', href: '#about' },
  { label: 'Contact', href: '#contact' },
];

export function Navbar({ onOpenCv }: NavbarProps) {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [activeId, setActiveId] = useState('home');

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 24);
      const sectionIds = ['home', 'about', 'projects', 'contact'];
      const scrollPos = window.scrollY + 180;
      for (let i = sectionIds.length - 1; i >= 0; i--) {
        const el = document.getElementById(sectionIds[i]);
        if (el && el.offsetTop <= scrollPos) {
          setActiveId(sectionIds[i]);
          break;
        }
      }
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const handleLinkClick = () => {
    setMobileOpen(false);
  };

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-all duration-300 no-print ${
        scrolled
          ? 'bg-[#121214]/88 backdrop-blur-xl border-b border-white/[0.08] shadow-[0_8px_30px_rgba(0,0,0,0.45)]'
          : 'bg-[#121214]/55 backdrop-blur-md border-b border-transparent'
      }`}
    >
      <div className="mx-auto flex h-[72px] max-w-6xl items-center justify-between gap-6 px-5 sm:px-8">
        {/* Brand Zone */}
        <a
          href="#home"
          className="font-display text-sm sm:text-base font-bold tracking-[0.06em] whitespace-nowrap shrink-0 text-[#F5F3F0] transition-colors hover:text-[#FFD700]"
        >
          <span className="text-gradient-pink-gold">{PROFILE.brandMark}</span>
        </a>

        {/* Navigation Zone */}
        <nav
          aria-label="Primary Navigation"
          className="hidden md:flex items-center gap-8"
        >
          {NAV_LINKS.map((link) => {
            const id = link.href.slice(1);
            const isActive = activeId === id;
            return (
              <a
                key={link.href}
                href={link.href}
                className={`relative py-1 text-sm font-medium whitespace-nowrap shrink-0 transition-colors ${
                  isActive
                    ? 'text-[#F5F3F0]'
                    : 'text-[#B0ABA5] hover:text-[#F5F3F0]'
                }`}
              >
                {link.label}
                <span
                  aria-hidden="true"
                  className={`absolute inset-x-0 -bottom-0.5 h-[2px] rounded-full bg-gradient-to-r from-[#FF2E93] to-[#FFD700] transition-transform duration-200 origin-left ${
                    isActive ? 'scale-x-100' : 'scale-x-0'
                  }`}
                />
              </a>
            );
          })}
        </nav>

        {/* Primary Action Zone */}
        <div className="flex items-center gap-3 shrink-0">
          <button
            type="button"
            onClick={onOpenCv}
            className="hidden sm:inline-flex items-center gap-2 rounded-full px-5 py-2.5 text-sm font-semibold text-white whitespace-nowrap shrink-0 cursor-pointer btn-neon-gradient"
          >
            <Download className="h-4 w-4 shrink-0" aria-hidden="true" />
            <span>Download CV</span>
          </button>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={mobileOpen}
            className="inline-flex md:hidden h-11 w-11 items-center justify-center rounded-xl border border-white/10 bg-white/[0.04] text-[#F5F3F0] transition-colors hover:border-[#FF2E93]/50 hover:text-[#FFD700] cursor-pointer"
          >
            {mobileOpen ? (
              <X className="h-5 w-5" aria-hidden="true" />
            ) : (
              <Menu className="h-5 w-5" aria-hidden="true" />
            )}
          </button>
        </div>
      </div>

      {/* Mobile Drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.nav
            aria-label="Mobile Navigation"
            initial={{ opacity: 0, y: -12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -12 }}
            transition={{ duration: 0.22, ease: [0.16, 1, 0.3, 1] }}
            className="md:hidden border-t border-white/[0.08] bg-[#151519]/96 backdrop-blur-xl px-5 pb-6 pt-4 shadow-2xl"
          >
            <div className="flex flex-col gap-1">
              {NAV_LINKS.map((link) => {
                const isActive = activeId === link.href.slice(1);
                return (
                  <a
                    key={link.href}
                    href={link.href}
                    onClick={handleLinkClick}
                    className={`flex min-h-[44px] items-center rounded-xl px-3 text-base font-medium transition-colors ${
                      isActive
                        ? 'bg-[#FF2E93]/12 text-[#FFD700]'
                        : 'text-[#D6D1CB] hover:bg-white/[0.05] hover:text-white'
                    }`}
                  >
                    {link.label}
                  </a>
                );
              })}
            </div>
            <button
              type="button"
              onClick={() => {
                setMobileOpen(false);
                onOpenCv();
              }}
              className="mt-4 flex min-h-[46px] w-full items-center justify-center gap-2 rounded-full px-5 text-sm font-semibold text-white cursor-pointer btn-neon-gradient"
            >
              <Download className="h-4 w-4 shrink-0" aria-hidden="true" />
              <span>Download CV</span>
            </button>
          </motion.nav>
        )}
      </AnimatePresence>
    </header>
  );
}
