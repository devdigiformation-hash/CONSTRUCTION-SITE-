import React, { useEffect, useRef, useCallback, useState, useMemo } from 'react';
import { SequenceManifest } from '../../types/sequence';
import { subscribePrefetch, triggerSequencePrefetch } from '../../utils/sequencePrefetcher';

interface FrameSequencePlayerProps {
  sequence: SequenceManifest;
  progress?: number; // Optional fallback prop (0.0 to 1.0)
  progressRef?: React.MutableRefObject<number>; // Zero-rerender scroll driver
  registerWakeup?: (fn: (() => void) | null) => void;
  nextSequenceId?: string;
  className?: string;
  onFrameChange?: (currentFrame: number, totalFrames: number) => void;
}

interface CachedFrame {
  source: ImageBitmap | HTMLImageElement;
  isBitmap: boolean;
  lastUsed: number;
}

const MAX_LOOKAHEAD_CONCURRENT = 3;
const MAX_URGENT_CONCURRENT = 6;
const PRELOAD_WINDOW_SIZE = 4;
const MAX_OFFSCREEN_CACHE = 16;

function selectDeviceFrames(sequence: SequenceManifest): { frames: string[]; poster: string; tier: 'mobile' | 'desktop' } {
  if (typeof window === 'undefined') {
    return { frames: sequence.frames, poster: sequence.poster, tier: 'desktop' };
  }
  const conn = (navigator as Navigator & { connection?: { saveData?: boolean; effectiveType?: string } }).connection;
  const isSlowNet = Boolean(conn?.saveData) || conn?.effectiveType === '2g' || conn?.effectiveType === 'slow-2g' || conn?.effectiveType === '3g';
  const isMobileWidth = window.innerWidth < 768;
  if ((isMobileWidth || isSlowNet) && sequence.mobileFrames && sequence.mobileFrames.length === sequence.frames.length) {
    return {
      frames: sequence.mobileFrames,
      poster: sequence.mobilePoster || sequence.mobileFrames[0],
      tier: 'mobile',
    };
  }
  return {
    frames: sequence.frames,
    poster: sequence.poster,
    tier: 'desktop',
  };
}

function getSourceDimensions(source: ImageBitmap | HTMLImageElement): { width: number; height: number } {
  if (typeof HTMLImageElement !== 'undefined' && source instanceof HTMLImageElement) {
    return { width: source.naturalWidth, height: source.naturalHeight };
  }
  return { width: (source as ImageBitmap).width, height: (source as ImageBitmap).height };
}

function closeCachedEntry(entry: CachedFrame): void {
  if (entry.isBitmap && typeof (entry.source as ImageBitmap).close === 'function') {
    try {
      (entry.source as ImageBitmap).close();
    } catch {
      // Ignore already-closed bitmap
    }
  }
}

