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

const NEXT_SEQUENCE_MAP: Record<string, string | undefined> = {
  'seq-01': 'seq-02',
  'seq-02': 'seq-03',
  'seq-03': 'seq-04',
  'seq-04': undefined,
};

export const ScrollFilmChapter: React.FC<ScrollFilmChapterProps> = ({ sequence }) => {
  const containerRef = useRef<HTMLDivElement | null>(null);
  const progressRef = useRef<number>(0);
  const wakeupRef = useRef<(() => void) | null>(null);
  const [phaseIndex, setPhaseIndex] = useState<0 | 1 | 2>(0);
  const [activeFrame, setActiveFrame] = useState<number>(1);

  const sceneConfig = SCENE_CONFIGS[sequence.id] || {
    id: sequence.id,
    frameCount: sequence.frameCount,
    sourceDurationSeconds: sequence.durationSeconds,
    extractionFPS: sequence.fps,
    scrollDistanceVh: 'h-[340vh]',
    scrubEndRatio: 0.88,
  };

  const nextSequenceId = NEXT_SEQUENCE_MAP[sequence.id];

  const registerWakeup = useCallback((fn: (() => void) | null) => {
    wakeupRef.current = fn;
  }, []);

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
      const rawProgress = Math.max(0, Math.min(1, currentScroll / totalDist));
      const progress = Math.min(1, rawProgress / sceneConfig.scrubEndRatio);

      if (Math.abs(progressRef.current - progress) > 0.0001) {
        progressRef.current = progress;
        wakeupRef.current?.();
      }

      if (sequence.layout === 'full-bleed') {
        const nextPhase: 0 | 1 | 2 = progress < 0.35 ? 0 : progress < 0.75 ? 1 : 2;
        setPhaseIndex((prev) => (prev !== nextPhase ? nextPhase : prev));
      }
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    window.addEventListener('resize', handleScroll, { passive: true });
    handleScroll();

    return () => {
      window.removeEventListener('scroll', handleScroll);
      window.removeEventListener('resize', handleScroll);
    };
  }, [sceneConfig.scrubEndRatio, sequence.layout]);

  const handleFrameChange = useCallback((cur: number) => {
    setActiveFrame((prev) => (prev !== cur ? cur : prev));
  }, []);

  // -------------------------------------------------------------
  // Sequence 01: Hero Widescreen Cinematic Narrative (Full-Width)
  // -------------------------------------------------------------
  if (sequence.layout === 'hero-morph') {
    return (
      <div ref={containerRef} className={`relative ${sceneConfig.scrollDistanceVh} bg-buildright-navy`}>
        <div className="sticky top-0 h-screen supports-[height:100dvh]:h-[100dvh] w-full flex items-center justify-center overflow-hidden">
          <FrameSequencePlayer
            sequence={sequence}
            progressRef={progressRef}
            registerWakeup={registerWakeup}
            nextSequenceId={nextSequenceId}
            onFrameChange={handleFrameChange}
            className="w-full h-full"
          />

          {/* Seamless Vignette & Lighting Gradients */}
          <div className="absolute inset-0 bg-gradient-to-t from-buildright-navy via-buildright-navy/30 to-buildright-navy/60 pointer-events-none" />
          <div className="absolute inset-0 bg-gradient-to-b from-buildright-navy/70 via-transparent to-transparent pointer-events-none" />

          {/* Top HUD Telemetry (clears fixed navbar; hidden on ultra-short landscape phones) */}
          <div className="[@media(max-height:500px)]:hidden absolute top-[90px] sm:top-[96px] inset-x-4 sm:inset-x-6 lg:inset-x-8 xl:inset-x-12 max-w-[1680px] mx-auto flex items-center justify-between gap-3 text-[10px] sm:text-[11px] font-mono uppercase tracking-wider text-buildright-champagne/90 pointer-events-none z-10">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-buildright-navy/65 backdrop-blur-md border border-white/10 min-w-0 max-w-full">
              <span className="w-2 h-2 rounded-full bg-buildright-lime animate-pulse shrink-0" />
              <span className="truncate">BUILD TELEMETRY • {sequence.routeStage}</span>
            </div>
            <div className="hidden sm:inline-flex px-3 py-1 rounded-full bg-buildright-navy/65 backdrop-blur-md border border-white/10 shrink-0">
              FRAME {String(activeFrame).padStart(3, '0')} / {String(sequence.frameCount).padStart(3, '0')} • 4K NATIVE
            </div>
          </div>

          {/* Floating Brand Narrative */}
          <div className="absolute inset-x-0 bottom-0 p-5 pb-12 sm:p-10 sm:pb-14 lg:p-14 lg:pb-16 [@media(max-height:500px)]:p-4 [@media(max-height:500px)]:pb-9 z-10 pointer-events-none">
            <div className="max-w-[1680px] mx-auto flex flex-col md:flex-row items-start md:items-end justify-between gap-4 sm:gap-6 pointer-events-auto">
              <div className="max-w-2xl space-y-2 sm:space-y-3">
                <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-buildright-bronze/20 border border-buildright-bronze/40 text-buildright-champagne text-xs font-mono uppercase tracking-wider">
                  <Compass size={13} className="text-buildright-bronze" />
                  <span>Act I • Site Inception</span>
                </div>
                <h1 className="text-3xl sm:text-5xl lg:text-6xl [@media(max-height:500px)]:text-2xl font-display font-extrabold text-white tracking-tight leading-tight drop-shadow-md">
                  {sequence.headline}
                </h1>
                <p className="text-slate-300 text-sm sm:text-base md:text-lg leading-relaxed max-w-xl [@media(max-height:500px)]:hidden">
                  {sequence.subhead}
                </p>
              </div>

              <div className="flex flex-wrap items-center gap-2.5 sm:gap-3">
                <Link
                  to="/services"
                  className="px-5 py-3 sm:px-6 sm:py-3.5 rounded-xl bg-buildright-bronze hover:bg-buildright-bronzeLight text-white font-medium text-xs sm:text-sm transition-all shadow-glow-bronze flex items-center gap-2 group"
                >
                  <span>Explore Our Expertise</span>
                  <ArrowRight size={16} className="group-hover:translate-x-1 transition-transform" />
                </Link>
                <Link
                  to="/contact"
                  className="px-4 py-3 sm:px-5 sm:py-3.5 rounded-xl glass-panel hover:bg-white/10 text-slate-200 text-xs sm:text-sm font-medium transition-all border border-white/15"
                >
                  Discuss Your Project
                </Link>
              </div>
            </div>
          </div>

          {/* Smooth Scroll Indicator */}
          <div className="absolute bottom-3 left-1/2 -translate-x-1/2 flex items-center gap-2 text-[10px] sm:text-xs font-mono text-buildright-champagne/80 pointer-events-none z-10 whitespace-nowrap">
            <span className="w-1.5 h-1.5 rounded-full bg-buildright-bronze animate-ping shrink-0" />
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
        <div className="sticky top-0 h-screen supports-[height:100dvh]:h-[100dvh] w-full flex items-center overflow-hidden pt-[76px] pb-3 sm:pt-20 sm:pb-6 lg:pt-20 lg:pb-8 [@media(max-height:520px)]:pt-16 [@media(max-height:520px)]:pb-2 px-4 sm:px-6 lg:px-8 xl:px-12">
          <div className="max-w-[1680px] mx-auto w-full grid grid-cols-1 lg:grid-cols-12 [@media(max-height:520px)]:grid-cols-12 gap-3 sm:gap-5 lg:gap-10 xl:gap-12 [@media(max-height:520px)]:gap-4 items-center">
            {/* Left Editorial Copy Panel */}
            <div className="lg:col-span-5 [@media(max-height:520px)]:col-span-5 space-y-2 sm:space-y-3.5 lg:space-y-4 xl:space-y-5">
              <div className="inline-flex items-center gap-2 px-2.5 sm:px-3 py-1 rounded-full bg-buildright-bronze/15 border border-buildright-bronze/30 text-buildright-champagne text-[11px] sm:text-xs font-mono uppercase tracking-wider">
                <HardHat size={13} className="text-buildright-bronze shrink-0" />
                <span>Act II • Structural Groundworks</span>
              </div>
              <h2 className="text-2xl sm:text-3xl lg:text-4xl xl:text-5xl [@media(max-height:520px)]:text-xl font-display font-bold text-white tracking-tight leading-tight">
                {sequence.headline}
              </h2>
              <p className="text-slate-300 text-xs sm:text-sm lg:text-base leading-relaxed line-clamp-2 sm:line-clamp-none [@media(max-height:520px)]:hidden">
                {sequence.subhead}
              </p>

              {/* Technical Feature Points (compact 2-col on mobile, full stack on desktop) */}
              <div className="grid grid-cols-2 lg:grid-cols-1 gap-2 sm:gap-3 pt-0.5 sm:pt-1 [@media(max-height:520px)]:hidden">
                <div className="flex items-start gap-2 sm:gap-3 p-2.5 sm:p-3.5 xl:p-4 rounded-xl glass-card border border-buildright-bronze/20">
                  <div className="p-1.5 sm:p-2 rounded-lg bg-buildright-bronze/20 text-buildright-champagne shrink-0 mt-0.5">
                    <Layers size={16} className="sm:w-[18px] sm:h-[18px]" />
                  </div>
                  <div className="min-w-0">
                    <h4 className="text-xs sm:text-sm font-semibold text-white leading-snug">Contiguous Bored Piling & Slabs</h4>
                    <p className="hidden sm:block text-xs text-slate-400 mt-1">High-tensile rebar cages socketed 35m into dense London clay beds with automated vibratory concrete compaction.</p>
                  </div>
                </div>

                <div className="flex items-start gap-2 sm:gap-3 p-2.5 sm:p-3.5 xl:p-4 rounded-xl glass-card border border-buildright-bronze/20">
                  <div className="p-1.5 sm:p-2 rounded-lg bg-buildright-bronze/20 text-buildright-champagne shrink-0 mt-0.5">
                    <ShieldCheck size={16} className="sm:w-[18px] sm:h-[18px]" />
                  </div>
                  <div className="min-w-0">
                    <h4 className="text-xs sm:text-sm font-semibold text-white leading-snug">Millimeter Laser Theodolite Control</h4>
                    <p className="hidden sm:block text-xs text-slate-400 mt-1">Real-time surveying integration synchronizing CAD coordinate grids directly with multi-arm boom concrete delivery.</p>
                  </div>
                </div>
              </div>

              <div className="pt-0.5 sm:pt-1">
                <Link
                  to="/services/commercial-construction"
                  className="inline-flex items-center gap-2 text-xs sm:text-sm text-buildright-champagne hover:text-white font-medium transition-colors group"
                >
                  <span>Explore Commercial Construction Capabilities</span>
                  <ArrowRight size={15} className="group-hover:translate-x-1 transition-transform shrink-0" />
                </Link>
              </div>
            </div>

            {/* Right Video Canvas */}
            <div className="lg:col-span-7 [@media(max-height:520px)]:col-span-7 h-[32vh] min-h-[200px] sm:h-[40vh] lg:h-[64vh] xl:h-[70vh] [@media(max-height:520px)]:h-[64vh] [@media(max-height:520px)]:min-h-[160px] rounded-2xl overflow-hidden shadow-2xl border border-buildright-bronze/25 relative">
              <FrameSequencePlayer
                sequence={sequence}
                progressRef={progressRef}
                registerWakeup={registerWakeup}
                nextSequenceId={nextSequenceId}
                onFrameChange={handleFrameChange}
                className="w-full h-full"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-buildright-navy/60 via-transparent to-transparent pointer-events-none" />
              <div className="absolute bottom-3 left-3 sm:bottom-4 sm:left-4 px-2.5 sm:px-3 py-1 sm:py-1.5 rounded-lg glass-panel text-[10px] sm:text-[11px] font-mono text-slate-300">
                FOUNDATION PUMPING IN PROGRESS • FRAME {String(activeFrame).padStart(3, '0')}
              </div>
            </div>
          </div>
        </div>
      </div>
    );
  }

  // -------------------------------------------------------------
  // Sequence 03: The Building Assembles — Compact Showcase (Contained Frame)
  // -------------------------------------------------------------
  if (sequence.layout === 'full-bleed') {
    return (
      <div ref={containerRef} className={`relative ${sceneConfig.scrollDistanceVh} bg-buildright-navy w-full`}>
        <div className="sticky top-0 h-screen supports-[height:100dvh]:h-[100dvh] w-full flex flex-col justify-center items-center overflow-hidden pt-[76px] pb-4 sm:pt-20 sm:pb-6 [@media(max-height:520px)]:pt-16 [@media(max-height:520px)]:pb-2 px-4 sm:px-6 lg:px-8">
          {/* Chapter Header Above Video */}
          <div className="text-center mb-2 sm:mb-3 [@media(max-height:520px)]:mb-1 max-w-2xl px-2">
            <div className="[@media(max-height:520px)]:hidden inline-flex items-center gap-2 px-3 py-1 rounded-full bg-buildright-midnight/80 border border-buildright-bronze/40 text-buildright-champagne text-[11px] sm:text-xs font-mono uppercase tracking-wider sm:tracking-widest backdrop-blur-md">
              <Building2 size={13} className="text-buildright-bronze shrink-0" />
              <span>Act III • Signature Superstructure Timelapse</span>
            </div>
            <h2 className="text-xl sm:text-2xl md:text-3xl [@media(max-height:520px)]:text-lg font-display font-bold text-white mt-1.5 [@media(max-height:520px)]:mt-0 tracking-tight drop-shadow-md">
              {sequence.headline}
            </h2>
          </div>

          {/* Individual Cinematic Media Container (Contained Sizing Only) */}
          <div className="relative w-full max-w-4xl h-[36vh] min-h-[200px] sm:h-[44vh] max-h-[400px] [@media(max-height:520px)]:h-[44vh] [@media(max-height:520px)]:min-h-[140px] rounded-xl sm:rounded-2xl overflow-hidden shadow-2xl border border-buildright-bronze/40">
            <FrameSequencePlayer
              sequence={sequence}
              progressRef={progressRef}
              registerWakeup={registerWakeup}
              nextSequenceId={nextSequenceId}
              onFrameChange={handleFrameChange}
              className="w-full h-full"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-buildright-navy/50 via-transparent to-transparent pointer-events-none" />

            {/* Telemetry Pill inside video */}
            <div className="absolute top-3 left-3 px-2.5 py-1 rounded-md glass-panel text-[10px] font-mono text-buildright-champagne uppercase tracking-wider pointer-events-none">
              FRAME {String(activeFrame).padStart(3, '0')} / {String(sequence.frameCount).padStart(3, '0')}
            </div>
          </div>

          {/* Milestone Information Below Video (Responsive Card) */}
          <div className="mt-2.5 sm:mt-3 [@media(max-height:520px)]:mt-1.5 w-full max-w-4xl lg:max-w-5xl">
            <div className="glass-panel p-3.5 sm:p-4 [@media(max-height:520px)]:p-2.5 rounded-xl border border-buildright-bronze/30 shadow-glass flex flex-col sm:flex-row [@media(max-height:520px)]:flex-row items-start sm:items-center [@media(max-height:520px)]:items-center justify-between gap-3">
              <div className="space-y-0.5 min-w-0">
                <div className="text-[11px] sm:text-xs font-mono text-buildright-champagne uppercase tracking-wider flex items-center gap-2">
                  <span className="w-2 h-2 rounded-full bg-buildright-gold animate-pulse shrink-0" />
                  <span>
                    {phaseIndex === 0 && 'Phase 1: Sub-Podium & Lower Fluted Slabs'}
                    {phaseIndex === 1 && 'Phase 2: Core Climbing & 42-Storey Concrete Frame'}
                    {phaseIndex === 2 && 'Phase 3: Curved Bronze Fins & Sculptural Crown'}
                  </span>
                </div>
                <p className="text-xs text-slate-300 [@media(max-height:520px)]:hidden">
                  {phaseIndex === 0 && 'Three synchronized tower cranes coordinate vertical transport of precast modules and structural steel.'}
                  {phaseIndex === 1 && 'Post-tensioned curved floor plates assembled with millimeter precision above the Thames.'}
                  {phaseIndex === 2 && 'Curved acoustic double-glazed curtain walling and champagne gold architectural ribs installed.'}
                </p>
              </div>

              <Link
                to="/projects"
                className="px-3.5 py-2 sm:py-1.5 rounded-lg bg-buildright-bronze/90 hover:bg-buildright-bronze text-white text-xs font-medium tracking-wide transition-all whitespace-nowrap flex items-center gap-1.5 shrink-0"
              >
                <span>View Portfolio</span>
                <ArrowRight size={13} />
              </Link>
            </div>
          </div>
        </div>
      </div>
    );
  }

  // -------------------------------------------------------------
  // Sequence 04: Drone Reveal & Architectural Legacy — Compact Showcase (Contained Frame)
  // -------------------------------------------------------------
  if (sequence.layout === 'expand-fullscreen') {
    return (
      <div ref={containerRef} className={`relative ${sceneConfig.scrollDistanceVh} bg-buildright-navy w-full`}>
        <div className="sticky top-0 h-screen supports-[height:100dvh]:h-[100dvh] w-full flex flex-col justify-center items-center overflow-hidden pt-[76px] pb-4 sm:pt-20 sm:pb-6 [@media(max-height:520px)]:pt-16 [@media(max-height:520px)]:pb-2 px-4 sm:px-6 lg:px-8">
          {/* Chapter Header Above Video */}
          <div className="text-center mb-2 sm:mb-3 [@media(max-height:520px)]:mb-1 max-w-2xl px-2">
            <div className="[@media(max-height:520px)]:hidden inline-flex items-center gap-2 px-3 py-1 rounded-full bg-buildright-midnight/80 border border-buildright-bronze/40 text-buildright-champagne text-[11px] sm:text-xs font-mono uppercase tracking-wider sm:tracking-widest backdrop-blur-md">
              <Sparkles size={13} className="text-buildright-gold shrink-0" />
              <span>Act IV • Architectural Legacy & Handover</span>
            </div>
            <h2 className="text-xl sm:text-2xl md:text-3xl [@media(max-height:520px)]:text-lg font-display font-bold text-white mt-1.5 [@media(max-height:520px)]:mt-0 tracking-tight drop-shadow-md">
              {sequence.headline}
            </h2>
          </div>

          {/* Individual Cinematic Media Container (Contained Sizing Only) */}
          <div className="relative w-full max-w-4xl h-[34vh] min-h-[190px] sm:h-[44vh] max-h-[400px] [@media(max-height:520px)]:h-[44vh] [@media(max-height:520px)]:min-h-[140px] rounded-xl sm:rounded-2xl overflow-hidden shadow-2xl border border-buildright-bronze/40">
            <FrameSequencePlayer
              sequence={sequence}
              progressRef={progressRef}
              registerWakeup={registerWakeup}
              nextSequenceId={nextSequenceId}
              onFrameChange={handleFrameChange}
              className="w-full h-full"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-buildright-navy/50 via-transparent to-transparent pointer-events-none" />

            {/* Telemetry Pill inside video */}
            <div className="absolute top-3 left-3 px-2.5 py-1 rounded-md glass-panel text-[10px] font-mono text-buildright-champagne uppercase tracking-wider pointer-events-none">
              FRAME {String(activeFrame).padStart(3, '0')} / {String(sequence.frameCount).padStart(3, '0')}
            </div>
          </div>

          {/* Specification Callouts & CTA Below Video (Responsive Card) */}
          <div className="mt-2.5 sm:mt-3 [@media(max-height:520px)]:mt-1.5 w-full max-w-4xl lg:max-w-5xl flex flex-col sm:flex-row [@media(max-height:520px)]:flex-row items-center justify-between gap-3">
            <p className="text-xs text-slate-300 max-w-md hidden sm:block [@media(max-height:520px)]:hidden">
              {sequence.subhead}
            </p>
            <div className="flex flex-wrap sm:flex-nowrap [@media(max-height:520px)]:flex-nowrap items-center justify-center sm:justify-end gap-2 sm:gap-2.5 w-full sm:w-auto">
              <div className="px-3 sm:px-3.5 py-1.5 rounded-lg glass-panel border border-buildright-bronze/30 text-center flex-1 sm:flex-initial sm:min-w-[95px]">
                <div className="text-sm font-bold font-display text-buildright-champagne">42 Storeys</div>
                <div className="text-[9px] font-mono text-slate-400 uppercase">River Profile</div>
              </div>
              <div className="px-3 sm:px-3.5 py-1.5 rounded-lg glass-panel border border-buildright-bronze/30 text-center flex-1 sm:flex-initial sm:min-w-[95px]">
                <div className="text-sm font-bold font-display text-buildright-lime">BREEAM</div>
                <div className="text-[9px] font-mono text-slate-400 uppercase">Outstanding</div>
              </div>
              <Link
                to="/contact"
                className="w-full sm:w-auto [@media(max-height:520px)]:w-auto px-4 py-2.5 sm:py-2 rounded-lg bg-buildright-bronze hover:bg-buildright-bronzeLight text-white font-medium text-xs transition-all shadow-glow-bronze flex items-center justify-center gap-1.5 whitespace-nowrap"
              >
                <span>Commission BuildRight</span>
                <ArrowRight size={13} />
              </Link>
            </div>
          </div>
        </div>
      </div>
    );
  }

  return null;
};
