import React, { useRef, useEffect, useState, useCallback } from 'react';
import { SequenceManifest } from '../../types/sequence';
import { SCENE_CONFIGS } from '../../data/sceneConfigs';
import { FrameSequencePlayer } from './FrameSequencePlayer';
import { ArrowRight, Compass, ShieldCheck, HardHat, Layers, Building2, Sparkles } from 'lucide-react';
import { Link } from 'react-router-dom';

interface ScrollFilmChapterProps {
  sequence: SequenceManifest;
  index: number;
}

export const ScrollFilmChapter: React.FC<ScrollFilmChapterProps> = ({ sequence }) => {
  const containerRef = useRef<HTMLDivElement | null>(null);
  const [scrollProgress, setScrollProgress] = useState<number>(0);
  const [activeFrame, setActiveFrame] = useState<number>(1);

  const sceneConfig = SCENE_CONFIGS[sequence.id] || {
    id: sequence.id,
    frameCount: sequence.frameCount,
    sourceDurationSeconds: sequence.durationSeconds,
    extractionFPS: sequence.fps,
    scrollDistanceVh: 'h-[340vh]',
    scrubEndRatio: 0.88,
  };

  useEffect(() => {
    const el = containerRef.current;
    if (!el) return;

    const handleScroll = () => {
      const rect = el.getBoundingClientRect();
      const windowHeight = window.innerHeight;

      // Distance available for pinned scrub
      const totalDist = rect.height - windowHeight;
      if (totalDist <= 0) return;

      const currentScroll = -rect.top;
      // Raw 0.0 -> 1.0 progress through pinned journey
      const rawProgress = Math.max(0, Math.min(1, currentScroll / totalDist));
      // Calibrated progress: reaches 1.0 at scrubEndRatio (0.88), then dwells on final frame
      const progress = Math.min(1, rawProgress / sceneConfig.scrubEndRatio);
      setScrollProgress(progress);
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    handleScroll();

    return () => {
      window.removeEventListener('scroll', handleScroll);
    };
  }, [sceneConfig.scrubEndRatio]);

  const handleFrameChange = useCallback((cur: number) => {
    setActiveFrame(prev => (prev !== cur ? cur : prev));
  }, []);

  // -------------------------------------------------------------
  // Sequence 01: Hero Widescreen Cinematic Narrative (Full-Width)
  // -------------------------------------------------------------
  if (sequence.layout === 'hero-morph') {
    return (
      <div ref={containerRef} className={`relative ${sceneConfig.scrollDistanceVh} bg-buildright-navy`}>
        <div className="sticky top-0 h-screen w-full flex items-center justify-center overflow-hidden">
          {/* Full-Width Edge-to-Edge Cinematic Canvas (100vw / 100vh) */}
          <FrameSequencePlayer
            sequence={sequence}
            progress={scrollProgress}
            onFrameChange={handleFrameChange}
            className="w-full h-full"
          />

          {/* Seamless Vignette & Lighting Gradients */}
          <div className="absolute inset-0 bg-gradient-to-t from-buildright-navy via-buildright-navy/30 to-buildright-navy/60 pointer-events-none" />
          <div className="absolute inset-0 bg-gradient-to-b from-buildright-navy/60 via-transparent to-transparent pointer-events-none" />

          {/* Top HUD Telemetry */}
          <div className="absolute top-6 left-6 right-6 max-w-7xl mx-auto flex items-center justify-between text-[11px] font-mono uppercase tracking-wider text-buildright-champagne/80 pointer-events-none z-10">
            <div className="flex items-center gap-2">
              <span className="w-2 h-2 rounded-full bg-buildright-lime animate-pulse" />
              <span>BUILD TELEMETRY • {sequence.routeStage}</span>
            </div>
            <div className="hidden sm:block">
              FRAME {String(activeFrame).padStart(3, '0')} / {String(sequence.frameCount).padStart(3, '0')} • 4K NATIVE
            </div>
          </div>

          {/* Floating Brand Narrative */}
          <div className="absolute inset-x-0 bottom-0 p-6 sm:p-10 lg:p-14 z-10 pointer-events-none">
            <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-start md:items-end justify-between gap-6 pointer-events-auto">
              <div className="max-w-2xl space-y-3">
                <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-buildright-bronze/20 border border-buildright-bronze/40 text-buildright-champagne text-xs font-mono uppercase tracking-wider">
                  <Compass size={13} className="text-buildright-bronze" />
                  <span>Act I • Site Inception</span>
                </div>
                <h1 className="text-3xl sm:text-5xl lg:text-6xl font-display font-extrabold text-white tracking-tight leading-tight drop-shadow-md">
                  {sequence.headline}
                </h1>
                <p className="text-slate-300 text-sm sm:text-base md:text-lg leading-relaxed max-w-xl">
                  {sequence.subhead}
                </p>
              </div>

              <div className="flex flex-wrap items-center gap-3">
                <Link
                  to="/services"
                  className="px-6 py-3.5 rounded-xl bg-buildright-bronze hover:bg-buildright-bronzeLight text-white font-medium text-sm transition-all shadow-glow-bronze flex items-center gap-2 group"
                >
                  <span>Explore Our Expertise</span>
                  <ArrowRight size={16} className="group-hover:translate-x-1 transition-transform" />
                </Link>
                <Link
                  to="/contact"
                  className="px-5 py-3.5 rounded-xl glass-panel hover:bg-white/10 text-slate-200 text-sm font-medium transition-all border border-white/15"
                >
                  Discuss Your Project
                </Link>
              </div>
            </div>
          </div>

          {/* Smooth Scroll Indicator */}
          <div className="absolute bottom-3 left-1/2 -translate-x-1/2 flex items-center gap-2 text-xs font-mono text-buildright-champagne/70 pointer-events-none z-10">
            <span className="w-1.5 h-1.5 rounded-full bg-buildright-bronze animate-ping" />
            <span>SCROLL TO ADVANCE CONSTRUCTION</span>
          </div>
        </div>
      </div>
    );
  }

  // -------------------------------------------------------------
  // Sequence 02: Split-Right Interactive Foundation Engineering
  // -------------------------------------------------------------
  if (sequence.layout === 'split-right') {
    return (
      <div ref={containerRef} className={`relative ${sceneConfig.scrollDistanceVh} bg-buildright-navy`}>
        <div className="sticky top-0 h-screen w-full flex items-center overflow-hidden py-8 px-4 sm:px-6 lg:px-8">
          <div className="max-w-7xl mx-auto w-full grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
            {/* Left Editorial Copy Panel */}
            <div className="lg:col-span-5 space-y-6">
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-buildright-bronze/15 border border-buildright-bronze/30 text-buildright-champagne text-xs font-mono uppercase tracking-wider">
                <HardHat size={13} className="text-buildright-bronze" />
                <span>Act II • Structural Groundworks</span>
              </div>
              <h2 className="text-3xl sm:text-4xl lg:text-5xl font-display font-bold text-white tracking-tight leading-tight">
                {sequence.headline}
              </h2>
              <p className="text-slate-300 text-sm sm:text-base leading-relaxed">
                {sequence.subhead}
              </p>

              {/* Technical Feature Points */}
              <div className="space-y-3 pt-2">
                <div className="flex items-start gap-3.5 p-4 rounded-xl glass-card border border-buildright-bronze/20">
                  <div className="p-2 rounded-lg bg-buildright-bronze/20 text-buildright-champagne shrink-0 mt-0.5">
                    <Layers size={18} />
                  </div>
                  <div>
                    <h4 className="text-sm font-semibold text-white">Contiguous Bored Piling & Slabs</h4>
                    <p className="text-xs text-slate-400 mt-1">High-tensile rebar cages socketed 35m into dense London clay beds with automated vibratory concrete compaction.</p>
                  </div>
                </div>

                <div className="flex items-start gap-3.5 p-4 rounded-xl glass-card border border-buildright-bronze/20">
                  <div className="p-2 rounded-lg bg-buildright-bronze/20 text-buildright-champagne shrink-0 mt-0.5">
                    <ShieldCheck size={18} />
                  </div>
                  <div>
                    <h4 className="text-sm font-semibold text-white">Millimeter Laser Theodolite Control</h4>
                    <p className="text-xs text-slate-400 mt-1">Real-time surveying integration synchronizing CAD coordinate grids directly with multi-arm boom concrete delivery.</p>
                  </div>
                </div>
              </div>

              <div className="pt-2">
                <Link
                  to="/services/commercial-construction"
                  className="inline-flex items-center gap-2 text-sm text-buildright-champagne hover:text-white font-medium transition-colors group"
                >
                  <span>Explore Commercial Construction Capabilities</span>
                  <ArrowRight size={15} className="group-hover:translate-x-1 transition-transform" />
                </Link>
              </div>
            </div>

            {/* Right Video Canvas */}
            <div className="lg:col-span-7 h-[45vh] sm:h-[55vh] lg:h-[72vh] rounded-2xl overflow-hidden shadow-2xl border border-buildright-bronze/25 relative">
              <FrameSequencePlayer
                sequence={sequence}
                progress={scrollProgress}
                onFrameChange={handleFrameChange}
                className="w-full h-full"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-buildright-navy/60 via-transparent to-transparent pointer-events-none" />
              <div className="absolute bottom-4 left-4 px-3 py-1.5 rounded-lg glass-panel text-[11px] font-mono text-slate-300">
                FOUNDATION PUMPING IN PROGRESS • FRAME {String(activeFrame).padStart(3, '0')}
              </div>
            </div>
          </div>
        </div>
      </div>
    );
  }

  // -------------------------------------------------------------
  // Sequence 03: The Building Assembles — Contained Visual Card
  // -------------------------------------------------------------
  if (sequence.layout === 'full-bleed') {
    return (
      <div ref={containerRef} className={`relative ${sceneConfig.scrollDistanceVh} bg-buildright-navy`}>
        <div className="sticky top-0 h-screen w-full flex flex-col justify-center items-center overflow-hidden px-4 sm:px-6 lg:px-8">
          {/* Contained Visual Card - Matching Original Video 01 Container */}
          <div className="relative w-full max-w-7xl h-[76vh] md:h-[82vh] rounded-2xl md:rounded-3xl overflow-hidden shadow-2xl border border-buildright-bronze/30">
            <FrameSequencePlayer
              sequence={sequence}
              progress={scrollProgress}
              onFrameChange={handleFrameChange}
              className="w-full h-full"
            />

            {/* Vignette Overlays */}
            <div className="absolute inset-0 bg-gradient-to-t from-buildright-navy/85 via-transparent to-buildright-navy/60 pointer-events-none" />

            {/* Floating Chapter Header */}
            <div className="absolute top-6 sm:top-8 inset-x-0 text-center px-4 pointer-events-none">
              <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-buildright-midnight/80 border border-buildright-bronze/40 text-buildright-champagne text-xs font-mono uppercase tracking-widest backdrop-blur-md">
                <Building2 size={13} className="text-buildright-bronze" />
                <span>Act III • Signature Superstructure Timelapse</span>
              </div>
              <h2 className="text-2xl sm:text-4xl lg:text-5xl font-display font-extrabold text-white mt-2 tracking-tight drop-shadow-lg">
                {sequence.headline}
              </h2>
              <p className="text-slate-300 text-xs sm:text-sm max-w-2xl mx-auto mt-1.5 drop-shadow hidden sm:block">
                {sequence.subhead}
              </p>
            </div>

            {/* Dynamic Milestone Card Based on Scroll Progress */}
            <div className="absolute bottom-6 sm:bottom-8 inset-x-4 sm:inset-x-8 max-w-3xl mx-auto pointer-events-auto">
              <div className="glass-panel p-4 sm:p-5 rounded-2xl border border-buildright-bronze/30 shadow-glass flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
                <div className="space-y-1">
                  <div className="text-xs font-mono text-buildright-champagne uppercase tracking-wider flex items-center gap-2">
                    <span className="w-2 h-2 rounded-full bg-buildright-gold animate-pulse" />
                    {scrollProgress < 0.35 && 'Phase 1: Sub-Podium & Lower Fluted Slabs'}
                    {scrollProgress >= 0.35 && scrollProgress < 0.75 && 'Phase 2: Core Climbing & 42-Storey Concrete Frame'}
                    {scrollProgress >= 0.75 && 'Phase 3: Curved Bronze Fins & Sculptural Crown'}
                  </div>
                  <p className="text-xs sm:text-sm text-slate-200">
                    {scrollProgress < 0.35 && 'Three synchronized tower cranes coordinate vertical transport of precast modules and structural steel.'}
                    {scrollProgress >= 0.35 && scrollProgress < 0.75 && 'Post-tensioned curved floor plates assembled with millimeter precision above the Thames.'}
                    {scrollProgress >= 0.75 && 'Curved acoustic double-glazed curtain walling and champagne gold architectural ribs installed.'}
                  </p>
                </div>

                <Link
                  to="/projects"
                  className="px-4 py-2 rounded-xl bg-buildright-bronze/90 hover:bg-buildright-bronze text-white text-xs font-medium tracking-wide transition-all whitespace-nowrap flex items-center gap-2 shrink-0"
                >
                  <span>View Portfolio</span>
                  <ArrowRight size={14} />
                </Link>
              </div>
            </div>
          </div>
        </div>
      </div>
    );
  }

  // -------------------------------------------------------------
  // Sequence 04: Drone Reveal & Architectural Legacy — Contained Visual Card
  // -------------------------------------------------------------
  if (sequence.layout === 'expand-fullscreen') {
    return (
      <div ref={containerRef} className={`relative ${sceneConfig.scrollDistanceVh} bg-buildright-navy`}>
        <div className="sticky top-0 h-screen w-full flex flex-col justify-center items-center overflow-hidden px-4 sm:px-6 lg:px-8">
          {/* Contained Visual Card - Matching Original Video 01 & Video 03 Container */}
          <div className="relative w-full max-w-7xl h-[76vh] md:h-[82vh] rounded-2xl md:rounded-3xl overflow-hidden shadow-2xl border border-buildright-bronze/30">
            <FrameSequencePlayer
              sequence={sequence}
              progress={scrollProgress}
              onFrameChange={handleFrameChange}
              className="w-full h-full"
            />

            {/* Seamless Vignette Gradients */}
            <div className="absolute inset-0 bg-gradient-to-t from-buildright-navy via-buildright-navy/30 to-transparent pointer-events-none" />

            {/* Top HUD Telemetry */}
            <div className="absolute top-4 left-6 right-6 flex items-center justify-between text-[11px] font-mono uppercase tracking-wider text-buildright-champagne/80 pointer-events-none">
              <div className="flex items-center gap-2">
                <span className="w-2 h-2 rounded-full bg-buildright-lime animate-pulse" />
                <span>COMPLETION TELEMETRY • {sequence.routeStage}</span>
              </div>
              <div className="hidden sm:block">
                FRAME {String(activeFrame).padStart(3, '0')} / {String(sequence.frameCount).padStart(3, '0')} • 4K NATIVE
              </div>
            </div>

            {/* Text & Specification Callouts */}
            <div className="absolute inset-x-0 bottom-0 p-6 sm:p-8 lg:p-10 flex flex-col lg:flex-row items-start lg:items-end justify-between gap-6 pointer-events-auto">
              <div className="max-w-2xl space-y-2.5">
                <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-buildright-bronze/20 border border-buildright-bronze/40 text-buildright-champagne text-xs font-mono uppercase tracking-wider">
                  <Sparkles size={13} className="text-buildright-gold" />
                  <span>Act IV • Architectural Legacy & Handover</span>
                </div>
                <h2 className="text-2xl sm:text-4xl lg:text-5xl font-display font-bold text-white tracking-tight leading-tight">
                  {sequence.headline}
                </h2>
                <p className="text-slate-300 text-xs sm:text-sm md:text-base leading-relaxed">
                  {sequence.subhead}
                </p>
              </div>

              <div className="flex flex-col sm:flex-row gap-3 w-full lg:w-auto">
                <div className="p-3.5 rounded-xl glass-panel border border-buildright-bronze/30 text-center min-w-[130px]">
                  <div className="text-lg sm:text-xl font-bold font-display text-buildright-champagne">42 Storeys</div>
                  <div className="text-[10px] font-mono text-slate-400 uppercase mt-0.5">Iconic River Profile</div>
                </div>
                <div className="p-3.5 rounded-xl glass-panel border border-buildright-bronze/30 text-center min-w-[130px]">
                  <div className="text-lg sm:text-xl font-bold font-display text-buildright-lime">BREEAM</div>
                  <div className="text-[10px] font-mono text-slate-400 uppercase mt-0.5">Outstanding Rated</div>
                </div>
                <Link
                  to="/contact"
                  className="px-5 py-3 rounded-xl bg-buildright-bronze hover:bg-buildright-bronzeLight text-white font-medium text-sm transition-all shadow-glow-bronze flex items-center justify-center gap-2 group whitespace-nowrap self-stretch sm:self-auto"
                >
                  <span>Commission BuildRight</span>
                  <ArrowRight size={15} className="group-hover:translate-x-1 transition-transform" />
                </Link>
              </div>
            </div>
          </div>
        </div>
      </div>
    );
  }

  return null;
};
