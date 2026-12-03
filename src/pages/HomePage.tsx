import React from 'react';
import { sequences } from '../data/sequences';
import { ScrollFilmChapter } from '../components/cinematic/ScrollFilmChapter';
import { ServiceCard } from '../components/services/ServiceCard';
import { Building2, HardHat, Wrench, ShieldCheck, CheckCircle2, ArrowRight, Compass, Ruler, Award } from 'lucide-react';
import { Link } from 'react-router-dom';

export const HomePage: React.FC = () => {
  const seq01 = sequences.find(s => s.id === 'seq-01') || sequences[0];
  const seq02 = sequences.find(s => s.id === 'seq-02') || sequences[1];
  const seq03 = sequences.find(s => s.id === 'seq-03') || sequences[2];
  const seq04 = sequences.find(s => s.id === 'seq-04') || sequences[3];

  return (
    <div className="relative bg-buildright-navy text-slate-100">
      {/* -------------------------------------------------------------
          1. ACT I: HERO FILM CHAPTER — THE VISION BEGINS
         ------------------------------------------------------------- */}
      <ScrollFilmChapter sequence={seq01} index={0} />

      {/* -------------------------------------------------------------
          2. BRITISH CREDIBILITY & ENGINEERING CAPABILITY METRICS
         ------------------------------------------------------------- */}
      <section className="py-20 relative bg-buildright-midnight/50 border-y border-white/5 w-full">
        <div className="max-w-[1680px] mx-auto px-4 sm:px-6 lg:px-8 xl:px-12">
          <div className="text-center max-w-3xl mx-auto space-y-4">
            <span className="text-xs font-mono uppercase tracking-widest text-buildright-champagne">
              British Engineering Coordination
            </span>
            <h2 className="text-3xl sm:text-4xl font-display font-bold text-white tracking-tight">
              Crafting Enduring Landmarks Across Greater London
            </h2>
            <p className="text-slate-300 text-sm sm:text-base leading-relaxed">
              From subterranean geotechnical engineering to iconic high-rise envelopes, BuildRight delivers complex commercial construction projects with uncompromising craftsmanship, safety, and architectural discipline.
            </p>
          </div>

          <div className="mt-14 grid grid-cols-2 md:grid-cols-4 gap-6">
            <div className="p-6 rounded-2xl glass-card text-center border border-buildright-bronze/20">
              <div className="text-3xl sm:text-4xl font-bold font-display text-white">42</div>
              <div className="text-xs font-mono text-buildright-champagne uppercase tracking-wider mt-1">Storeys Delivered</div>
              <div className="text-[11px] text-slate-400 mt-1">Iconic Thames Tower</div>
            </div>
            <div className="p-6 rounded-2xl glass-card text-center border border-buildright-bronze/20">
              <div className="text-3xl sm:text-4xl font-bold font-display text-buildright-lime">BREEAM</div>
              <div className="text-xs font-mono text-buildright-champagne uppercase tracking-wider mt-1">Outstanding</div>
              <div className="text-[11px] text-slate-400 mt-1">Carbon-Efficient Design</div>
            </div>
            <div className="p-6 rounded-2xl glass-card text-center border border-buildright-bronze/20">
              <div className="text-3xl sm:text-4xl font-bold font-display text-white">BIM Level 2</div>
              <div className="text-xs font-mono text-buildright-champagne uppercase tracking-wider mt-1">Full 3D Coordination</div>
              <div className="text-[11px] text-slate-400 mt-1">Clash-Free Engineering</div>
            </div>
            <div className="p-6 rounded-2xl glass-card text-center border border-buildright-bronze/20">
              <div className="text-3xl sm:text-4xl font-bold font-display text-buildright-gold">100%</div>
              <div className="text-xs font-mono text-buildright-champagne uppercase tracking-wider mt-1">Zero Harm Culture</div>
              <div className="text-[11px] text-slate-400 mt-1">SafeContractor Certified</div>
            </div>
          </div>
        </div>
      </section>

      {/* -------------------------------------------------------------
          3. ACT II: SPLIT FILM CHAPTER — ENGINEERING THE FOUNDATION
         ------------------------------------------------------------- */}
      <ScrollFilmChapter sequence={seq02} index={1} />

      {/* -------------------------------------------------------------
          4. ACT III: SIGNATURE TIMELAPSE SEQUENCE — FROM BLUEPRINT TO SKYLINE
         ------------------------------------------------------------- */}
      <ScrollFilmChapter sequence={seq03} index={2} />

      {/* -------------------------------------------------------------
          5. THREE MANDATORY CORE SERVICE MODULES (GLASS CARDS)
         ------------------------------------------------------------- */}
      <section className="py-24 relative bg-buildright-dark/40 border-t border-white/5 w-full">
        <div className="max-w-[1680px] mx-auto px-4 sm:px-6 lg:px-8 xl:px-12">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-16">
            <div className="space-y-3 max-w-2xl">
              <span className="text-xs font-mono uppercase tracking-widest text-buildright-champagne">
                Comprehensive Contracting Scope
              </span>
              <h2 className="text-3xl sm:text-5xl font-display font-bold text-white tracking-tight">
                Specialized Construction Services
              </h2>
              <p className="text-slate-300 text-sm sm:text-base leading-relaxed">
                Whether executing multi-million pound ground-up towers or high-specification corporate fit-outs, BuildRight provides disciplined project leadership across every phase.
              </p>
            </div>
            <Link
              to="/services"
              className="inline-flex items-center gap-2 text-sm text-buildright-champagne hover:text-white font-medium transition-colors"
            >
              <span>View All Contracting Services</span>
              <ArrowRight size={16} />
            </Link>
          </div>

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
              badge="Full Scope"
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
              badge="Turnkey"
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
              badge="Interiors & Facade"
            />
          </div>
        </div>
      </section>

      {/* -------------------------------------------------------------
          6. PROJECT DELIVERY LIFECYCLE TIMELINE
         ------------------------------------------------------------- */}
      <section className="py-24 relative bg-buildright-midnight/40 border-y border-white/5 w-full">
        <div className="max-w-[1680px] mx-auto px-4 sm:px-6 lg:px-8 xl:px-12">
          <div className="text-center max-w-3xl mx-auto space-y-4 mb-16">
            <span className="text-xs font-mono uppercase tracking-widest text-buildright-champagne">
              Methodical Execution
            </span>
            <h2 className="text-3xl sm:text-4xl font-display font-bold text-white tracking-tight">
              The BuildRight Five-Stage Delivery Model
            </h2>
            <p className="text-slate-300 text-sm sm:text-base leading-relaxed">
              Our proven engineering management framework coordinates supply chains, site safety, and architectural intent from pre-construction feasibility to post-occupancy care.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-5 gap-6">
            <div className="p-6 rounded-2xl glass-card border border-buildright-bronze/20 flex flex-col justify-between">
              <div>
                <div className="text-xs font-mono text-buildright-champagne">STAGE 01</div>
                <h4 className="text-base font-bold text-white mt-2">Inception & Geotechnical</h4>
                <p className="text-xs text-slate-400 mt-2 leading-relaxed">
                  Topographical laser surveys, borehole ground samples, utility diversion planning, and hoarding installation.
                </p>
              </div>
              <div className="mt-6 pt-4 border-t border-white/5 text-[11px] font-mono text-buildright-bronze">
                Ground Viability
              </div>
            </div>

            <div className="p-6 rounded-2xl glass-card border border-buildright-bronze/20 flex flex-col justify-between">
              <div>
                <div className="text-xs font-mono text-buildright-champagne">STAGE 02</div>
                <h4 className="text-base font-bold text-white mt-2">BIM 3D Modelling</h4>
                <p className="text-xs text-slate-400 mt-2 leading-relaxed">
                  Federated architectural and structural clash detection, carbon footprint analysis, and precast detailing.
                </p>
              </div>
              <div className="mt-6 pt-4 border-t border-white/5 text-[11px] font-mono text-buildright-bronze">
                Digital Twin
              </div>
            </div>

            <div className="p-6 rounded-2xl glass-card border border-buildright-bronze/20 flex flex-col justify-between">
              <div>
                <div className="text-xs font-mono text-buildright-champagne">STAGE 03</div>
                <h4 className="text-base font-bold text-white mt-2">Sub & Superstructure</h4>
                <p className="text-xs text-slate-400 mt-2 leading-relaxed">
                  Contiguous piling, jump-form slip cores, crane logistics, and high-strength concrete floor cycles.
                </p>
              </div>
              <div className="mt-6 pt-4 border-t border-white/5 text-[11px] font-mono text-buildright-bronze">
                Structural Frame
              </div>
            </div>

            <div className="p-6 rounded-2xl glass-card border border-buildright-bronze/20 flex flex-col justify-between">
              <div>
                <div className="text-xs font-mono text-buildright-champagne">STAGE 04</div>
                <h4 className="text-base font-bold text-white mt-2">Facade & Envelope</h4>
                <p className="text-xs text-slate-400 mt-2 leading-relaxed">
                  Unitized double-glazed glass units, bronze architectural ribbons, watertight weather sealing, and crown steelwork.
                </p>
              </div>
              <div className="mt-6 pt-4 border-t border-white/5 text-[11px] font-mono text-buildright-bronze">
                Weather Tightness
              </div>
            </div>

            <div className="p-6 rounded-2xl glass-card border border-buildright-bronze/20 flex flex-col justify-between">
              <div>
                <div className="text-xs font-mono text-buildright-champagne">STAGE 05</div>
                <h4 className="text-base font-bold text-white mt-2">Handover & BREEAM</h4>
                <p className="text-xs text-slate-400 mt-2 leading-relaxed">
                  Acoustic testing, air permeability certification, MEP commissioning, and O&M documentation handover.
                </p>
              </div>
              <div className="mt-6 pt-4 border-t border-white/5 text-[11px] font-mono text-buildright-bronze">
                Client Occupancy
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* -------------------------------------------------------------
          7. ACT IV: EXPANDING FULLSCREEN DRONE FINALE — WE SHAPE TOMORROW
         ------------------------------------------------------------- */}
      <ScrollFilmChapter sequence={seq04} index={3} />

      {/* -------------------------------------------------------------
          8. LANDMARK PORTFOLIO HIGHLIGHT (HONEST SHOWCASE)
         ------------------------------------------------------------- */}
      <section className="py-24 relative bg-buildright-navy w-full">
        <div className="max-w-[1680px] mx-auto px-4 sm:px-6 lg:px-8 xl:px-12">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
            <div className="space-y-3 max-w-2xl">
              <span className="text-xs font-mono uppercase tracking-widest text-buildright-champagne">
                Curated Project Showcase
              </span>
              <h2 className="text-3xl sm:text-4xl font-display font-bold text-white tracking-tight">
                Architectural Showcase: The BuildRight Tower
              </h2>
              <p className="text-slate-300 text-sm leading-relaxed">
                Featured in our cinematic sequence, this 42-storey mixed-use riverside tower showcases BuildRight’s structural engineering, curved glazed envelope, and bronze architectural craftsmanship.
              </p>
            </div>
            <Link
              to="/projects"
              className="px-5 py-3 rounded-xl glass-panel text-xs font-mono text-buildright-champagne hover:text-white border border-buildright-bronze/30 transition-colors flex items-center gap-2"
            >
              <span>Explore All Projects</span>
              <ArrowRight size={14} />
            </Link>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center rounded-3xl glass-panel p-6 sm:p-10 border border-buildright-bronze/30">
            <div className="lg:col-span-7 h-72 sm:h-96 rounded-2xl overflow-hidden border border-white/10 relative">
              <img
                src="/sequences/seq-04/optimized/frame_045.webp?v=br2"
                alt="BuildRight Tower London"
                loading="lazy"
                decoding="async"
                className="w-full h-full object-cover"
              />
              <div className="absolute top-4 left-4 px-3 py-1 rounded-full bg-buildright-midnight/80 border border-buildright-bronze/40 text-[10px] font-mono text-buildright-champagne">
                CONCEPT SHOWCASE • LONDON SE1
              </div>
            </div>

            <div className="lg:col-span-5 space-y-5">
              <div className="text-xs font-mono text-buildright-champagne uppercase tracking-wider">
                Project Profile • Mixed-Use Commercial
              </div>
              <h3 className="text-2xl sm:text-3xl font-display font-bold text-white">
                The BuildRight Tower, London Riverside
              </h3>
              <p className="text-slate-300 text-sm leading-relaxed">
                A landmark tower defined by flowing rounded horizontal floor plates, vertical champagne bronze louvres, and a sculptural open crown. Incorporates 3 levels of landscaped public podium terraces.
              </p>

              <div className="grid grid-cols-2 gap-4 pt-2">
                <div className="p-3.5 rounded-xl bg-buildright-midnight/80 border border-white/5">
                  <div className="text-xs text-slate-400">Total Height</div>
                  <div className="text-base font-bold text-white mt-0.5">42 Storeys (168m)</div>
                </div>
                <div className="p-3.5 rounded-xl bg-buildright-midnight/80 border border-white/5">
                  <div className="text-xs text-slate-400">Environmental</div>
                  <div className="text-base font-bold text-buildright-lime mt-0.5">BREEAM Outstanding</div>
                </div>
                <div className="p-3.5 rounded-xl bg-buildright-midnight/80 border border-white/5">
                  <div className="text-xs text-slate-400">Gross Area</div>
                  <div className="text-base font-bold text-white mt-0.5">850,000 sq ft</div>
                </div>
                <div className="p-3.5 rounded-xl bg-buildright-midnight/80 border border-white/5">
                  <div className="text-xs text-slate-400">Structure</div>
                  <div className="text-base font-bold text-white mt-0.5">Post-Tensioned RC</div>
                </div>
              </div>

              <div className="pt-2">
                <Link
                  to="/projects"
                  className="inline-flex items-center gap-2 text-sm text-buildright-champagne hover:text-white font-medium transition-colors"
                >
                  <span>Read Detailed Architectural Case Study</span>
                  <ArrowRight size={15} />
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* -------------------------------------------------------------
          9. TENDER INQUIRY CALL TO ACTION
         ------------------------------------------------------------- */}
      <section className="py-20 relative bg-buildright-midnight border-t border-buildright-bronze/20">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 text-center space-y-6">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-buildright-bronze/20 border border-buildright-bronze/40 text-buildright-champagne text-xs font-mono uppercase tracking-wider">
            <Award size={13} className="text-buildright-gold" />
            <span>British Construction Excellence</span>
          </div>
          <h2 className="text-3xl sm:text-5xl font-display font-bold text-white tracking-tight">
            Ready to Build Your Next Commercial Landmark?
          </h2>
          <p className="text-slate-300 text-sm sm:text-base max-w-2xl mx-auto leading-relaxed">
            Our pre-construction and structural estimating teams are available to evaluate your site parameters, procurement schedule, and architectural specifications.
          </p>
          <div className="pt-4 flex flex-wrap items-center justify-center gap-4">
            <Link
              to="/contact"
              className="px-8 py-4 rounded-xl bg-buildright-bronze hover:bg-buildright-bronzeLight text-white font-semibold text-sm transition-all shadow-glow-bronze flex items-center gap-2 group"
            >
              <span>Submit Tender Inquiry</span>
              <ArrowRight size={16} className="group-hover:translate-x-1 transition-transform" />
            </Link>
            <Link
              to="/services"
              className="px-6 py-4 rounded-xl glass-panel hover:bg-white/10 text-slate-200 text-sm font-medium transition-all border border-white/10"
            >
              Explore Full Capabilities
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
};
