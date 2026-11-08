import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { Building2, Layers, ShieldCheck, CheckCircle2, ArrowRight, HelpCircle, ChevronDown, Award, HardHat, Compass } from 'lucide-react';

export const CommercialConstructionPage: React.FC = () => {
  const [openFaq, setOpenFaq] = useState<number | null>(0);

  const faqs = [
    {
      q: "What typical contract forms does BuildRight operate under for commercial builds?",
      a: "We predominantly operate under JCT Design and Build, JCT Standard Building Contract (with or without quantities), and NEC4 Engineering and Construction Contract (ECC) Option A or C."
    },
    {
      q: "How does BuildRight handle sub-surface ground risk in central London?",
      a: "Our geotechnical engineers carry out comprehensive ground-penetrating radar (GPR) surveys, continuous borehole sampling, unexploded ordnance (UXO) assessments, and Thames Water asset coordination before piling commences."
    },
    {
      q: "Can BuildRight deliver projects aiming for BREEAM Outstanding or WELL certification?",
      a: "Yes. We incorporate low-carbon Cemfree/GGBS concrete mixes, recycled structural steel, photovoltaic canopies, and strict site waste diversion targets to satisfy rigorous BREEAM and WELL building standards."
    },
    {
      q: "How are crane and logistics logistics managed on congested urban sites?",
      a: "We develop 4D logistics simulations detailing crane radius oversailing agreements, timed delivery booking systems, and out-of-hours concrete pours in strict collaboration with Transport for London (TfL) and local borough councils."
    }
  ];

  return (
    <div className="pt-28 pb-20 bg-buildright-navy text-slate-100 min-h-screen">
      {/* Hero Section */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mb-16">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          <div className="lg:col-span-7 space-y-5">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-buildright-bronze/15 border border-buildright-bronze/30 text-buildright-champagne text-xs font-mono uppercase tracking-wider">
              <Building2 size={13} className="text-buildright-bronze" />
              <span>Service Detail • Commercial High-Rise & Mixed-Use</span>
            </div>
            <h1 className="text-4xl sm:text-6xl font-display font-extrabold text-white tracking-tight leading-tight">
              Commercial Construction
            </h1>
            <p className="text-slate-300 text-base sm:text-lg leading-relaxed">
              Main contractor execution for multi-storey commercial developments, high-density residential towers, and civic headquarters. We coordinate ground engineering, post-tensioned concrete frames, and precision curtain walling.
            </p>
            <div className="flex flex-wrap items-center gap-4 pt-2">
              <Link
                to="/contact"
                className="px-6 py-3.5 rounded-xl bg-buildright-bronze hover:bg-buildright-bronzeLight text-white font-medium text-sm transition-all shadow-glow-bronze flex items-center gap-2"
              >
                <span>Discuss Commercial Tender</span>
                <ArrowRight size={16} />
              </Link>
              <Link
                to="/projects"
                className="px-5 py-3.5 rounded-xl glass-panel hover:bg-white/10 text-slate-200 text-sm font-medium transition-all"
              >
                View BuildRight Tower
              </Link>
            </div>
          </div>

          <div className="lg:col-span-5 h-80 sm:h-96 rounded-3xl overflow-hidden border border-buildright-bronze/30 shadow-2xl relative">
            <img
              src="/sequences/seq-02/optimized/frame_040.webp?v=br1"
              alt="BuildRight Commercial Foundation and Concrete Pumping"
              className="w-full h-full object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-buildright-navy/80 via-transparent to-transparent pointer-events-none" />
            <div className="absolute bottom-4 left-4 right-4 p-3 rounded-xl glass-panel text-xs font-mono text-slate-300 flex items-center justify-between">
              <span>SITE PHOTO: SE1 EMBANKMENT</span>
              <span className="text-buildright-champagne">FOUNDATION WORKS</span>
            </div>
          </div>
        </div>
      </div>

      {/* Scope of Works Grid */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mb-24">
        <div className="mb-12">
          <span className="text-xs font-mono uppercase tracking-widest text-buildright-champagne">
            Main Contractor Scope
          </span>
          <h2 className="text-3xl font-display font-bold text-white mt-1">
            End-to-End Structural Delivery
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          <div className="p-8 rounded-2xl glass-card border border-white/5 space-y-4">
            <div className="p-3.5 rounded-xl bg-buildright-midnight text-buildright-bronze w-fit">
              <Layers size={22} />
            </div>
            <h3 className="text-xl font-bold text-white">Substructure & Ground Engineering</h3>
            <p className="text-sm text-slate-300 leading-relaxed">
              Secant and contiguous piled retaining walls, deep ground anchors, multi-level basement excavation, and dewatering schemes adjacent to sensitive river and rail infrastructure.
            </p>
            <ul className="space-y-2 text-xs text-slate-400 pt-2">
              <li className="flex items-center gap-2">
                <CheckCircle2 size={13} className="text-buildright-bronze" />
                <span>1,200mm diameter CFA and bored rotary piling</span>
              </li>
              <li className="flex items-center gap-2">
                <CheckCircle2 size={13} className="text-buildright-bronze" />
                <span>Waterproof tanking to BS 8102 Type A/B/C</span>
              </li>
              <li className="flex items-center gap-2">
                <CheckCircle2 size={13} className="text-buildright-bronze" />
                <span>Automated piezometer ground telemetry</span>
              </li>
            </ul>
          </div>

          <div className="p-8 rounded-2xl glass-card border border-white/5 space-y-4">
            <div className="p-3.5 rounded-xl bg-buildright-midnight text-buildright-gold w-fit">
              <HardHat size={22} />
            </div>
            <h3 className="text-xl font-bold text-white">Superstructure Frame Erection</h3>
            <p className="text-sm text-slate-300 leading-relaxed">
              Post-tensioned concrete slabs, slip-form and jump-form central elevator cores, and hybrid structural steelwork engineered for rapid floor cycling and long column-free spans.
            </p>
            <ul className="space-y-2 text-xs text-slate-400 pt-2">
              <li className="flex items-center gap-2">
                <CheckCircle2 size={13} className="text-buildright-gold" />
                <span>Rapid 6-day per floor structural cycling</span>
              </li>
              <li className="flex items-center gap-2">
                <CheckCircle2 size={13} className="text-buildright-gold" />
                <span>Post-tensioning strands with zero-shrink grouting</span>
              </li>
              <li className="flex items-center gap-2">
                <CheckCircle2 size={13} className="text-buildright-gold" />
                <span>Self-climbing hydraulic safety screens</span>
              </li>
            </ul>
          </div>

          <div className="p-8 rounded-2xl glass-card border border-white/5 space-y-4">
            <div className="p-3.5 rounded-xl bg-buildright-midnight text-buildright-lime w-fit">
              <ShieldCheck size={22} />
            </div>
            <h3 className="text-xl font-bold text-white">Curtain Walling & MEP Handover</h3>
            <p className="text-sm text-slate-300 leading-relaxed">
              Unitized double and triple-glazed curtain wall facades, champagne bronze louvres, and full shell-and-core mechanical, electrical, and sprinkler plantroom coordination.
            </p>
            <ul className="space-y-2 text-xs text-slate-400 pt-2">
              <li className="flex items-center gap-2">
                <CheckCircle2 size={13} className="text-buildright-lime" />
                <span>CWCT tested facade envelope waterproofing</span>
              </li>
              <li className="flex items-center gap-2">
                <CheckCircle2 size={13} className="text-buildright-lime" />
                <span>Centralized BMS with thermal energy metering</span>
              </li>
              <li className="flex items-center gap-2">
                <CheckCircle2 size={13} className="text-buildright-lime" />
                <span>BREEAM Outstanding certification delivery</span>
              </li>
            </ul>
          </div>
        </div>
      </div>

      {/* Safety & QA Protocol */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mb-24">
        <div className="p-8 sm:p-12 rounded-3xl glass-panel border border-buildright-bronze/30">
          <div className="max-w-3xl space-y-4 mb-8">
            <span className="text-xs font-mono uppercase tracking-widest text-buildright-champagne">
              Rigorous Site Governance
            </span>
            <h2 className="text-2xl sm:text-3xl font-display font-bold text-white">
              Zero-Harm Health, Safety & Quality Protocol
            </h2>
            <p className="text-slate-300 text-sm leading-relaxed">
              Every BuildRight site operates under verified ISO 9001 (Quality), ISO 14001 (Environmental), and ISO 45001 (Occupational Health & Safety) systems. Every operative on site holds valid CSCS and CPCS qualifications.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 pt-4 border-t border-white/10">
            <div className="space-y-1">
              <div className="text-sm font-semibold text-white">100% Induction & Daily Briefings</div>
              <div className="text-xs text-slate-400">Activity-specific RAMS reviews conducted prior to every shift.</div>
            </div>
            <div className="space-y-1">
              <div className="text-sm font-semibold text-white">Independent QA Audits</div>
              <div className="text-xs text-slate-400">Regular third-party inspections of steel reinforcement and concrete cubes.</div>
            </div>
            <div className="space-y-1">
              <div className="text-sm font-semibold text-white">Bespoke Environmental Plan</div>
              <div className="text-xs text-slate-400">Continuous acoustic and particulate dust sensors logged online 24/7.</div>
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
            Commercial Construction FAQs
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
            Commence Your Commercial Procurement
          </h3>
          <p className="text-slate-300 text-sm sm:text-base max-w-xl mx-auto">
            Contact our commercial tendering division to review site drawings, programme milestones, or submit an expression of interest.
          </p>
          <div className="pt-2">
            <Link
              to="/contact"
              className="inline-flex items-center gap-2 px-8 py-4 rounded-xl bg-buildright-bronze hover:bg-buildright-bronzeLight text-white font-medium text-sm transition-all shadow-glow-bronze"
            >
              <span>Submit Commercial Tender RFP</span>
              <ArrowRight size={16} />
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
};
