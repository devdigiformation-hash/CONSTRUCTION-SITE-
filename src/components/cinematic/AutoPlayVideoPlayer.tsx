import React, { useEffect, useRef, useState, useCallback } from 'react';
import { SequenceManifest } from '../../types/sequence';

interface AutoPlayVideoPlayerProps {
  sequence: SequenceManifest;
  className?: string;
  onProgressChange?: (progress: number) => void;
}

function selectVideoTier(sequence: SequenceManifest): {
  src: string;
  poster: string;
  tier: 'mobile' | 'desktop';
} {
  const desktopSrc = sequence.videoDesktop || `/videos/${sequence.id}.mp4?v=br3`;
  const mobileSrc = sequence.videoMobile || `/videos/${sequence.id}-mobile.mp4?v=br3`;
  const desktopPoster = sequence.poster;
  const mobilePoster = sequence.mobilePoster || sequence.poster;

  if (typeof window === 'undefined') {
    return { src: desktopSrc, poster: desktopPoster, tier: 'desktop' };
  }

  const conn = (navigator as Navigator & { connection?: { saveData?: boolean; effectiveType?: string } }).connection;
  const isSlowNet =
    Boolean(conn?.saveData) ||
    conn?.effectiveType === '2g' ||
    conn?.effectiveType === 'slow-2g' ||
    conn?.effectiveType === '3g';
  const isMobileWidth = window.innerWidth < 768;

  if (isMobileWidth || isSlowNet) {
    return { src: mobileSrc, poster: mobilePoster, tier: 'mobile' };
  }
  return { src: desktopSrc, poster: desktopPoster, tier: 'desktop' };
}

