import React, { useEffect, useRef, useCallback, useState } from 'react';
import { SequenceManifest } from '../../types/sequence';

interface FrameSequencePlayerProps {
  sequence: SequenceManifest;
  progress?: number; // 0.0 to 1.0 (scroll-driven)
  className?: string;
  onFrameChange?: (currentFrame: number, totalFrames: number) => void;
}

const MAX_CONCURRENT_REQUESTS = 4;
const PRELOAD_WINDOW_SIZE = 6;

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

  // Keep latest onFrameChange callback in a ref to decouple telemetry from rendering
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

  const totalFrames = sequence.frames.length;

  // Track currently desired target frame index with deterministic first-to-last mapping
  const getTargetIndex = useCallback((): number => {
    const safeProgress = Math.max(0, Math.min(1, smoothProgress.current));
    return Math.min(totalFrames - 1, Math.max(0, Math.floor(safeProgress * totalFrames)));
  }, [totalFrames]);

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
  const requestFrame = useCallback((index: number) => {
    if (index < 0 || index >= totalFrames) return;
    if (imageCache.current.has(index)) return;
    if (inFlightRequests.current.has(index)) return;
    if (inFlightRequests.current.size >= MAX_CONCURRENT_REQUESTS) return;

    inFlightRequests.current.add(index);
    const img = new Image();
    img.src = sequence.frames[index];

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
    };

    if (typeof img.decode === 'function') {
      img.decode().then(finalize).catch(finalize);
    } else {
      img.onload = finalize;
      img.onerror = () => {
        inFlightRequests.current.delete(index);
      };
    }
  }, [sequence.frames, totalFrames, getTargetIndex, drawFrame]);

  // Managed Sliding-Window Priority Preloader
  const updatePreloadWindow = useCallback(() => {
    if (inFlightRequests.current.size >= MAX_CONCURRENT_REQUESTS) return;

    const targetIdx = getTargetIndex();
    const isForward = scrollDirection.current === 'forward';

    // Priority list: target frame -> forward lookahead -> backward lookbehind
    const queue: number[] = [];

    // 1. Target frame itself
    if (!imageCache.current.has(targetIdx)) {
      queue.push(targetIdx);
    }

    // 2. Sliding window lookahead based on scroll direction
    for (let offset = 1; offset <= PRELOAD_WINDOW_SIZE; offset++) {
      const primaryIdx = isForward ? targetIdx + offset : targetIdx - offset;
      const secondaryIdx = isForward ? targetIdx - offset : targetIdx + offset;

      if (primaryIdx >= 0 && primaryIdx < totalFrames && !imageCache.current.has(primaryIdx)) {
        queue.push(primaryIdx);
      }
      if (secondaryIdx >= 0 && secondaryIdx < totalFrames && !imageCache.current.has(secondaryIdx)) {
        queue.push(secondaryIdx);
      }
    }

    // Dispatch requests within concurrency limits
    for (const idx of queue) {
      if (inFlightRequests.current.size >= MAX_CONCURRENT_REQUESTS) break;
      requestFrame(idx);
    }
  }, [getTargetIndex, totalFrames, requestFrame]);

  // Initial mount & sequence setup (runs ONLY when sequence.id changes)
  useEffect(() => {
    let isCancelled = false;

    // Load Frame 0 immediately
    const firstImg = new Image();
    firstImg.src = sequence.frames[0];
    firstImg.onload = () => {
      if (isCancelled) return;
      imageCache.current.set(0, firstImg);
      // ONLY draw Frame 0 if no valid frame has been rendered yet
      if (lastRenderedIndex.current === -1) {
        drawFrame(0);
      }
      // Populate initial lookahead window
      updatePreloadWindow();
    };

    // Background idle loader: lazily load remaining frames during browser idle periods
    let idleHandle: number | null = null;
    let nextIdleIdx = 1;

    const idlePreload = () => {
      if (isCancelled) return;
      if (nextIdleIdx < totalFrames) {
        if (!imageCache.current.has(nextIdleIdx) && inFlightRequests.current.size < 2) {
          requestFrame(nextIdleIdx);
        }
        nextIdleIdx++;
        if ('requestIdleCallback' in window) {
          idleHandle = (window as any).requestIdleCallback(idlePreload, { timeout: 100 });
        } else {
          idleHandle = window.setTimeout(idlePreload, 50);
        }
      }
    };

    if ('requestIdleCallback' in window) {
      idleHandle = (window as any).requestIdleCallback(idlePreload, { timeout: 500 });
    } else {
      idleHandle = window.setTimeout(idlePreload, 200);
    }

    return () => {
      isCancelled = true;
      if (idleHandle) {
        if ('cancelIdleCallback' in window) {
          (window as any).cancelIdleCallback(idleHandle);
        } else {
          clearTimeout(idleHandle);
        }
      }
      // Clear cache ONLY when unmounting or switching to a completely different sequence
      imageCache.current.clear();
      inFlightRequests.current.clear();
      if (rafId.current) cancelAnimationFrame(rafId.current);
    };
  }, [sequence.id, drawFrame, totalFrames, requestFrame, updatePreloadWindow]);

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
    updatePreloadWindow();
  }, [progress, updatePreloadWindow]);

  // Smooth LERP animation loop: smoothly interpolates frame progress on scroll
  useEffect(() => {
    let active = true;

    const tick = () => {
      if (!active) return;

      // Smooth easing toward target scroll progress
      const diff = targetProgress.current - smoothProgress.current;
      if (Math.abs(diff) > 0.0005) {
        const accel = (targetProgress.current >= 0.96 || targetProgress.current <= 0.04) ? 0.35 : 0.18;
        smoothProgress.current += diff * accel;
      } else {
        smoothProgress.current = targetProgress.current;
      }

      const targetIndex = getTargetIndex();

      if (targetIndex !== lastRenderedIndex.current) {
        if (imageCache.current.has(targetIndex)) {
          drawFrame(targetIndex);
        } else {
          // Frame not yet in cache: prioritize loading it immediately
          requestFrame(targetIndex);
        }
      }

      rafId.current = requestAnimationFrame(tick);
    };

    rafId.current = requestAnimationFrame(tick);

    return () => {
      active = false;
      if (rafId.current) cancelAnimationFrame(rafId.current);
    };
  }, [drawFrame, getTargetIndex, requestFrame]);

  // Window resize handler
  useEffect(() => {
    const handleResize = () => {
      if (lastRenderedIndex.current >= 0) {
        drawFrame(lastRenderedIndex.current);
      }
    };

    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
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
