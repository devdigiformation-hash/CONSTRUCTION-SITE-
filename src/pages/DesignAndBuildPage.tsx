import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { HardHat, Compass, Layers, ShieldCheck, CheckCircle2, ArrowRight, ChevronDown, Zap, FileSpreadsheet } from 'lucide-react';

export const DesignAndBuildPage: React.FC = () => {
  const [openFaq, setOpenFaq] = useState<number | null>(0);

  const faqs = [
    {
      q: "What is the primary commercial benefit of selecting Design & Build over traditional procurement?",
      a: "Design & Build establishes a single point of contractual responsibility with BuildRight. This eliminates contractor-designer disputes, mitigates variation claims, and allows early contractor involvement (ECI) to optimize constructability."
    },
    {
      q: "How does BuildRight safeguard the client's original architectural vision?",
      a: "We either retain your concept architect through novation under RIBA Stage 3/4 or deploy our trusted design team under strict adherence to your Employer’s Requirements (ERs), ensuring material quality is never compromised."
    },
    {
      q: "At what project stage should BuildRight be engaged for Design & Build?",
      a: "Ideally at RIBA Stage 1 (Preparation and Brief) or Stage 2 (Concept Design). Early engagement unlocks value engineering, enables long-lead procurement of plant and facade systems, and shortens overall project programmes."
    },
    {
      q: "How does BIM Level 2 prevent costly on-site clashes during construction?",
      a: "Our digital engineering department combines architectural, structural, and MEP models into an open IFC federated 3D environment. Automated clash detection identifies ductwork, pipe, and rebar intersections before fabrication begins."
    }
  ];

  return (
    <div className="pt-28 pb-20 bg-buildright-navy text-slate-100 min-h-screen">
      {/* Hero Section */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mb-16">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          <div className="lg:col-span-7 space-y-5">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-buildright-bronze/15 border border-buildright-bronze/30 text-buildright-champagne text-xs font-mono uppercase tracking-wider">
              <HardHat size={13} className="text-buildright-bronze" />
              <span>Service Detail • Integrated Turnkey Contracting</span>
            </div>
            <h1 className="text-4xl sm:text-6xl font-display font-extrabold text-white tracking-tight leading-tight">
              Design & Build
            </h1>
            <p className="text-slate-300 text-base sm:text-lg leading-relaxed">
              Unified design management, structural engineering, BIM coordination, and on-site delivery under a single JCT Design & Build contract. We de-risk planning, budget, and programme for developers and institutional clients.
            </p>
            <div className="flex flex-wrap items-center gap-4 pt-2">
              <Link
                to="/contact"
                className="px-6 py-3.5 rounded-xl bg-buildright-bronze hover:bg-buildright-bronzeLight text-white font-medium text-sm transition-all shadow-glow-bronze flex items-center gap-2"
              >
                <span>Discuss Design & Build Project</span>
                <ArrowRight size={16} />
              </Link>
              <Link
                to="/services"
                className="px-5 py-3.5 rounded-xl glass-panel hover:bg-white/10 text-slate-200 text-sm font-medium transition-all"
              >
                All Capabilities
              </Link>
            </div>
          </div>

          <div className="lg:col-span-5 h-80 sm:h-96 rounded-3xl overflow-hidden border border-buildright-bronze/30 shadow-2xl relative">
            <img
              src="/sequences/seq-03/optimized/frame_018.webp?v=br1"
              alt="BuildRight Design and Build Superstructure Model"
              className="w-full h-full object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-buildright-navy/80 via-transparent to-transparent pointer-events-none" />
            <div className="absolute bottom-4 left-4 right-4 p-3 rounded-xl glass-panel text-xs font-mono text-slate-300 flex items-center justify-between">
              <span>BIM RECONCILIATION</span>
              <span className="text-buildright-champagne">SUPERSTRUCTURE ASSEMBLY</span>
            </div>
          </div>
        </div>
      </div>

      {/* The D&B Turnkey Advantage */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mb-24">
        <div className="mb-12">
          <span className="text-xs font-mono uppercase tracking-widest text-buildright-champagne">
            Integrated Coordination
          </span>
          <h2 className="text-3xl font-display font-bold text-white mt-1">
            Why Choose BuildRight Design & Build?
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          <div className="p-8 rounded-2xl glass-card border border-white/5 space-y-4">
            <div className="p-3.5 rounded-xl bg-buildright-midnight text-buildright-bronze w-fit">
              <Compass size={22} />
            </div>
            <h3 className="text-xl font-bold text-white">Single-Point Accountability</h3>
            <p className="text-sm text-slate-300 leading-relaxed">
              We assume full legal, architectural, engineering, and statutory responsibility from initial concept validation through to handover. No split warranties or divided liabilities.
            </p>
            <div className="text-xs font-mono text-buildright-champagne pt-2">
              JCT Design & Build Standard
            </div>
          </div>

          <div className="p-8 rounded-2xl glass-card border border-white/5 space-y-4">
            <div className="p-3.5 rounded-xl bg-buildright-midnight text-buildright-gold w-fit">
              <Zap size={22} />
            </div>
            <h3 className="text-xl font-bold text-white">Value Engineering (VE)</h3>
            <p className="text-sm text-slate-300 leading-relaxed">
              Our structural estimating directors identify intelligent material substitutions, precast floor options, and modular facade panels to reduce construction costs without sacrificing architectural elegance.
            </p>
            <div className="text-xs font-mono text-buildright-gold pt-2">
              Average 8-12% Capital Efficiency
            </div>
          </div>

          <div className="p-8 rounded-2xl glass-card border border-white/5 space-y-4">
            <div className="p-3.5 rounded-xl bg-buildright-midnight text-buildright-lime w-fit">
              <FileSpreadsheet size={22} />
            </div>
            <h3 className="text-xl font-bold text-white">Guaranteed Maximum Price (GMP)</h3>
            <p className="text-sm text-slate-300 leading-relaxed">
              Upon finalization of the Employer’s Requirements and Contractor's Proposals, we offer transparent GMP structures providing institutional funders with absolute financial certainty.
            </p>
            <div className="text-xs font-mono text-buildright-lime pt-2">
              Fundable Commercial Assurance
            </div>
          </div>
        </div>
      </div>

      {/* 4-Stage D&B Process */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mb-24">
        <div className="p-8 sm:p-12 rounded-3xl glass-panel border border-buildright-bronze/30">
          <div className="max-w-2xl space-y-3 mb-10">
            <span className="text-xs font-mono uppercase tracking-widest text-buildright-champagne">
              Programme Roadmap
            </span>
            <h2 className="text-2xl sm:text-3xl font-display font-bold text-white">
              The BuildRight Design & Build Roadmap
            </h2>
            <p className="text-slate-300 text-sm">
              From employer brief translation to final digital asset handover.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
            <div className="p-5 rounded-2xl bg-buildright-midnight/80 border border-white/5 space-y-2">
              <div className="text-xs font-mono text-buildright-champagne">PHASE 01</div>
              <h4 className="text-base font-bold text-white">Brief & Feasibility</h4>
              <p className="text-xs text-slate-400">
                Detailed review of client brief, site boundary constraints, right of light assessments, and cost benchmarking.
              </p>
            </div>

            <div className="p-5 rounded-2xl bg-buildright-midnight/80 border border-white/5 space-y-2">
              <div className="text-xs font-mono text-buildright-champagne">PHASE 02</div>
              <h4 className="text-base font-bold text-white">BIM Coordination</h4>
              <p className="text-xs text-slate-400">
                Architectural, structural, and building services coordination using Revit & Navisworks clash-free federated models.
              </p>
            </div>

            <div className="p-5 rounded-2xl bg-buildright-midnight/80 border border-white/5 space-y-2">
              <div className="text-xs font-mono text-buildright-champagne">PHASE 03</div>
              <h4 className="text-base font-bold text-white">Procurement & Delivery</h4>
              <p className="text-xs text-slate-400">
                Early package placement for long-lead plant, facade units, and structural steelwork followed by on-site management.
              </p>
            </div>

            <div className="p-5 rounded-2xl bg-buildright-midnight/80 border border-white/5 space-y-2">
              <div className="text-xs font-mono text-buildright-champagne">PHASE 04</div>
              <h4 className="text-base font-bold text-white">Commissioning & COBie</h4>
              <p className="text-xs text-slate-400">
                Full seasonal MEP commissioning, acoustic validation, and COBie-compliant digital O&M handover for facilities teams.
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* FAQs */}
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 mb-24">
        <div className="text-center mb-10 space-y-2">
          <span className="text-xs font-mono uppercase tracking-widest text-buildright-champagne">
            Frequently Asked Questions
          </span>
          <h2 className="text-2xl sm:text-3xl font-display font-bold text-white">
            Design & Build Questions
          </h2>
        </div>

        <div className="space-y-4">
          {faqs.map((faq, idx) => (
            <div
              key={idx}
              className="rounded-2xl glass-card border border-white/5 overflow-hidden transition-colors"
            >
              <button
                onClick={() => setOpenFaq(openFaq === idx ? null : idx)}
                className="w-full p-5 sm:p-6 text-left flex items-center justify-between gap-4"
              >
                <span className="text-sm sm:text-base font-semibold text-white">
                  {faq.q}
                </span>
                <ChevronDown
                  size={18}
                  className={`text-buildright-champagne shrink-0 transition-transform duration-200 ${
                    openFaq === idx ? 'rotate-180' : ''
                  }`}
                />
              </button>
              {openFaq === idx && (
                <div className="px-5 sm:px-6 pb-6 text-sm text-slate-300 leading-relaxed border-t border-white/5 pt-4">
                  {faq.a}
                </div>
              )}
            </div>
          ))}
        </div>
      </div>

      {/* CTA Banner */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="p-8 sm:p-12 rounded-3xl bg-buildright-midnight border border-buildright-bronze/30 text-center space-y-6">
          <h3 className="text-2xl sm:text-4xl font-display font-bold text-white">
            Discuss Your Scheme with Our Design Directors
          </h3>
          <p className="text-slate-300 text-sm sm:text-base max-w-xl mx-auto">
            Book an initial feasibility workshop to assess your site parameters, planning status, and target construction budget.
          </p>
          <div className="pt-2">
            <Link
              to="/contact"
              className="inline-flex items-center gap-2 px-8 py-4 rounded-xl bg-buildright-bronze hover:bg-buildright-bronzeLight text-white font-medium text-sm transition-all shadow-glow-bronze"
            >
              <span>Arrange Design & Build Consultation</span>
              <ArrowRight size={16} />
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
};
