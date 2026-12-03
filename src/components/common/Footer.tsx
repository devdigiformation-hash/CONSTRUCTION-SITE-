import React from 'react';
import { Link } from 'react-router-dom';
import { ShieldCheck, Award, Leaf, Building2, MapPin, Mail, Phone, ArrowUpRight } from 'lucide-react';

export const Footer: React.FC = () => {
  return (
    <footer className="w-full bg-buildright-darkest border-t border-buildright-bronze/20 text-slate-400 pt-16 pb-12">
      <div className="max-w-[1680px] mx-auto px-4 sm:px-6 lg:px-8 xl:px-12">
        {/* Top Badges & Accreditations Banner */}
        <div className="pb-12 border-b border-white/5 grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-4 sm:gap-6 text-center">
          <div className="flex flex-col items-center gap-2 p-3 rounded-xl glass-card">
            <ShieldCheck size={20} className="text-buildright-bronze" />
            <span className="text-xs font-semibold text-white">ISO 9001</span>
            <span className="text-[10px] text-slate-500 uppercase font-mono">Quality Certified</span>
          </div>
          <div className="flex flex-col items-center gap-2 p-3 rounded-xl glass-card">
            <Leaf size={20} className="text-buildright-lime" />
            <span className="text-xs font-semibold text-white">BREEAM</span>
            <span className="text-[10px] text-slate-500 uppercase font-mono">Outstanding Rated</span>
          </div>
          <div className="flex flex-col items-center gap-2 p-3 rounded-xl glass-card">
            <Award size={20} className="text-buildright-gold" />
            <span className="text-xs font-semibold text-white">CIOB Chartered</span>
            <span className="text-[10px] text-slate-500 uppercase font-mono">Building Company</span>
          </div>
          <div className="flex flex-col items-center gap-2 p-3 rounded-xl glass-card">
            <Building2 size={20} className="text-buildright-bronze" />
            <span className="text-xs font-semibold text-white">Considerate</span>
            <span className="text-[10px] text-slate-500 uppercase font-mono">Constructors</span>
          </div>
          <div className="flex flex-col items-center gap-2 p-3 rounded-xl glass-card">
            <ShieldCheck size={20} className="text-buildright-bronze" />
            <span className="text-xs font-semibold text-white">SafeContractor</span>
            <span className="text-[10px] text-slate-500 uppercase font-mono">Health & Safety</span>
          </div>
          <div className="flex flex-col items-center gap-2 p-3 rounded-xl glass-card">
            <Leaf size={20} className="text-buildright-lime" />
            <span className="text-xs font-semibold text-white">ISO 14001</span>
            <span className="text-[10px] text-slate-500 uppercase font-mono">Environmental</span>
          </div>
        </div>

        {/* Main Footer Links & Company Information */}
        <div className="py-12 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-10">
          {/* Brand Info */}
          <div className="lg:col-span-2 space-y-4">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-lg overflow-hidden border border-buildright-bronze/40 p-0.5 bg-buildright-midnight">
                <img src="/logo.jpg" alt="BuildRight Logo" className="w-full h-full object-cover" />
              </div>
              <span className="font-display font-extrabold text-2xl tracking-tight text-white">
                Build<span className="text-buildright-bronze">Right</span>
              </span>
            </div>
            <p className="text-sm text-slate-400 leading-relaxed max-w-md">
              BuildRight is a preeminent British construction contractor specializing in high-specification commercial towers, structural engineering coordination, and integrated turnkey design & build projects across Greater London and the UK.
            </p>
            <div className="text-xs font-mono text-slate-500 pt-2 space-y-1">
              <div>Registered in England & Wales • Company No. 09482154</div>
              <div>UK Head Office: One Canada Square, Canary Wharf, London E14 5AA</div>
            </div>
          </div>

          {/* Core Services Links */}
          <div className="space-y-3">
            <h4 className="text-xs font-mono text-buildright-champagne uppercase tracking-wider font-semibold">
              Core Capabilities
            </h4>
            <ul className="space-y-2 text-sm">
              <li>
                <Link to="/services/commercial-construction" className="hover:text-white transition-colors flex items-center gap-1 group">
                  <span>Commercial Construction</span>
                  <ArrowUpRight size={12} className="opacity-0 group-hover:opacity-100 transition-opacity" />
                </Link>
              </li>
              <li>
                <Link to="/services/design-and-build" className="hover:text-white transition-colors flex items-center gap-1 group">
                  <span>Design & Build</span>
                  <ArrowUpRight size={12} className="opacity-0 group-hover:opacity-100 transition-opacity" />
                </Link>
              </li>
              <li>
                <Link to="/services/refurbishment-and-fit-out" className="hover:text-white transition-colors flex items-center gap-1 group">
                  <span>Refurbishment & Fit-Out</span>
                  <ArrowUpRight size={12} className="opacity-0 group-hover:opacity-100 transition-opacity" />
                </Link>
              </li>
              <li>
                <Link to="/services" className="hover:text-white transition-colors flex items-center gap-1 group">
                  <span>Pre-Construction & BIM</span>
                  <ArrowUpRight size={12} className="opacity-0 group-hover:opacity-100 transition-opacity" />
                </Link>
              </li>
              <li>
                <Link to="/services" className="hover:text-white transition-colors flex items-center gap-1 group">
                  <span>Structural Engineering</span>
                  <ArrowUpRight size={12} className="opacity-0 group-hover:opacity-100 transition-opacity" />
                </Link>
              </li>
            </ul>
          </div>

          {/* Quick Navigation */}
          <div className="space-y-3">
            <h4 className="text-xs font-mono text-buildright-champagne uppercase tracking-wider font-semibold">
              Company
            </h4>
            <ul className="space-y-2 text-sm">
              <li>
                <Link to="/projects" className="hover:text-white transition-colors">
                  Projects Portfolio
                </Link>
              </li>
              <li>
                <Link to="/about" className="hover:text-white transition-colors">
                  About BuildRight
                </Link>
              </li>
              <li>
                <Link to="/about" className="hover:text-white transition-colors">
                  Health & Safety Charter
                </Link>
              </li>
              <li>
                <Link to="/about" className="hover:text-white transition-colors">
                  BREEAM Sustainability
                </Link>
              </li>
              <li>
                <Link to="/contact" className="hover:text-white transition-colors">
                  Tender Inquiries
                </Link>
              </li>
            </ul>
          </div>

          {/* London Office Contact */}
          <div className="space-y-3">
            <h4 className="text-xs font-mono text-buildright-champagne uppercase tracking-wider font-semibold">
              London Office
            </h4>
            <div className="space-y-2.5 text-xs text-slate-300">
              <div className="flex items-start gap-2">
                <MapPin size={14} className="text-buildright-bronze shrink-0 mt-0.5" />
                <span>Level 28, One Canada Square, London E14 5AA</span>
              </div>
              <div className="flex items-center gap-2">
                <Phone size={14} className="text-buildright-bronze shrink-0" />
                <a href="tel:+442079460892" className="hover:text-buildright-champagne transition-colors">
                  +44 (0)20 7946 0892
                </a>
              </div>
              <div className="flex items-center gap-2">
                <Mail size={14} className="text-buildright-bronze shrink-0" />
                <a href="mailto:tenders@buildright.co.uk" className="hover:text-buildright-champagne transition-colors">
                  tenders@buildright.co.uk
                </a>
              </div>
            </div>
            <div className="pt-2">
              <Link
                to="/contact"
                className="inline-block px-4 py-2 rounded-lg bg-buildright-midnight border border-buildright-bronze/30 text-buildright-champagne text-xs font-medium hover:bg-buildright-bronze hover:text-white transition-all"
              >
                Submit RFP / Tender
              </Link>
            </div>
          </div>
        </div>

        {/* Bottom Disclaimer & Legal */}
        <div className="pt-8 border-t border-white/5 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-slate-500">
          <div>
            &copy; {new Date().getFullYear()} BuildRight Construction Ltd. All rights reserved.
          </div>
          <div className="flex items-center gap-6">
            <span className="text-[11px]">UK Precision Engineering & Landmark Contracting</span>
            <Link to="/contact" className="hover:text-slate-300">Privacy Policy</Link>
            <Link to="/contact" className="hover:text-slate-300">Terms of Engagement</Link>
          </div>
        </div>
      </div>
    </footer>
  );
};