export const AutoPlayVideoPlayer: React.FC<AutoPlayVideoPlayerProps> = ({
  sequence,
  className = '',
  onProgressChange,
}) => {
  const isHero = sequence.sequenceNumber === 1;
  const containerRef = useRef<HTMLDivElement | null>(null);
  const videoRef = useRef<HTMLVideoElement | null>(null);

  const [tierSelection, setTierSelection] = useState(() => selectVideoTier(sequence));
  const [isNearViewport, setIsNearViewport] = useState<boolean>(isHero);
  const [hasError, setHasError] = useState<boolean>(false);

  // Visibility & visit lifecycle state (refs prevent unnecessary React re-renders)
  const isInViewRef = useRef<boolean>(false);
  const hasEndedInVisitRef = useRef<boolean>(false);
  const pendingResetZeroRef = useRef<boolean>(false);
  const playSessionRef = useRef<number>(0);
  const gestureCleanupRef = useRef<(() => void) | null>(null);
  const onProgressRef = useRef(onProgressChange);

  useEffect(() => {
    onProgressRef.current = onProgressChange;
  }, [onProgressChange]);

  // Update tier only if crossing desktop/mobile 768px threshold
  useEffect(() => {
    const handleResize = () => {
      const next = selectVideoTier(sequence);
      setTierSelection((prev) => (prev.tier !== next.tier ? next : prev));
    };
    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, [sequence]);

  const seekToStart = useCallback((video: HTMLVideoElement) => {
    if (video.readyState >= 1) {
      try {
        video.currentTime = 0;
        pendingResetZeroRef.current = false;
      } catch {
        pendingResetZeroRef.current = true;
      }
    } else {
      pendingResetZeroRef.current = true;
    }
  }, []);

  const attemptPlay = useCallback((video: HTMLVideoElement, fromBeginning: boolean) => {
    video.muted = true;
    video.defaultMuted = true;
    video.playsInline = true;
    video.playbackRate = 1.0;

    if (fromBeginning && video.currentTime > 0.15) {
      seekToStart(video);
    }

    const session = ++playSessionRef.current;
    const playPromise = video.play();
    if (playPromise && typeof playPromise.then === 'function') {
      playPromise
        .then(() => {
          if (
            session !== playSessionRef.current ||
            !isInViewRef.current ||
            hasEndedInVisitRef.current
          ) {
            video.pause();
          }
        })
        .catch((err: unknown) => {
          if (session !== playSessionRef.current) return;
          const name = (err as { name?: string })?.name;
          if (name === 'AbortError') return;

          if (name === 'NotAllowedError' && !gestureCleanupRef.current) {
            const resumeOnGesture = () => {
              gestureCleanupRef.current?.();
              const v = videoRef.current;
              if (v && isInViewRef.current && !hasEndedInVisitRef.current) {
                v.muted = true;
                v.play().catch(() => {});
              }
            };
            gestureCleanupRef.current = () => {
              gestureCleanupRef.current = null;
              window.removeEventListener('pointerdown', resumeOnGesture);
              window.removeEventListener('touchstart', resumeOnGesture);
              window.removeEventListener('keydown', resumeOnGesture);
            };
            window.addEventListener('pointerdown', resumeOnGesture, { once: true, passive: true });
            window.addEventListener('touchstart', resumeOnGesture, { once: true, passive: true });
            window.addEventListener('keydown', resumeOnGesture, { once: true, passive: true });
          }
        });
    }
  }, [seekToStart]);

  // Nearby pre-warm observer (loads below-the-fold metadata/stream only when approaching view)
  useEffect(() => {
    if (isHero) {
      setIsNearViewport(true);
      return;
    }
    const el = containerRef.current;
    if (!el || typeof IntersectionObserver === 'undefined') {
      setIsNearViewport(true);
      return;
    }

    const prewarmObserver = new IntersectionObserver(
      (entries) => {
        if (entries.some((entry) => entry.isIntersecting)) {
          setIsNearViewport(true);
          prewarmObserver.disconnect();
        }
      },
      { rootMargin: '450px 0px', threshold: 0 }
    );

    prewarmObserver.observe(el);
    return () => prewarmObserver.disconnect();
  }, [isHero]);

  // Primary visibility observer with enter/exit hysteresis:
  // - Enter (>= 30% visible or >= 35% of viewport height): play from frame 0
  // - Stay visible: keep playing uninterrupted; if ended, hold final frame
  // - Leave (<= 5% visible / off-screen): pause, reset to 0, re-arm for next visit
  useEffect(() => {
    const el = containerRef.current;
    const video = videoRef.current;
    if (!el || !video) return;

    video.muted = true;
    video.defaultMuted = true;

    if (typeof IntersectionObserver === 'undefined') {
      isInViewRef.current = true;
      attemptPlay(video, true);
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        const entry = entries[entries.length - 1];
        if (!entry) return;

        const vwH = window.innerHeight || 800;
        const rectH = entry.boundingClientRect.height || 1;
        const visibleH = entry.intersectionRect.height || 0;
        const meetsEnterThreshold =
          entry.isIntersecting &&
          (entry.intersectionRatio >= 0.3 || visibleH >= Math.min(rectH * 0.45, vwH * 0.35));
        const meetsExitThreshold =
          !entry.isIntersecting || (entry.intersectionRatio <= 0.05 && visibleH <= 12);

        if (!isInViewRef.current && meetsEnterThreshold) {
          isInViewRef.current = true;
          setIsNearViewport(true);
          if (!hasEndedInVisitRef.current) {
            onProgressRef.current?.(0);
            attemptPlay(video, true);
          }
        } else if (isInViewRef.current && meetsExitThreshold) {
          isInViewRef.current = false;
          hasEndedInVisitRef.current = false;
          playSessionRef.current++;
          video.pause();
          seekToStart(video);
          onProgressRef.current?.(0);
        }
      },
      { threshold: [0, 0.05, 0.15, 0.3, 0.5, 0.75] }
    );

    observer.observe(el);
    return () => {
      observer.disconnect();
      gestureCleanupRef.current?.();
      playSessionRef.current++;
      video.pause();
    };
  }, [attemptPlay, seekToStart, tierSelection.src]);

  const handleLoadedMetadata = () => {
    const video = videoRef.current;
    if (!video) return;
    if (pendingResetZeroRef.current) {
      pendingResetZeroRef.current = false;
      try {
        video.currentTime = 0;
      } catch {
        // Ignore seek errors prior to buffer readiness
      }
    }
    if (isInViewRef.current && !hasEndedInVisitRef.current && video.paused) {
      attemptPlay(video, false);
    }
  };

  const handleTimeUpdate = () => {
    const video = videoRef.current;
    if (!video || !video.duration || !Number.isFinite(video.duration)) return;
    onProgressRef.current?.(Math.min(1, Math.max(0, video.currentTime / video.duration)));
  };

  const handleEnded = () => {
    hasEndedInVisitRef.current = true;
    onProgressRef.current?.(1);
  };

  return (
    <div
      ref={containerRef}
      data-video-chapter={sequence.id}
      className={`relative overflow-hidden bg-buildright-navy ${className}`}
    >
      {hasError ? (
        <img
          src={tierSelection.poster}
          alt={sequence.title}
          className="w-full h-full object-cover"
        />
      ) : (
        <video
          ref={videoRef}
          key={tierSelection.src}
          src={tierSelection.src}
          poster={tierSelection.poster}
          autoPlay={isHero}
          muted
          playsInline
          preload={isHero || isNearViewport ? 'auto' : 'metadata'}
          disablePictureInPicture
          disableRemotePlayback
          onLoadedMetadata={handleLoadedMetadata}
          onTimeUpdate={handleTimeUpdate}
          onEnded={handleEnded}
          onError={() => setHasError(true)}
          aria-label={sequence.title}
          className="w-full h-full object-cover block"
        />
      )}
    </div>
  );
};
