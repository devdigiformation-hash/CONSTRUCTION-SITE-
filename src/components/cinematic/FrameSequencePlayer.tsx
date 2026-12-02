import React, { useEffect, useRef, useCallback, useState } from 'react';
import { SequenceManifest } from '../../types/sequence';

interface FrameSequencePlayerProps {
  sequence: SequenceManifest;
  progress?: number; // 0.0 to 1.0 (scroll-driven)
  className?: string;
  onFrameChange?: (currentFrame: number, totalFrames: number) => void;
}

const MAX_CONCURRENT_REQUESTS = 3;
const MAX_URGENT_REQUESTS = 8;
const PRELOAD_WINDOW_SIZE = 3;

export const FrameSequencePlayer: React.FC<FrameSequencePlayerProps> = ({
  sequence,
  progress = 0,
  className = '',
  onFrameChange,
}) => {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const [hasRendered, setHasRendered] = useState<boolean>(false);

  // Cached HTMLImageElement instances and in-flight request tracking
  const imageCache = useRef<Map<number, HTMLImageElement>>(new Map());
  const inFlightRequests = useRef<Set<number>>(new Set());
  const lastRenderedIndex = useRef<number>(-1);

  // Keep latest callbacks/helpers in refs for async loaders
  const onFrameChangeRef = useRef(onFrameChange);
  useEffect(() => {
    onFrameChangeRef.current = onFrameChange;
  }, [onFrameChange]);

  // Smooth scroll interpolation (LERP) refs
  const targetProgress = useRef<number>(progress);
  const smoothProgress = useRef<number>(progress);
  const prevProgress = useRef<number>(progress);
  const scrollDirection = useRef<'forward' | 'backward'>('forward');
  const rafId = useRef<number | null>(null);
  const startAnimationRef = useRef<() => void>(() => {});
  const updatePreloadWindowRef = useRef<() => void>(() => {});
  const isNearViewportRef = useRef<boolean>(sequence.sequenceNumber === 1);

  const totalFrames = sequence.frames.length;

  const progressToIndex = useCallback((value: number): number => {
    const safeProgress = Math.max(0, Math.min(1, value));
    return Math.min(totalFrames - 1, Math.max(0, Math.floor(safeProgress * totalFrames)));
  }, [totalFrames]);

  // Track currently desired target frame index with deterministic first-to-last mapping
  const getTargetIndex = useCallback((): number => {
    return progressToIndex(smoothProgress.current);
  }, [progressToIndex]);

  // Canvas drawing function with device-pixel-ratio scaling & object-fit: cover
  const drawFrame = useCallback((frameIndex: number) => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d', { alpha: false });
    if (!ctx) return;

    const img = imageCache.current.get(frameIndex);
    if (!img || !img.complete || img.naturalWidth === 0) {
      // Retain the last successfully rendered frame to prevent any blank flashes
      return;
    }

    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    const rect = canvas.getBoundingClientRect();
    if (rect.width === 0 || rect.height === 0) return;

    const displayWidth = Math.round(rect.width * dpr);
    const displayHeight = Math.round(rect.height * dpr);

    if (canvas.width !== displayWidth || canvas.height !== displayHeight) {
      canvas.width = displayWidth;
      canvas.height = displayHeight;
    }

    // Cover aspect-ratio calculation
    const imgAspect = img.naturalWidth / img.naturalHeight;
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
    ctx.drawImage(img, offsetX, offsetY, renderW, renderH);

    lastRenderedIndex.current = frameIndex;
    setHasRendered(true);
    onFrameChangeRef.current?.(frameIndex + 1, totalFrames);
  }, [totalFrames]);

  // Request a specific frame with decode offloading and deduplication
  const requestFrame = useCallback((index: number, urgent = false) => {
    if (index < 0 || index >= totalFrames) return;
    if (imageCache.current.has(index)) return;
    if (inFlightRequests.current.has(index)) return;
    const limit = urgent ? MAX_URGENT_REQUESTS : MAX_CONCURRENT_REQUESTS;
    if (inFlightRequests.current.size >= limit) return;

    inFlightRequests.current.add(index);
    const img = new Image();

    const finalize = () => {
      inFlightRequests.current.delete(index);
      if (img.naturalWidth > 0) {
        imageCache.current.set(index, img);
        // If this newly completed frame is the current target, draw it immediately
        const desired = getTargetIndex();
        if (index === desired && lastRenderedIndex.current !== index) {
          drawFrame(index);
        }
      }
      // Continue draining lookahead window and ensure settled frames render
      updatePreloadWindowRef.current();
      startAnimationRef.current();
    };

    if (typeof img.decode === 'function') {
      img.src = sequence.frames[index];
      img.decode().then(finalize).catch(finalize);
    } else {
      img.onload = finalize;
      img.onerror = () => {
        inFlightRequests.current.delete(index);
        updatePreloadWindowRef.current();
      };
      img.src = sequence.frames[index];
    }
  }, [sequence.frames, totalFrames, getTargetIndex, drawFrame]);

  // Managed Sliding-Window Priority Preloader
  const updatePreloadWindow = useCallback(() => {
    // When jumping far, prioritize the destination scroll frame instead of transient midpoints
    const isLargeJump = Math.abs(targetProgress.current - smoothProgress.current) > 0.15;
    const anchorIdx = isLargeJump
      ? progressToIndex(targetProgress.current)
      : getTargetIndex();
    const isForward = scrollDirection.current === 'forward';

    // Always allow the immediate target frame an urgent slot so scrubbing never stalls
    if (!imageCache.current.has(anchorIdx)) {
      requestFrame(anchorIdx, true);
    }

    if (inFlightRequests.current.size >= MAX_CONCURRENT_REQUESTS) return;

    const queue: number[] = [];

    for (let offset = 1; offset <= PRELOAD_WINDOW_SIZE; offset++) {
      const primaryIdx = isForward ? anchorIdx + offset : anchorIdx - offset;
      const secondaryIdx = isForward ? anchorIdx - offset : anchorIdx + offset;

      if (primaryIdx >= 0 && primaryIdx < totalFrames && !imageCache.current.has(primaryIdx)) {
        queue.push(primaryIdx);
      }
      if (secondaryIdx >= 0 && secondaryIdx < totalFrames && !imageCache.current.has(secondaryIdx)) {
        queue.push(secondaryIdx);
      }
    }

    for (const idx of queue) {
      if (inFlightRequests.current.size >= MAX_CONCURRENT_REQUESTS) break;
      requestFrame(idx);
    }
  }, [getTargetIndex, progressToIndex, totalFrames, requestFrame]);

  useEffect(() => {
    updatePreloadWindowRef.current = updatePreloadWindow;
  }, [updatePreloadWindow]);

  // Initial mount & sequence setup (runs ONLY when sequence.id changes)
  useEffect(() => {
    let isCancelled = false;
    isNearViewportRef.current = sequence.sequenceNumber === 1;
    let idleScheduled = false;
    let idleHandle: number | null = null;
    let observer: IntersectionObserver | null = null;
    let nextIdleIdx = 1;

    lastRenderedIndex.current = -1;

    // Load Frame 0 immediately
    const firstImg = new Image();
    firstImg.onload = () => {
      if (isCancelled) return;
      imageCache.current.set(0, firstImg);
      if (lastRenderedIndex.current === -1) {
        drawFrame(0);
      }
      // Only preload lookahead frames on load if this chapter is near the viewport
      if (isNearViewportRef.current) {
        updatePreloadWindow();
      }
    };
    firstImg.src = sequence.frames[0];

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

      while (nextIdleIdx < totalFrames && imageCache.current.has(nextIdleIdx)) {
        nextIdleIdx++;
      }

      if (nextIdleIdx < totalFrames) {
        // Only run background idle preload when user-priority slots are free
        if (inFlightRequests.current.size === 0) {
          requestFrame(nextIdleIdx);
          nextIdleIdx++;
        }
        scheduleIdleStep(120);
      }
    };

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
          }
        },
        { rootMargin: '80% 0px' }
      );
      observer.observe(canvasEl);
      if (sequence.sequenceNumber === 1) {
        scheduleIdleStep(150);
      }
    }

    return () => {
      isCancelled = true;
      observer?.disconnect();
      if (idleHandle !== null) {
        if (typeof window.cancelIdleCallback === 'function') {
          window.cancelIdleCallback(idleHandle);
        } else {
          window.clearTimeout(idleHandle);
        }
      }
      imageCache.current.clear();
      inFlightRequests.current.clear();
      if (rafId.current !== null) {
        cancelAnimationFrame(rafId.current);
        rafId.current = null;
      }
    };
  }, [sequence.id, sequence.frames, sequence.sequenceNumber, drawFrame, totalFrames, requestFrame, updatePreloadWindow]);

  // Smooth on-demand LERP animation loop: stops automatically when settled
  useEffect(() => {
    let active = true;

    const prefersReducedMotion =
      typeof window !== 'undefined' &&
      typeof window.matchMedia === 'function' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    const tick = () => {
      rafId.current = null;
      if (!active) return;

      const diff = targetProgress.current - smoothProgress.current;
      const absDiff = Math.abs(diff);
      const isSettling = !prefersReducedMotion && absDiff > 0.0005;

      if (isSettling) {
        const accel =
          absDiff > 0.2
            ? 0.45
            : targetProgress.current >= 0.96 || targetProgress.current <= 0.04
              ? 0.35
              : 0.18;
        smoothProgress.current += diff * accel;
      } else {
        smoothProgress.current = targetProgress.current;
      }

      const targetIndex = getTargetIndex();

      if (targetIndex !== lastRenderedIndex.current) {
        if (imageCache.current.has(targetIndex)) {
          drawFrame(targetIndex);
        } else if (absDiff <= 0.15) {
          // Urgent fetch for the active frame; avoid wasting slots on far intermediate jump frames
          requestFrame(targetIndex, true);
        }
      }

      if (isSettling) {
        rafId.current = requestAnimationFrame(tick);
      }
    };

    const startAnimation = () => {
      if (!active || rafId.current !== null) return;
      rafId.current = requestAnimationFrame(tick);
    };

    startAnimationRef.current = startAnimation;
    startAnimation();

    return () => {
      active = false;
      startAnimationRef.current = () => {};
      if (rafId.current !== null) {
        cancelAnimationFrame(rafId.current);
        rafId.current = null;
      }
    };
  }, [drawFrame, getTargetIndex, requestFrame]);

  // Keep targetProgress updated with external scroll
  useEffect(() => {
    const clampedProgress = Math.max(0, Math.min(1, progress));
    if (clampedProgress > prevProgress.current) {
      scrollDirection.current = 'forward';
    } else if (clampedProgress < prevProgress.current) {
      scrollDirection.current = 'backward';
    }
    prevProgress.current = clampedProgress;
    targetProgress.current = clampedProgress;
    if (isNearViewportRef.current || clampedProgress > 0) {
      updatePreloadWindow();
    }
    startAnimationRef.current();
  }, [progress, updatePreloadWindow]);

  // Window & container resize handler
  useEffect(() => {
    const handleResize = () => {
      if (lastRenderedIndex.current >= 0) {
        drawFrame(lastRenderedIndex.current);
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
      {/* Fallback Poster until Canvas is drawn */}
      <img
        src={sequence.poster}
        alt={sequence.title}
        className={`absolute inset-0 w-full h-full object-cover transition-opacity duration-500 pointer-events-none ${
          hasRendered ? 'opacity-0' : 'opacity-100'
        }`}
      />
      <canvas
        ref={canvasRef}
        className="w-full h-full block object-cover"
      />
    </div>
  );
};
