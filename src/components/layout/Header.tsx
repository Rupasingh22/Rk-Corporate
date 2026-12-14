import { AnimatePresence, motion } from 'framer-motion';
import { ArrowUpRight, Menu, X } from 'lucide-react';
import { useEffect, useState } from 'react';
import { Link, NavLink, useLocation } from 'react-router-dom';
import { CorporateLogo } from '../ui/CorporateLogo';

const navItems = [
  { to: '/', label: 'Home' },
  { to: '/about', label: 'About Us' },
  { to: '/services', label: 'Services' },
  { to: '/team', label: 'Our Team' },
  { to: '/contact', label: 'Contact Us' },
];

export function Header() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [openMenuPath, setOpenMenuPath] = useState<string | null>(null);
  const location = useLocation();
  const isMobileMenuOpen = openMenuPath === location.pathname;

  useEffect(() => {
    const onScroll = () => setIsScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    if (!isMobileMenuOpen) return;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setOpenMenuPath(null);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [isMobileMenuOpen]);

  return (
    <header
      className={`sticky top-0 z-50 w-full transition-all duration-300 ${
        isScrolled
          ? 'border-b border-silver-200 bg-white/95 shadow-editorial backdrop-blur-md'
          : 'border-b border-silver-200/70 bg-white/90 backdrop-blur-sm'
      }`}
    >
      <div className="container-editorial flex h-20 items-center justify-between gap-6">
        <Link
          to="/"
          aria-label="RKCorporate Home"
          onClick={() => setOpenMenuPath(null)}
          className="rounded-md focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-royal-600"
        >
          <CorporateLogo variant="dark" showTagline />
        </Link>

        {/* Desktop Navigation with Framer Motion layoutId active indicator */}
        <nav aria-label="Main navigation" className="hidden items-center gap-1 lg:flex">
          {navItems.map((item) => (
            <NavLink
              key={item.to}
              to={item.to}
              end={item.to === '/'}
              className={({ isActive }) =>
                `group relative px-4 py-2.5 text-sm font-semibold transition-colors duration-200 ${
                  isActive
                    ? 'text-midnight-900'
                    : 'text-slate-600 hover:text-midnight-900'
                }`
              }
            >
              {({ isActive }) => (
                <>
                  <span className="relative z-10">{item.label}</span>
                  {isActive ? (
                    <motion.span
                      layoutId="rkcorporate-active-nav"
                      transition={{ type: 'spring', stiffness: 420, damping: 34 }}
                      className="absolute inset-x-3 bottom-1 h-[2px] bg-royal-600"
                    />
                  ) : (
                    <span className="absolute inset-x-3 bottom-1 h-[2px] origin-left scale-x-0 bg-silver-300 transition-transform duration-300 group-hover:scale-x-100" />
                  )}
                </>
              )}
            </NavLink>
          ))}
        </nav>

        {/* Desktop CTA & Mobile Menu Toggle */}
        <div className="flex items-center gap-3">
          <Link to="/contact" className="group hidden sm:inline-flex btn-executive px-5 py-2.5">
            <span>Initiate Mandate</span>
            <ArrowUpRight className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
          </Link>

          <button
            type="button"
            aria-label={isMobileMenuOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={isMobileMenuOpen}
            aria-controls="mobile-navigation-drawer"
            onClick={() =>
              setOpenMenuPath((prev) => (prev === location.pathname ? null : location.pathname))
            }
            className="inline-flex h-11 w-11 items-center justify-center rounded-md border border-silver-200 bg-white text-midnight-900 transition-colors hover:border-royal-500 hover:bg-ice-50 lg:hidden"
          >
            {isMobileMenuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {/* Animated Mobile Navigation Drawer */}
      <AnimatePresence>
        {isMobileMenuOpen ? (
          <motion.div
            id="mobile-navigation-drawer"
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
            className="overflow-hidden border-t border-silver-200 bg-white lg:hidden"
          >
            <div className="container-editorial flex flex-col gap-1.5 py-5">
              {navItems.map((item) => (
                <NavLink
                  key={item.to}
                  to={item.to}
                  end={item.to === '/'}
                  onClick={() => setOpenMenuPath(null)}
                  className={({ isActive }) =>
                    `flex items-center justify-between rounded-md px-4 py-3 text-sm font-semibold transition-all ${
                      isActive
                        ? 'bg-ice-100 text-royal-600'
                        : 'text-slate-700 hover:bg-silver-50 hover:text-midnight-900'
                    }`
                  }
                >
                  {({ isActive }) => (
                    <>
                      <span>{item.label}</span>
                      {isActive ? (
                        <span className="h-1.5 w-1.5 rounded-full bg-royal-600" aria-hidden="true" />
                      ) : null}
                    </>
                  )}
                </NavLink>
              ))}
              <Link
                to="/contact"
                onClick={() => setOpenMenuPath(null)}
                className="btn-executive mt-3 w-full justify-center"
              >
                <span>Initiate Mandate</span>
                <ArrowUpRight className="h-4 w-4" />
              </Link>
            </div>
          </motion.div>
        ) : null}
      </AnimatePresence>
    </header>
  );
}