export const FrameSequencePlayer: React.FC<FrameSequencePlayerProps> = ({
  sequence,
  progress = 0,
  progressRef,
  registerWakeup,
  nextSequenceId,
  className = '',
  onFrameChange,
}) => {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const [hasRendered, setHasRendered] = useState<boolean>(false);
  const [tier, setTier] = useState<'mobile' | 'desktop'>(() => selectDeviceFrames(sequence).tier);

  const activeTier = useMemo(() => {
    if (tier === 'mobile' && sequence.mobileFrames && sequence.mobileFrames.length === sequence.frames.length) {
      return {
        frames: sequence.mobileFrames,
        poster: sequence.mobilePoster || sequence.mobileFrames[0],
      };
    }
    return {
      frames: sequence.frames,
      poster: sequence.poster,
    };
  }, [tier, sequence]);

  const activeFrames = activeTier.frames;
  const activePoster = activeTier.poster;
  const totalFrames = activeFrames.length;

  // Pinned keyframe indices retained across LRU eviction for instant scrub & reverse fallback
  const pinnedIndices = useMemo(() => {
    const set = new Set<number>([0, Math.max(0, totalFrames - 1)]);
    if (totalFrames >= 4) {
      set.add(Math.round((totalFrames - 1) * 0.25));
      set.add(Math.round((totalFrames - 1) * 0.5));
      set.add(Math.round((totalFrames - 1) * 0.75));
    }
    return set;
  }, [totalFrames]);

  // Decoded frame LRU cache & abortable in-flight controllers
  const frameCache = useRef<Map<number, CachedFrame>>(new Map());
  const inFlightControllers = useRef<Map<number, AbortController>>(new Map());
  const lastRenderedIndex = useRef<number>(-1);
  const accessCounter = useRef<number>(0);
  const failedIndices = useRef<Set<number>>(new Set());
  const nextPrefetchFired = useRef<boolean>(false);

  // Dev-only diagnostics state
  const [devStats, setDevStats] = useState<{
    frame: number;
    cached: number;
    inFlight: number;
    failed: number;
    progress: number;
  }>({ frame: 1, cached: 0, inFlight: 0, failed: 0, progress: 0 });

  const onFrameChangeRef = useRef(onFrameChange);
  useEffect(() => {
    onFrameChangeRef.current = onFrameChange;
  }, [onFrameChange]);

  // Smooth scroll interpolation (LERP) refs
  const initialProgress = progressRef ? progressRef.current : progress;
  const targetProgress = useRef<number>(initialProgress);
  const smoothProgress = useRef<number>(initialProgress);
  const prevProgress = useRef<number>(initialProgress);
  const scrollDirection = useRef<'forward' | 'backward'>('forward');
  const rafId = useRef<number | null>(null);
  const startAnimationRef = useRef<() => void>(() => {});
  const updatePreloadWindowRef = useRef<() => void>(() => {});
  const isNearViewportRef = useRef<boolean>(sequence.sequenceNumber === 1);
  const isMountedRef = useRef<boolean>(true);

  // Exact Phase 5 index mapping: clamp(round(progress * (N - 1)), 0, N - 1)
  const progressToIndex = useCallback((value: number): number => {
    const safe = Math.max(0, Math.min(1, value));
    return Math.min(totalFrames - 1, Math.max(0, Math.round(safe * (totalFrames - 1))));
  }, [totalFrames]);

  const getTargetIndex = useCallback((): number => {
    return progressToIndex(smoothProgress.current);
  }, [progressToIndex]);

  const updateDevTelemetry = useCallback((frameIdx: number) => {
    if (!import.meta.env.DEV) return;
    const stats = {
      frame: frameIdx + 1,
      cached: frameCache.current.size,
      inFlight: inFlightControllers.current.size,
      failed: failedIndices.current.size,
      progress: Number(smoothProgress.current.toFixed(3)),
    };
    setDevStats(stats);
    const globalDiag = (window as Window & { __BUILDRIGHT_DIAG__?: Record<string, unknown> }).__BUILDRIGHT_DIAG__ || {};
    globalDiag[sequence.id] = { ...stats, totalFrames, tier };
    (window as Window & { __BUILDRIGHT_DIAG__?: Record<string, unknown> }).__BUILDRIGHT_DIAG__ = globalDiag;
  }, [sequence.id, totalFrames, tier]);

  // Evict oldest non-pinned decoded frames when off-screen to preserve device memory
  const trimCache = useCallback((maxNonPinned: number) => {
    if (frameCache.current.size <= maxNonPinned + pinnedIndices.size) return;
    const evictCandidates: Array<[number, CachedFrame]> = [];
    frameCache.current.forEach((entry, idx) => {
      if (!pinnedIndices.has(idx) && idx !== lastRenderedIndex.current) {
        evictCandidates.push([idx, entry]);
      }
    });
    if (evictCandidates.length <= maxNonPinned) return;
    evictCandidates.sort((a, b) => a[1].lastUsed - b[1].lastUsed);
    const toRemove = evictCandidates.length - maxNonPinned;
    for (let i = 0; i < toRemove; i++) {
      const [idx, entry] = evictCandidates[i];
      closeCachedEntry(entry);
      frameCache.current.delete(idx);
    }
  }, [pinnedIndices]);

  // Canvas draw with high-DPI scaling & object-fit: cover
  const drawFrame = useCallback((frameIndex: number, reportAsTarget = true) => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d', { alpha: false });
    if (!ctx) return;

    const entry = frameCache.current.get(frameIndex);
    if (!entry) return;

    const { width: srcW, height: srcH } = getSourceDimensions(entry.source);
    if (srcW === 0 || srcH === 0) return;

    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    const rect = canvas.getBoundingClientRect();
    if (rect.width === 0 || rect.height === 0) return;

    const displayWidth = Math.round(rect.width * dpr);
    const displayHeight = Math.round(rect.height * dpr);

    if (canvas.width !== displayWidth || canvas.height !== displayHeight) {
      canvas.width = displayWidth;
      canvas.height = displayHeight;
    }

    const imgAspect = srcW / srcH;
    const canvasAspect = canvas.width / canvas.height;

    let renderW: number;
    let renderH: number;
    let offsetX: number;
    let offsetY: number;

    if (canvasAspect > imgAspect) {
      renderW = canvas.width;
      renderH = Math.round(canvas.width / imgAspect);
      offsetX = 0;
      offsetY = Math.round((canvas.height - renderH) / 2);
    } else {
      renderH = canvas.height;
      renderW = Math.round(canvas.height * imgAspect);
      offsetY = 0;
      offsetX = Math.round((canvas.width - renderW) / 2);
    }

    ctx.imageSmoothingEnabled = true;
    ctx.imageSmoothingQuality = 'high';
    ctx.drawImage(entry.source, offsetX, offsetY, renderW, renderH);

    entry.lastUsed = ++accessCounter.current;
    lastRenderedIndex.current = frameIndex;
    canvas.setAttribute('data-frame', String(frameIndex + 1));
    setHasRendered(true);
    if (reportAsTarget) {
      onFrameChangeRef.current?.(frameIndex + 1, totalFrames);
    }
    updateDevTelemetry(frameIndex);
  }, [totalFrames, updateDevTelemetry]);

  // Nearest cached frame fallback strictly between lastRendered and desired target so scrubbing never freezes
  const findNearestCachedFallback = useCallback((desiredIdx: number): number | null => {
    const lastIdx = lastRenderedIndex.current;
    let bestIdx: number | null = null;
    let bestDist = Infinity;

    frameCache.current.forEach((_, idx) => {
      if (idx === lastIdx) return;
      if (lastIdx >= 0) {
        const minBound = Math.min(lastIdx, desiredIdx);
        const maxBound = Math.max(lastIdx, desiredIdx);
        if (idx < minBound || idx > maxBound) return;
      }
      const dist = Math.abs(desiredIdx - idx);
      if (dist < bestDist) {
        bestDist = dist;
        bestIdx = idx;
      }
    });
    return bestIdx;
  }, []);

  // Abort stale in-flight fetches far from the active anchor frame
  const abortStaleRequests = useCallback((anchorIdx: number) => {
    inFlightControllers.current.forEach((controller, idx) => {
      if (!pinnedIndices.has(idx) && Math.abs(idx - anchorIdx) > 10) {
        controller.abort();
        inFlightControllers.current.delete(idx);
      }
    });
  }, [pinnedIndices]);

  // Fetch & off-thread decode via fetch + AbortController + createImageBitmap (with Image fallback)
  const requestFrame = useCallback((index: number, urgent = false) => {
    if (index < 0 || index >= totalFrames) return;
    if (frameCache.current.has(index)) return;
    if (inFlightControllers.current.has(index)) return;

    const limit = urgent ? MAX_URGENT_CONCURRENT : MAX_LOOKAHEAD_CONCURRENT;
    if (inFlightControllers.current.size >= limit) return;

    const controller = new AbortController();
    inFlightControllers.current.set(index, controller);
    const frameUrl = activeFrames[index];

    const onEntryReady = (entry: CachedFrame) => {
      inFlightControllers.current.delete(index);
      if (!isMountedRef.current || controller.signal.aborted) {
        closeCachedEntry(entry);
        return;
      }
      failedIndices.current.delete(index);
      const existing = frameCache.current.get(index);
      if (existing) {
        closeCachedEntry(entry);
      } else {
        frameCache.current.set(index, entry);
      }

      const desired = getTargetIndex();
      if (index === desired && lastRenderedIndex.current !== index) {
        drawFrame(index, true);
      } else if (!frameCache.current.has(desired) && lastRenderedIndex.current !== index) {
        const fallbackIdx = findNearestCachedFallback(desired);
        if (fallbackIdx === index) {
          drawFrame(index, true);
        }
      }

      updatePreloadWindowRef.current();
      startAnimationRef.current();
    };

    const loadViaImageFallback = () => {
      const img = new Image();
      img.onload = () => {
        if (img.naturalWidth > 0) {
          onEntryReady({ source: img, isBitmap: false, lastUsed: ++accessCounter.current });
        } else {
          inFlightControllers.current.delete(index);
        }
      };
      img.onerror = () => {
        inFlightControllers.current.delete(index);
        failedIndices.current.add(index);
        updatePreloadWindowRef.current();
      };
      img.src = frameUrl;
    };

    if (typeof fetch === 'function' && typeof createImageBitmap === 'function') {
      fetch(frameUrl, { signal: controller.signal })
        .then((res) => {
          if (!res.ok) throw new Error(`HTTP ${res.status}`);
          return res.blob();
        })
        .then((blob) => createImageBitmap(blob))
        .then((bitmap) => {
          onEntryReady({ source: bitmap, isBitmap: true, lastUsed: ++accessCounter.current });
        })
        .catch((err) => {
          inFlightControllers.current.delete(index);
          if (err && (err as { name?: string }).name === 'AbortError') {
            return;
          }
          failedIndices.current.add(index);
          updatePreloadWindowRef.current();
        });
    } else {
      loadViaImageFallback();
    }
  }, [activeFrames, totalFrames, getTargetIndex, drawFrame, findNearestCachedFallback]);

  // Sliding-window + sparse keyframe priority preloader
  const updatePreloadWindow = useCallback(() => {
    const isLargeJump = Math.abs(targetProgress.current - smoothProgress.current) > 0.15;
    const anchorIdx = isLargeJump
      ? progressToIndex(targetProgress.current)
      : getTargetIndex();

    abortStaleRequests(anchorIdx);

    if (!frameCache.current.has(anchorIdx)) {
      requestFrame(anchorIdx, true);
    }

    if (inFlightControllers.current.size >= MAX_LOOKAHEAD_CONCURRENT) return;

    const isForward = scrollDirection.current === 'forward';
    const queue: number[] = [];

    // 1. Keyframes first (ensures immediate scrub responsiveness across the whole sequence)
    pinnedIndices.forEach((pinIdx) => {
      if (!frameCache.current.has(pinIdx)) queue.push(pinIdx);
    });

    // 2. Directional sliding window around active anchor
    for (let offset = 1; offset <= PRELOAD_WINDOW_SIZE; offset++) {
      const primaryIdx = isForward ? anchorIdx + offset : anchorIdx - offset;
      const secondaryIdx = isForward ? anchorIdx - offset : anchorIdx + offset;

      if (primaryIdx >= 0 && primaryIdx < totalFrames && !frameCache.current.has(primaryIdx)) {
        queue.push(primaryIdx);
      }
      if (secondaryIdx >= 0 && secondaryIdx < totalFrames && !frameCache.current.has(secondaryIdx)) {
        queue.push(secondaryIdx);
      }
    }

    for (const idx of queue) {
      if (inFlightControllers.current.size >= MAX_LOOKAHEAD_CONCURRENT) break;
      requestFrame(idx, false);
    }
  }, [getTargetIndex, progressToIndex, abortStaleRequests, pinnedIndices, totalFrames, requestFrame]);

  useEffect(() => {
    updatePreloadWindowRef.current = updatePreloadWindow;
  }, [updatePreloadWindow]);

  // Re-evaluate responsive tier on major desktop/mobile breakpoint switch
  useEffect(() => {
    const handleTierResize = () => {
      const nextTier = selectDeviceFrames(sequence).tier;
      setTier((prev) => (prev !== nextTier ? nextTier : prev));
    };
    window.addEventListener('resize', handleTierResize);
    return () => window.removeEventListener('resize', handleTierResize);
  }, [sequence]);

  // Sequence setup, IntersectionObserver, background idle loader & cross-chapter prefetch listener
  useEffect(() => {
    isMountedRef.current = true;
    let isCancelled = false;
    isNearViewportRef.current = sequence.sequenceNumber === 1;
    let idleScheduled = false;
    let idleHandle: number | null = null;
    let observer: IntersectionObserver | null = null;
    let nextIdleIdx = 1;

    lastRenderedIndex.current = -1;
    failedIndices.current.clear();
    nextPrefetchFired.current = false;

    // Fetch Frame 0 immediately via active tier
    requestFrame(0, true);

    const scheduleIdleStep = (delay: number) => {
      if (isCancelled || idleScheduled || !isNearViewportRef.current || nextIdleIdx >= totalFrames) return;
      idleScheduled = true;
      if (typeof window.requestIdleCallback === 'function') {
        idleHandle = window.requestIdleCallback(idlePreload, { timeout: delay });
      } else {
        idleHandle = window.setTimeout(idlePreload, delay);
      }
    };

    const idlePreload = () => {
      idleScheduled = false;
      idleHandle = null;
      if (isCancelled || !isNearViewportRef.current) return;

      while (nextIdleIdx < totalFrames && frameCache.current.has(nextIdleIdx)) {
        nextIdleIdx++;
      }

      if (nextIdleIdx < totalFrames) {
        if (inFlightControllers.current.size === 0) {
          requestFrame(nextIdleIdx, false);
          nextIdleIdx++;
        }
        scheduleIdleStep(100);
      } else if (nextSequenceId && !nextPrefetchFired.current) {
        nextPrefetchFired.current = true;
        triggerSequencePrefetch(nextSequenceId);
      }
    };

    // Listen for prefetch trigger from preceding chapter
    const unsubscribePrefetch = subscribePrefetch((prefetchedId) => {
      if (isCancelled || prefetchedId !== sequence.id) return;
      pinnedIndices.forEach((pinIdx) => {
        if (!frameCache.current.has(pinIdx) && inFlightControllers.current.size < MAX_LOOKAHEAD_CONCURRENT) {
          requestFrame(pinIdx, false);
        }
      });
    });

    const canvasEl = canvasRef.current;
    if (!canvasEl || typeof IntersectionObserver === 'undefined') {
      isNearViewportRef.current = true;
      scheduleIdleStep(200);
    } else {
      observer = new IntersectionObserver(
        (entries) => {
          const visible = entries.some((entry) => entry.isIntersecting);
          isNearViewportRef.current = visible;
          if (visible) {
            updatePreloadWindowRef.current();
            scheduleIdleStep(sequence.sequenceNumber === 1 ? 150 : 250);
          } else {
            // Abort obsolete offscreen fetches & trim excess intermediate bitmaps to conserve RAM
            inFlightControllers.current.forEach((ctrl, idx) => {
              if (!pinnedIndices.has(idx)) {
                ctrl.abort();
                inFlightControllers.current.delete(idx);
              }
            });
            trimCache(MAX_OFFSCREEN_CACHE);
          }
        },
        { rootMargin: '90% 0px' }
      );
      observer.observe(canvasEl);
      if (sequence.sequenceNumber === 1) {
        scheduleIdleStep(150);
      }
    }

    return () => {
      isCancelled = true;
      isMountedRef.current = false;
      unsubscribePrefetch();
      observer?.disconnect();
      if (idleHandle !== null) {
        if (typeof window.cancelIdleCallback === 'function') {
          window.cancelIdleCallback(idleHandle);
        } else {
          window.clearTimeout(idleHandle);
        }
      }
      inFlightControllers.current.forEach((ctrl) => ctrl.abort());
      inFlightControllers.current.clear();
      frameCache.current.forEach((entry) => closeCachedEntry(entry));
      frameCache.current.clear();
      if (rafId.current !== null) {
        cancelAnimationFrame(rafId.current);
        rafId.current = null;
      }
    };
  }, [sequence.id, sequence.sequenceNumber, activeFrames, totalFrames, pinnedIndices, nextSequenceId, requestFrame, trimCache]);

  // Smooth on-demand LERP animation loop (zero React re-renders while scrubbing!)
  useEffect(() => {
    let active = true;
    const prefersReducedMotion =
      typeof window !== 'undefined' &&
      typeof window.matchMedia === 'function' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    const tick = () => {
      rafId.current = null;
      if (!active) return;

      if (progressRef) {
        const clamped = Math.max(0, Math.min(1, progressRef.current));
        if (clamped > prevProgress.current) {
          scrollDirection.current = 'forward';
        } else if (clamped < prevProgress.current) {
          scrollDirection.current = 'backward';
        }
        prevProgress.current = clamped;
        targetProgress.current = clamped;
      }

      // Trigger prefetch of next chapter once user crosses 50% of current sequence
      if (nextSequenceId && !nextPrefetchFired.current && targetProgress.current >= 0.5) {
        nextPrefetchFired.current = true;
        triggerSequencePrefetch(nextSequenceId);
      }

      const diff = targetProgress.current - smoothProgress.current;
      const absDiff = Math.abs(diff);
      const isSettling = !prefersReducedMotion && absDiff > 0.0005;

      if (isSettling) {
        const accel =
          absDiff > 0.2
            ? 0.45
            : targetProgress.current >= 0.96 || targetProgress.current <= 0.04
              ? 0.35
              : 0.22;
        smoothProgress.current += diff * accel;
      } else {
        smoothProgress.current = targetProgress.current;
      }

      const targetIndex = getTargetIndex();

      if (targetIndex !== lastRenderedIndex.current) {
        if (frameCache.current.has(targetIndex)) {
          drawFrame(targetIndex, true);
        } else {
          if (absDiff <= 0.18 || !isSettling) {
            requestFrame(targetIndex, true);
          }
          // Render nearest cached monotonic frame so visuals stay responsive during fast scrubs
          const fallbackIdx = findNearestCachedFallback(targetIndex);
          if (fallbackIdx !== null && fallbackIdx !== lastRenderedIndex.current) {
            drawFrame(fallbackIdx, false);
          }
        }
      }

      if (isSettling) {
        rafId.current = requestAnimationFrame(tick);
      }
    };

    const startAnimation = () => {
      if (!active) return;
      if (isNearViewportRef.current || (progressRef ? progressRef.current > 0 : targetProgress.current > 0)) {
        updatePreloadWindowRef.current();
      }
      if (rafId.current === null) {
        rafId.current = requestAnimationFrame(tick);
      }
    };

    startAnimationRef.current = startAnimation;
    registerWakeup?.(startAnimation);
    startAnimation();

    return () => {
      active = false;
      startAnimationRef.current = () => {};
      registerWakeup?.(null);
      if (rafId.current !== null) {
        cancelAnimationFrame(rafId.current);
        rafId.current = null;
      }
    };
  }, [progressRef, nextSequenceId, registerWakeup, drawFrame, getTargetIndex, requestFrame, findNearestCachedFallback]);

  // Fallback sync if controlled via progress prop
  useEffect(() => {
    if (progressRef) return;
    const clampedProgress = Math.max(0, Math.min(1, progress));
    if (clampedProgress > prevProgress.current) {
      scrollDirection.current = 'forward';
    } else if (clampedProgress < prevProgress.current) {
      scrollDirection.current = 'backward';
    }
    prevProgress.current = clampedProgress;
    targetProgress.current = clampedProgress;
    startAnimationRef.current();
  }, [progress, progressRef]);

  // Window & container resize handler
  useEffect(() => {
    const handleResize = () => {
      if (lastRenderedIndex.current >= 0) {
        drawFrame(lastRenderedIndex.current, false);
      }
    };

    window.addEventListener('resize', handleResize);
    const canvasEl = canvasRef.current;
    let resizeObserver: ResizeObserver | null = null;
    if (canvasEl && typeof ResizeObserver !== 'undefined') {
      resizeObserver = new ResizeObserver(handleResize);
      resizeObserver.observe(canvasEl);
    }

    return () => {
      window.removeEventListener('resize', handleResize);
      resizeObserver?.disconnect();
    };
  }, [drawFrame]);

  return (
    <div className={`relative overflow-hidden bg-buildright-navy ${className}`}>
      {/* First-frame poster (identical URL to frame 0 so zero duplicate fetch) */}
      <img
        src={activePoster}
        alt={sequence.title}
        loading={sequence.sequenceNumber === 1 ? 'eager' : 'lazy'}
        decoding="async"
        {...({ fetchpriority: sequence.sequenceNumber === 1 ? 'high' : 'low' } as Record<string, string>)}
        className={`absolute inset-0 w-full h-full object-cover transition-opacity duration-300 pointer-events-none ${
          hasRendered ? 'opacity-0' : 'opacity-100'
        }`}
      />
      <canvas
        ref={canvasRef}
        className="w-full h-full block object-cover"
      />
      {/* Development-only diagnostic HUD (tree-shaken in production builds) */}
      {import.meta.env.DEV && (
        <div
          data-testid={`diag-${sequence.id}`}
          className="absolute bottom-2 right-2 z-30 px-2 py-1 rounded bg-black/80 text-[10px] font-mono text-emerald-300 border border-emerald-500/40 pointer-events-none"
        >
          {sequence.id} ({tier}) • {devStats.frame}/{totalFrames} • cache:{devStats.cached} net:{devStats.inFlight} err:{devStats.failed} • p:{devStats.progress}
        </div>
      )}
    </div>
  );
};
