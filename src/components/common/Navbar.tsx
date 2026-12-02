import React, { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Menu, X, ChevronDown, Phone, ArrowRight, ShieldCheck, Building, Wrench, HardHat } from 'lucide-react';

export const Navbar: React.FC = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [servicesDropdown, setServicesDropdown] = useState(false);
  const location = useLocation();

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 30);
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Close menus on route change
  useEffect(() => {
    setMobileMenuOpen(false);
    setServicesDropdown(false);
  }, [location.pathname]);

  // Close menus on Escape key
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setMobileMenuOpen(false);
        setServicesDropdown(false);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, []);

  const isActive = (path: string) => {
    if (path === '/' && location.pathname === '/') return true;
    if (path !== '/' && location.pathname.startsWith(path)) return true;
    return false;
  };

  return (
    <header
      className={`fixed top-0 inset-x-0 z-50 transition-all duration-300 ${
        isScrolled
          ? 'bg-buildright-navy/90 backdrop-blur-xl border-b border-buildright-bronze/20 shadow-glass py-3'
          : 'bg-transparent py-5'
      }`}
    >
      <div className="max-w-[1680px] mx-auto px-4 sm:px-6 lg:px-8 xl:px-12 flex items-center justify-between">
        {/* Brand Logo & Name */}
        <Link to="/" className="flex items-center gap-3 group">
          <div className="relative w-11 h-11 rounded-lg overflow-hidden border border-buildright-bronze/40 p-0.5 bg-buildright-midnight shadow-md">
            <img
              src="/logo.jpg"
              alt="BuildRight UK Construction"
              className="w-full h-full object-cover transition-transform group-hover:scale-105"
            />
          </div>
          <div className="flex flex-col">
            <span className="font-display font-extrabold text-xl tracking-tight text-white group-hover:text-buildright-champagne transition-colors">
              Build<span className="text-buildright-bronze">Right</span>
            </span>
            <span className="text-[9px] font-mono tracking-widest text-slate-400 uppercase">
              UK Construction & Engineering
            </span>
          </div>
        </Link>

        {/* Desktop Navigation Links */}
        <nav className="hidden md:flex items-center gap-1 lg:gap-2">
          <Link
            to="/"
            className={`px-3 py-2 rounded-lg text-sm font-medium transition-colors ${
              isActive('/') && location.pathname === '/'
                ? 'text-white bg-white/5 border border-buildright-bronze/30'
                : 'text-slate-300 hover:text-white hover:bg-white/5'
            }`}
          >
            Home
          </Link>

          {/* Services Dropdown */}
          <div
            className="relative"
            onMouseEnter={() => setServicesDropdown(true)}
            onMouseLeave={() => setServicesDropdown(false)}
            onBlur={(e) => {
              if (!e.currentTarget.contains(e.relatedTarget as Node | null)) {
                setServicesDropdown(false);
              }
            }}
          >
            <div className="flex items-center">
              <Link
                to="/services"
                onFocus={() => setServicesDropdown(true)}
                className={`pl-3 pr-1.5 py-2 rounded-l-lg text-sm font-medium transition-colors ${
                  isActive('/services')
                    ? 'text-white bg-white/5 border-y border-l border-buildright-bronze/30'
                    : 'text-slate-300 hover:text-white hover:bg-white/5'
                }`}
              >
                Services
              </Link>
              <button
                type="button"
                onClick={() => setServicesDropdown((prev) => !prev)}
                aria-label="Toggle Services Menu"
                aria-expanded={servicesDropdown}
                className={`pl-1 pr-2.5 py-2.5 rounded-r-lg text-sm font-medium transition-colors ${
                  isActive('/services')
                    ? 'text-white bg-white/5 border-y border-r border-buildright-bronze/30'
                    : 'text-slate-300 hover:text-white hover:bg-white/5'
                }`}
              >
                <ChevronDown size={14} className={`transition-transform duration-200 ${servicesDropdown ? 'rotate-180' : ''}`} />
              </button>
            </div>

            {servicesDropdown && (
              <div className="absolute top-full left-0 mt-1 w-72 rounded-2xl glass-panel border border-buildright-bronze/30 shadow-2xl p-2 z-50">
                <Link
                  to="/services/commercial-construction"
                  className="flex items-start gap-3 p-3 rounded-xl hover:bg-buildright-midnight/80 transition-colors group"
                >
                  <div className="p-2 rounded-lg bg-buildright-bronze/20 text-buildright-champagne group-hover:bg-buildright-bronze group-hover:text-white transition-colors">
                    <Building size={16} />
                  </div>
                  <div>
                    <div className="text-xs font-semibold text-white group-hover:text-buildright-champagne">
                      Commercial Construction
                    </div>
                    <div className="text-[11px] text-slate-400 mt-0.5">
                      Ground-up commercial developments & high-rise towers
                    </div>
                  </div>
                </Link>

                <Link
                  to="/services/design-and-build"
                  className="flex items-start gap-3 p-3 rounded-xl hover:bg-buildright-midnight/80 transition-colors group"
                >
                  <div className="p-2 rounded-lg bg-buildright-bronze/20 text-buildright-champagne group-hover:bg-buildright-bronze group-hover:text-white transition-colors">
                    <HardHat size={16} />
                  </div>
                  <div>
                    <div className="text-xs font-semibold text-white group-hover:text-buildright-champagne">
                      Design & Build
                    </div>
                    <div className="text-[11px] text-slate-400 mt-0.5">
                      Turnkey architectural & engineering coordination
                    </div>
                  </div>
                </Link>

                <Link
                  to="/services/refurbishment-and-fit-out"
                  className="flex items-start gap-3 p-3 rounded-xl hover:bg-buildright-midnight/80 transition-colors group"
                >
                  <div className="p-2 rounded-lg bg-buildright-bronze/20 text-buildright-champagne group-hover:bg-buildright-bronze group-hover:text-white transition-colors">
                    <Wrench size={16} />
                  </div>
                  <div>
                    <div className="text-xs font-semibold text-white group-hover:text-buildright-champagne">
                      Refurbishment & Fit-Out
                    </div>
                    <div className="text-[11px] text-slate-400 mt-0.5">
                      Cat A / Cat B commercial upgrades & modernization
                    </div>
                  </div>
                </Link>
              </div>
            )}
          </div>

          <Link
            to="/projects"
            className={`px-3 py-2 rounded-lg text-sm font-medium transition-colors ${
              isActive('/projects')
                ? 'text-white bg-white/5 border border-buildright-bronze/30'
                : 'text-slate-300 hover:text-white hover:bg-white/5'
            }`}
          >
            Projects
          </Link>

          <Link
            to="/about"
            className={`px-3 py-2 rounded-lg text-sm font-medium transition-colors ${
              isActive('/about')
                ? 'text-white bg-white/5 border border-buildright-bronze/30'
                : 'text-slate-300 hover:text-white hover:bg-white/5'
            }`}
          >
            About
          </Link>

          <Link
            to="/contact"
            className={`px-3 py-2 rounded-lg text-sm font-medium transition-colors ${
              isActive('/contact')
                ? 'text-white bg-white/5 border border-buildright-bronze/30'
                : 'text-slate-300 hover:text-white hover:bg-white/5'
            }`}
          >
            Contact
          </Link>
        </nav>

        {/* Action Button & Contact Link */}
        <div className="hidden lg:flex items-center gap-4">
          <a
            href="tel:+442079460892"
            className="flex items-center gap-2 text-xs font-mono text-slate-300 hover:text-buildright-champagne transition-colors"
          >
            <Phone size={13} className="text-buildright-bronze" />
            <span>+44 (0)20 7946 0892</span>
          </a>
          <Link
            to="/contact"
            className="px-4 py-2.5 rounded-xl bg-buildright-bronze hover:bg-buildright-bronzeLight text-white font-medium text-xs tracking-wide transition-all shadow-glow-bronze flex items-center gap-1.5"
          >
            <span>Consultation</span>
            <ArrowRight size={14} />
          </Link>
        </div>

        {/* Mobile Menu Button */}
        <button
          type="button"
          onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          className="md:hidden p-2 rounded-xl text-slate-300 hover:text-white hover:bg-white/5 transition-colors border border-white/10"
          aria-label="Toggle Navigation Menu"
          aria-expanded={mobileMenuOpen}
        >
          {mobileMenuOpen ? <X size={22} /> : <Menu size={22} />}
        </button>
      </div>

      {/* Mobile Drawer Navigation */}
      {mobileMenuOpen && (
        <div className="md:hidden glass-panel border-b border-buildright-bronze/25 px-4 pt-3 pb-6 mt-3 space-y-3 max-h-[calc(100vh-80px)] overflow-y-auto">
          <Link
            to="/"
            className="block px-3 py-2.5 rounded-xl text-sm font-medium text-slate-200 hover:bg-white/5"
          >
            Home
          </Link>
          <Link
            to="/services"
            className="block px-3 py-2.5 rounded-xl text-sm font-medium text-slate-200 hover:bg-white/5"
          >
            All Services
          </Link>
          <div className="pl-4 space-y-1.5 border-l-2 border-buildright-bronze/30 ml-2">
            <Link
              to="/services/commercial-construction"
              className="block px-3 py-1.5 text-xs text-slate-300 hover:text-buildright-champagne"
            >
              • Commercial Construction
            </Link>
            <Link
              to="/services/design-and-build"
              className="block px-3 py-1.5 text-xs text-slate-300 hover:text-buildright-champagne"
            >
              • Design & Build
            </Link>
            <Link
              to="/services/refurbishment-and-fit-out"
              className="block px-3 py-1.5 text-xs text-slate-300 hover:text-buildright-champagne"
            >
              • Refurbishment & Fit-Out
            </Link>
          </div>
          <Link
            to="/projects"
            className="block px-3 py-2.5 rounded-xl text-sm font-medium text-slate-200 hover:bg-white/5"
          >
            Projects Portfolio
          </Link>
          <Link
            to="/about"
            className="block px-3 py-2.5 rounded-xl text-sm font-medium text-slate-200 hover:bg-white/5"
          >
            About BuildRight
          </Link>
          <Link
            to="/contact"
            className="block px-3 py-2.5 rounded-xl text-sm font-medium text-slate-200 hover:bg-white/5"
          >
            Contact & Tender Enquiries
          </Link>

          <div className="pt-2">
            <Link
              to="/contact"
              className="w-full py-3 rounded-xl bg-buildright-bronze hover:bg-buildright-bronzeLight text-white font-medium text-xs tracking-wide text-center flex items-center justify-center gap-2"
            >
              <span>Request Project Tender</span>
              <ArrowRight size={14} />
            </Link>
          </div>
        </div>
      )}
    </header>
  );
};
