import React from 'react';
import { Link } from 'react-router-dom';
import { ShieldCheck, Award, Leaf, Building2, HardHat, CheckCircle2, ArrowRight, Compass, Target, Clock } from 'lucide-react';

export const AboutPage: React.FC = () => {
  return (
    <div className="pt-28 pb-20 bg-buildright-navy text-slate-100 min-h-screen">
      {/* Hero Section */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mb-16">
        <div className="max-w-3xl space-y-4">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-buildright-bronze/15 border border-buildright-bronze/30 text-buildright-champagne text-xs font-mono uppercase tracking-wider">
            <Compass size={13} className="text-buildright-bronze" />
            <span>British Construction Heritage & Discipline</span>
          </div>
          <h1 className="text-4xl sm:text-6xl font-display font-extrabold text-white tracking-tight leading-tight">
            About BuildRight
          </h1>
          <p className="text-slate-300 text-base sm:text-lg leading-relaxed">
            BuildRight is a privately owned British principal contractor delivering high-specification commercial structures, high-rise towers, and integrated design & build projects across Greater London and the United Kingdom.
          </p>
        </div>
      </div>

      {/* Philosophy & Purpose Split */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mb-24">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          <div className="lg:col-span-6 space-y-6">
            <span className="text-xs font-mono uppercase tracking-widest text-buildright-champagne">
              Our Core Philosophy
            </span>
            <h2 className="text-3xl sm:text-4xl font-display font-bold text-white tracking-tight">
              Engineering Precision From Ground to Crown
            </h2>
            <p className="text-slate-300 text-sm sm:text-base leading-relaxed">
              We operate under the conviction that iconic architecture requires uncompromised structural discipline. We bridge the gap between bold design ambition and practical on-site constructability.
            </p>
            <p className="text-slate-300 text-sm sm:text-base leading-relaxed">
              By investing heavily in direct engineering oversight, real-time BIM clash resolution, and established UK specialist supply chains, BuildRight delivers projects on programme, within budget, and to exemplary safety standards.
            </p>

            <div className="grid grid-cols-2 gap-4 pt-4">
              <div className="p-4 rounded-xl glass-card border border-white/5 space-y-1">
                <Target size={18} className="text-buildright-bronze" />
                <h4 className="text-sm font-semibold text-white">Direct Supervision</h4>
                <p className="text-xs text-slate-400">Full-time chartered site directors on every active contract.</p>
              </div>
              <div className="p-4 rounded-xl glass-card border border-white/5 space-y-1">
                <Clock size={18} className="text-buildright-gold" />
                <h4 className="text-sm font-semibold text-white">Programme Certainty</h4>
                <p className="text-xs text-slate-400">4D time-sequenced logistics minimizing critical-path delays.</p>
              </div>
            </div>
          </div>

          <div className="lg:col-span-6 h-80 sm:h-96 rounded-3xl overflow-hidden border border-buildright-bronze/30 shadow-2xl relative">
            <img
              src="/sequences/seq-01/optimized/frame_040.webp?v=br1"
              alt="BuildRight London Construction Site Groundwork"
              className="w-full h-full object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-buildright-navy/80 via-transparent to-transparent pointer-events-none" />
            <div className="absolute bottom-4 left-4 right-4 p-3 rounded-xl glass-panel text-xs font-mono text-slate-300 flex items-center justify-between">
              <span>CANARY WHARF & SE1 EMBANKMENT</span>
              <span className="text-buildright-champagne">GROUNDWORK IN PROGRESS</span>
            </div>
          </div>
        </div>
      </div>

      {/* 4 Pillars of Excellence */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mb-24">
        <div className="text-center max-w-2xl mx-auto mb-14 space-y-3">
          <span className="text-xs font-mono uppercase tracking-widest text-buildright-champagne">
            Operating Standards
          </span>
          <h2 className="text-2xl sm:text-3xl font-display font-bold text-white">
            The Pillars of Our Contracting Integrity
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
          <div className="p-6 rounded-2xl glass-card border border-white/5 space-y-3">
            <div className="p-3 rounded-xl bg-buildright-midnight text-buildright-bronze w-fit">
              <ShieldCheck size={20} />
            </div>
            <h4 className="text-base font-bold text-white">Health & Safety First</h4>
            <p className="text-xs text-slate-400 leading-relaxed">
              SafeContractor and ISO 45001 certified. We enforce a non-negotiable zero-harm standard across every subcontractor and operative.
            </p>
          </div>

          <div className="p-6 rounded-2xl glass-card border border-white/5 space-y-3">
            <div className="p-3 rounded-xl bg-buildright-midnight text-buildright-lime w-fit">
              <Leaf size={20} />
            </div>
            <h4 className="text-base font-bold text-white">BREEAM Sustainability</h4>
            <p className="text-xs text-slate-400 leading-relaxed">
              Targeting zero carbon in construction through low-cement binders, recycled aggregates, and 98%+ landfill diversion rates.
            </p>
          </div>

          <div className="p-6 rounded-2xl glass-card border border-white/5 space-y-3">
            <div className="p-3 rounded-xl bg-buildright-midnight text-buildright-gold w-fit">
              <Award size={20} />
            </div>
            <h4 className="text-base font-bold text-white">Craftsmanship Discipline</h4>
            <p className="text-xs text-slate-400 leading-relaxed">
              Precision tolerances on curved glass, bronze fins, post-tensioned slabs, and exposed architectural finishes.
            </p>
          </div>

          <div className="p-6 rounded-2xl glass-card border border-white/5 space-y-3">
            <div className="p-3 rounded-xl bg-buildright-midnight text-buildright-champagne w-fit">
              <Building2 size={20} />
            </div>
            <h4 className="text-base font-bold text-white">Supply Chain Strength</h4>
            <p className="text-xs text-slate-400 leading-relaxed">
              Vetted UK tier-1 specialist subcontractors in piling, precast concrete, curtain walling, structural steel, and building services.
            </p>
          </div>
        </div>
      </div>

      {/* Corporate Registration & Transparency */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="p-8 sm:p-12 rounded-3xl glass-panel border border-buildright-bronze/30 flex flex-col md:flex-row items-center justify-between gap-8">
          <div className="space-y-2 max-w-xl">
            <div className="text-xs font-mono text-buildright-champagne uppercase">
              Transparency & Verification
            </div>
            <h3 className="text-2xl sm:text-3xl font-display font-bold text-white">
              Verified British Corporate Standing
            </h3>
            <p className="text-sm text-slate-300">
              BuildRight operates in full compliance with the UK Building Safety Act 2022, Construction (Design and Management) Regulations 2015, and British Standards.
            </p>
          </div>
          <Link
            to="/contact"
            className="px-6 py-3.5 rounded-xl bg-buildright-bronze hover:bg-buildright-bronzeLight text-white font-medium text-sm transition-all shadow-glow-bronze whitespace-nowrap flex items-center gap-2"
          >
            <span>Contact Commercial Team</span>
            <ArrowRight size={16} />
          </Link>
        </div>
      </div>
    </div>
  );
};
