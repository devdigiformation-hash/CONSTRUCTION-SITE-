import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { Wrench, Layers, ShieldCheck, CheckCircle2, ArrowRight, ChevronDown, RefreshCw, Sparkles, Building2 } from 'lucide-react';

export const RefurbishmentFitOutPage: React.FC = () => {
  const [openFaq, setOpenFaq] = useState<number | null>(0);

  const faqs = [
    {
      q: "What is the key difference between Cat A and Cat B commercial fit-outs?",
      a: "Cat A delivers the landlord base-build: raised access flooring, suspended acoustic ceilings, primary MEP services, and core finishes ready for tenant letting. Cat B completes the bespoke occupier interior: private offices, meeting suites, acoustic pods, IT infrastructure, branding, and luxury finishes."
    },
    {
      q: "How does BuildRight minimize disturbance to existing tenants in occupied buildings?",
      a: "We deploy strict live-environment protocols: acoustic acoustic enclosures around demolition zones, noisy-works curfews, dedicated freight elevator booking windows, and negative-pressure air scrubbers to contain particulate dust."
    },
    {
      q: "Can BuildRight perform structural modifications to existing concrete and steel buildings?",
      a: "Yes. Our structural works include cutting new atrium openings, adding rooftop steel extensions, reinforcing post-tensioned floor slabs with carbon fiber polymers (CFRP), and installing new passenger lift shafts."
    },
    {
      q: "How do your refurbishment projects improve a building's EPC and sustainability ratings?",
      a: "We replace obsolete gas heating with high-efficiency VRF heat pumps, install intelligent LED daylight-harvesting lighting, upgrade facade double-glazing, and integrate smart IoT metering to propel assets from EPC D/E to EPC A/B."
    }
  ];

  return (
    <div className="pt-28 pb-20 bg-buildright-navy text-slate-100 min-h-screen">
      {/* Hero Section */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mb-16">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          <div className="lg:col-span-7 space-y-5">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-buildright-bronze/15 border border-buildright-bronze/30 text-buildright-champagne text-xs font-mono uppercase tracking-wider">
              <Wrench size={13} className="text-buildright-bronze" />
              <span>Service Detail • Commercial Refurbishment & Fit-Out</span>
            </div>
            <h1 className="text-4xl sm:text-6xl font-display font-extrabold text-white tracking-tight leading-tight">
              Refurbishment & Fit-Out
            </h1>
            <p className="text-slate-300 text-base sm:text-lg leading-relaxed">
              Transforming aging commercial real estate into high-performing, sustainable workplaces. We deliver Category A landlord modernizations, bespoke Category B headquarters, and major structural retrofits in prime London assets.
            </p>
            <div className="flex flex-wrap items-center gap-4 pt-2">
              <Link
                to="/contact"
                className="px-6 py-3.5 rounded-xl bg-buildright-bronze hover:bg-buildright-bronzeLight text-white font-medium text-sm transition-all shadow-glow-bronze flex items-center gap-2"
              >
                <span>Request Fit-Out Consultation</span>
                <ArrowRight size={16} />
              </Link>
              <Link
                to="/services"
                className="px-5 py-3.5 rounded-xl glass-panel hover:bg-white/10 text-slate-200 text-sm font-medium transition-all"
              >
                All Services
              </Link>
            </div>
          </div>

          <div className="lg:col-span-5 h-80 sm:h-96 rounded-3xl overflow-hidden border border-buildright-bronze/30 shadow-2xl relative">
            <img
              src="/sequences/seq-04/optimized/frame_018.webp?v=br1"
              alt="BuildRight Commercial Facade and Refurbishment Handover"
              className="w-full h-full object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-buildright-navy/80 via-transparent to-transparent pointer-events-none" />
            <div className="absolute bottom-4 left-4 right-4 p-3 rounded-xl glass-panel text-xs font-mono text-slate-300 flex items-center justify-between">
              <span>PODIUM LEVEL FINISH</span>
              <span className="text-buildright-champagne">COMMERCIAL UPGRADE</span>
            </div>
          </div>
        </div>
      </div>

      {/* Scope of Fit-Out Offerings */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mb-24">
        <div className="mb-12">
          <span className="text-xs font-mono uppercase tracking-widest text-buildright-champagne">
            Turnkey Delivery Scope
          </span>
          <h2 className="text-3xl font-display font-bold text-white mt-1">
            Fit-Out & Modernization Capabilities
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          <div className="p-8 rounded-2xl glass-card border border-white/5 space-y-4">
            <div className="p-3.5 rounded-xl bg-buildright-midnight text-buildright-bronze w-fit">
              <Building2 size={22} />
            </div>
            <h3 className="text-xl font-bold text-white">Cat A Base-Build Fit-Out</h3>
            <p className="text-sm text-slate-300 leading-relaxed">
              Complete strip-out and re-provision of raised access floors, suspended metal tile ceilings, perimeter heating/cooling, primary electrical distribution, and core landlord toilets.
            </p>
            <ul className="space-y-2 text-xs text-slate-400 pt-2">
              <li className="flex items-center gap-2">
                <CheckCircle2 size={13} className="text-buildright-bronze" />
                <span>Heavy-grade raised access floor systems (PSA certified)</span>
              </li>
              <li className="flex items-center gap-2">
                <CheckCircle2 size={13} className="text-buildright-bronze" />
                <span>4-pipe fan coil unit (FCU) mechanical re-distribution</span>
              </li>
              <li className="flex items-center gap-2">
                <CheckCircle2 size={13} className="text-buildright-bronze" />
                <span>Superloo cubicles & limestone washrooms</span>
              </li>
            </ul>
          </div>

          <div className="p-8 rounded-2xl glass-card border border-white/5 space-y-4">
            <div className="p-3.5 rounded-xl bg-buildright-midnight text-buildright-gold w-fit">
              <Sparkles size={22} />
            </div>
            <h3 className="text-xl font-bold text-white">Cat B Corporate Interior Fit-Out</h3>
            <p className="text-sm text-slate-300 leading-relaxed">
              Bespoke workplace fit-outs including executive boardrooms, acoustic glass partitioning, commercial catering kitchens, comms rooms with UPS backup, and artisanal joinery.
            </p>
            <ul className="space-y-2 text-xs text-slate-400 pt-2">
              <li className="flex items-center gap-2">
                <CheckCircle2 size={13} className="text-buildright-gold" />
                <span>Double-glazed acoustic partitions up to 54dB Rw</span>
              </li>
              <li className="flex items-center gap-2">
                <CheckCircle2 size={13} className="text-buildright-gold" />
                <span>Custom reception desks & feature bronze cladding</span>
              </li>
              <li className="flex items-center gap-2">
                <CheckCircle2 size={13} className="text-buildright-gold" />
                <span>Structured data cabling (Cat 6A/Fibre) certification</span>
              </li>
            </ul>
          </div>

          <div className="p-8 rounded-2xl glass-card border border-white/5 space-y-4">
            <div className="p-3.5 rounded-xl bg-buildright-midnight text-buildright-lime w-fit">
              <RefreshCw size={22} />
            </div>
            <h3 className="text-xl font-bold text-white">Structural Retrofit & Facades</h3>
            <p className="text-sm text-slate-300 leading-relaxed">
              Repurposing existing floor plates, expanding reception atriums, recladding tired building envelopes with high-performance unitized glazed facades, and adding rooftop terraces.
            </p>
            <ul className="space-y-2 text-xs text-slate-400 pt-2">
              <li className="flex items-center gap-2">
                <CheckCircle2 size={13} className="text-buildright-lime" />
                <span>Diamond core slab cutting and carbon fiber strengthening</span>
              </li>
              <li className="flex items-center gap-2">
                <CheckCircle2 size={13} className="text-buildright-lime" />
                <span>High-performance thermal facade re-skinning</span>
              </li>
              <li className="flex items-center gap-2">
                <CheckCircle2 size={13} className="text-buildright-lime" />
                <span>EPC rating uplift from E to A target</span>
              </li>
            </ul>
          </div>
        </div>
      </div>

      {/* Live Environment Protocol */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mb-24">
        <div className="p-8 sm:p-12 rounded-3xl glass-panel border border-buildright-bronze/30">
          <div className="max-w-3xl space-y-4 mb-8">
            <span className="text-xs font-mono uppercase tracking-widest text-buildright-champagne">
              Occupied Asset Discipline
            </span>
            <h2 className="text-2xl sm:text-3xl font-display font-bold text-white">
              Working in Live Commercial Environments
            </h2>
            <p className="text-slate-300 text-sm leading-relaxed">
              A substantial portion of our refurbishment commissions take place in fully or partially occupied commercial offices. Our logistical controls safeguard tenant business continuity.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 pt-4 border-t border-white/10">
            <div className="space-y-1">
              <div className="text-sm font-semibold text-white">Noisy Works Curfews</div>
              <div className="text-xs text-slate-400">Strictly out-of-hours breaker and drilling operations (07:00-08:30 & 18:00-22:00).</div>
            </div>
            <div className="space-y-1">
              <div className="text-sm font-semibold text-white">Clean Air & Dust Barriers</div>
              <div className="text-xs text-slate-400">Floor-to-soffit polythene air locks with negative pressure HEPA filtration units.</div>
            </div>
            <div className="space-y-1">
              <div className="text-sm font-semibold text-white">Dedicated Tenant Liaison</div>
              <div className="text-xs text-slate-400">Weekly coordination meetings with building managers and tenant representatives.</div>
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
            Refurbishment & Fit-Out FAQs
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
            Transform Your Commercial Space
          </h3>
          <p className="text-slate-300 text-sm sm:text-base max-w-xl mx-auto">
            Contact our fit-out estimating directors to schedule a site walkthrough or tender review.
          </p>
          <div className="pt-2">
            <Link
              to="/contact"
              className="inline-flex items-center gap-2 px-8 py-4 rounded-xl bg-buildright-bronze hover:bg-buildright-bronzeLight text-white font-medium text-sm transition-all shadow-glow-bronze"
            >
              <span>Schedule Commercial Site Survey</span>
              <ArrowRight size={16} />
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
};
