import React from 'react';
import { Link } from 'react-router-dom';
import { Building2, HardHat, Wrench, Layers, Compass, ShieldCheck, CheckCircle2, ArrowRight, Sparkles, FileText } from 'lucide-react';
import { ServiceCard } from '../components/services/ServiceCard';

export const ServicesPage: React.FC = () => {
  return (
    <div className="pt-28 pb-20 bg-buildright-navy text-slate-100 min-h-screen">
      {/* Services Header */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mb-16">
        <div className="max-w-3xl space-y-4">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-buildright-bronze/15 border border-buildright-bronze/30 text-buildright-champagne text-xs font-mono uppercase tracking-wider">
            <Compass size={13} className="text-buildright-bronze" />
            <span>Core Capabilities & Procurement</span>
          </div>
          <h1 className="text-4xl sm:text-6xl font-display font-extrabold text-white tracking-tight leading-tight">
            Comprehensive Construction Services
          </h1>
          <p className="text-slate-300 text-base sm:text-lg leading-relaxed">
            From prime London high-rise commercial developments to complex live-environment fit-outs, BuildRight provides disciplined project governance, advanced structural engineering, and end-to-end delivery certainty.
          </p>
        </div>
      </div>

      {/* 3 Main Detailed Service Offerings */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mb-24">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          <ServiceCard
            id="commercial-construction"
            title="Commercial Construction"
            subtitle="Ground-Up High-Rise Developments"
            description="Full main contractor responsibility for commercial office buildings, multi-level towers, and mixed-use urban complexes from site enabling to handover."
            deliverables={[
              "Substructure deep piling & groundworks",
              "Reinforced concrete & post-tensioned cores",
              "Acoustic curved curtain walling & bronze fins",
              "Full MEP plantroom commissioning"
            ]}
            metrics="Flagship Capacity • 850,000+ sq ft"
            icon={<Building2 size={24} />}
            link="/services/commercial-construction"
            badge="Detail Page Available"
          />

          <ServiceCard
            id="design-and-build"
            title="Design & Build"
            subtitle="Integrated Turnkey Delivery"
            description="Unified single-point accountability harmonizing architectural vision, structural engineering, BIM coordination, procurement, and construction."
            deliverables={[
              "Early architectural feasibility & massing",
              "BIM Level 2 federated digital twin model",
              "Transparent cost & programme risk mitigation",
              "Full planning & building control approvals"
            ]}
            metrics="Single Contract • Turnkey Assurance"
            icon={<HardHat size={24} />}
            link="/services/design-and-build"
            badge="Detail Page Available"
          />

          <ServiceCard
            id="refurbishment-and-fit-out"
            title="Refurbishment & Fit-Out"
            subtitle="High-Spec Cat A & Cat B Interiors"
            description="Transforming existing commercial properties into world-class working environments through structural reconfiguration, plant upgrades, and luxury finishes."
            deliverables={[
              "Cat A base-build refurbishment & MEP",
              "Cat B customized commercial corporate suites",
              "Structural facade replacement & fenestration",
              "Live building phased delivery logistics"
            ]}
            metrics="Rapid Handover • Minimal Disruption"
            icon={<Wrench size={24} />}
            link="/services/refurbishment-and-fit-out"
            badge="Detail Page Available"
          />
        </div>
      </div>

      {/* Additional Supporting Contracting Disciplines */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mb-24">
        <div className="text-center max-w-2xl mx-auto mb-12 space-y-3">
          <span className="text-xs font-mono uppercase tracking-widest text-buildright-champagne">
            Specialist Disciplines
          </span>
          <h2 className="text-2xl sm:text-3xl font-display font-bold text-white">
            Integrated Technical Disciplines
          </h2>
          <p className="text-slate-400 text-sm">
            Our in-house technical directors support every project stage with specialized engineering capabilities.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          <div className="p-6 rounded-2xl glass-card border border-white/5 space-y-3">
            <div className="p-3 rounded-xl bg-buildright-midnight text-buildright-bronze w-fit">
              <Layers size={20} />
            </div>
            <h4 className="text-base font-bold text-white">Pre-Construction & Feasibility</h4>
            <p className="text-xs text-slate-400 leading-relaxed">
              Early engagement cost planning, geotechnical boreholes, constructability reviews, and logistics phasing.
            </p>
          </div>

          <div className="p-6 rounded-2xl glass-card border border-white/5 space-y-3">
            <div className="p-3 rounded-xl bg-buildright-midnight text-buildright-lime w-fit">
              <Sparkles size={20} />
            </div>
            <h4 className="text-base font-bold text-white">BIM Level 2 Coordination</h4>
            <p className="text-xs text-slate-400 leading-relaxed">
              Full clash detection, 4D programme scheduling, and 5D cost-loaded building information modelling.
            </p>
          </div>

          <div className="p-6 rounded-2xl glass-card border border-white/5 space-y-3">
            <div className="p-3 rounded-xl bg-buildright-midnight text-buildright-gold w-fit">
              <ShieldCheck size={20} />
            </div>
            <h4 className="text-base font-bold text-white">BREEAM & Decarbonization</h4>
            <p className="text-xs text-slate-400 leading-relaxed">
              Low-embodied-carbon concrete, recycled structural steel, photovoltaic integration, and air permeability testing.
            </p>
          </div>

          <div className="p-6 rounded-2xl glass-card border border-white/5 space-y-3">
            <div className="p-3 rounded-xl bg-buildright-midnight text-buildright-champagne w-fit">
              <FileText size={20} />
            </div>
            <h4 className="text-base font-bold text-white">JCT & NEC Procurement</h4>
            <p className="text-xs text-slate-400 leading-relaxed">
              Experienced administration under JCT Design and Build, Standard Building Contract, and NEC4 Engineering options.
            </p>
          </div>
        </div>
      </div>

      {/* CTA Section */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="p-8 sm:p-12 rounded-3xl glass-panel border border-buildright-bronze/30 flex flex-col md:flex-row items-center justify-between gap-8">
          <div className="space-y-2 max-w-xl">
            <h3 className="text-2xl sm:text-3xl font-display font-bold text-white">
              Request a Formal Capability Presentation
            </h3>
            <p className="text-sm text-slate-300">
              Our pre-construction directors are ready to discuss your development scheme, budget benchmarks, and procurement pathway.
            </p>
          </div>
          <Link
            to="/contact"
            className="px-6 py-3.5 rounded-xl bg-buildright-bronze hover:bg-buildright-bronzeLight text-white font-medium text-sm transition-all shadow-glow-bronze whitespace-nowrap flex items-center gap-2"
          >
            <span>Book Consultation</span>
            <ArrowRight size={16} />
          </Link>
        </div>
      </div>
    </div>
  );
};
