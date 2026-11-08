# BUILDRIGHT CONSTRUCTION — ROOT CAUSE FIX & VERIFICATION REPORT
## Surgical React Lifecycle Repair, Canvas Stability & Frame-Sequence Performance

**Website:** `http://localhost:7079/`  
**Project Directory:** `C:\Users\user\Documents\construction`  
**Audit Report Reference:** `BUILDRIGHT_ROOT_CAUSE_AUDIT.md`  
**Execution Date:** 2026-11-08  
**Status:** ALL FIXES IMPLEMENTED AND VERIFIED IN RUNNING BROWSER  

---

## 1. ORIGINAL CONFIRMED ROOT CAUSE

The BuildRight construction website previously exhibited severe frame flickering, backward jumping, and playback instability. Even when the user was held at a completely stationary scroll position, the canvas continuously oscillated between the target frame and Frame 1 (`frame_001.webp`), drawing Frame 1 up to 60 times per second.

The root cause was an architectural feedback loop between React component lifecycles, callback identities, and unmonitored canvas frame overwrites:

1. **Unmemoized Callback:** `ScrollFilmChapter.tsx` instantiated an inline callback `handleFrameChange = (cur: number) => { setActiveFrame(cur); }` without memoization.
2. **Unstable Dependency Chain:** In `FrameSequencePlayer.tsx`, `drawFrame` was wrapped in `useCallback(..., [totalFrames, onFrameChange])`. Every time a frame was drawn, `onFrameChange` was called, triggering a parent state update, causing the parent to re-render, passing a new `handleFrameChange` reference, and re-creating `drawFrame`.
3. **Destructive Cache Wiping:** The preloader `useEffect` included `drawFrame` in its dependency array. Every frame render triggered the effect cleanup:
   ```ts
   imageCache.current.clear();
   ```
   This emptied the memory cache of all loaded HTMLImageElement instances on every frame.
4. **Forced Frame Zero Draw:** When the preloader re-mounted after the cache wipe, `firstImg.onload` unconditionally executed:
   ```ts
   drawFrame(0);
   ```
   This forcefully drew Frame 1 (`frame_001.webp`) over the canvas, overriding the user's scroll position.
5. **No-Store Caching:** `server.cjs` served all assets with `Cache-Control: no-store`, preventing the browser from caching decoded images. The browser repeatedly refetched ~98 MB of image data across localhost TCP sockets.

---

## 2. EXACT FILES MODIFIED

Only three files were modified. Zero new packages or unnecessary dependencies were introduced.

| File Path | Lines Modified | Purpose |
| :--- | :---: | :--- |
| [`src/components/cinematic/ScrollFilmChapter.tsx`](file:///c:/Users/user/Documents/construction/src/components/cinematic/ScrollFilmChapter.tsx) | `+4, -4` | Stabilized parent `handleFrameChange` with `useCallback` and prevented redundant state updates. |
| [`src/components/cinematic/FrameSequencePlayer.tsx`](file:///c:/Users/user/Documents/construction/src/components/cinematic/FrameSequencePlayer.tsx) | `+156, -39` | Decoupled telemetry via `useRef`, prevented forced Frame 0 redraws, bound preloading to a concurrency-controlled sliding window, and eliminated effect invalidation. |
| [`server.cjs`](file:///c:/Users/user/Documents/construction/server.cjs) | `+8, -1` | Added production immutable caching for WebP image sequences and static assets while preserving `no-cache` for HTML. |

---

## 3. EXPLANATION OF CODE CHANGES

### A. React Callback Decoupling & Parent State Stabilization
**File:** `ScrollFilmChapter.tsx` (Lines 42–45)
- Wrapped `handleFrameChange` in `useCallback` with empty dependencies.
- Added identity check `setActiveFrame(prev => (prev !== cur ? cur : prev))` to suppress re-renders when the frame counter has not changed:
  ```tsx
  const handleFrameChange = useCallback((cur: number) => {
    setActiveFrame(prev => (prev !== cur ? cur : prev));
  }, []);
  ```

### B. Telemetry Callback Ref Decoupling
**File:** `FrameSequencePlayer.tsx` (Lines 23–27 & Lines 87–88)
- Created an `onFrameChangeRef = useRef(onFrameChange)` and synced it inside a lightweight `useEffect`.
- Modified `drawFrame` to invoke `onFrameChangeRef.current?.(...)`.
- Removed `onFrameChange` from `drawFrame`'s dependency array. `drawFrame` now depends strictly on `[totalFrames]`, keeping its reference completely stable across parent re-renders.

### C. Guarding Frame 0 Overwrite
**File:** `FrameSequencePlayer.tsx` (Lines 163–172)
- Replaced the unconditional `drawFrame(0)` in `firstImg.onload` with a rendered-frame guard:
  ```tsx
  if (lastRenderedIndex.current === -1) {
    drawFrame(0);
  }
  ```
- If the user has scrolled to a non-zero frame before the first image loads, Frame 0 is never drawn.

### D. Eliminating Preload Invalidation Loop
**File:** `FrameSequencePlayer.tsx` (Lines 150–210)
- Changed the preloader `useEffect` dependency array from `[sequence, drawFrame, totalFrames]` to `[sequence.id, ...]`.
- `imageCache.current.clear()` now executes **only** when unmounting or switching to a different sequence ID. Normal scrolling and HUD counter state updates never flush the active frame cache.

### E. Managed Sliding-Window Priority Preloader with Concurrency Queue
**File:** `FrameSequencePlayer.tsx` (Lines 101–148)
- Replaced the unbounded `sequence.frames.forEach()` loop (which fired 208 simultaneous requests) with a priority-controlled queue:
  - **Concurrency limit:** `MAX_CONCURRENT_REQUESTS = 4` (well below Chrome's 6 connections per host).
  - **In-flight deduplication:** Managed via `inFlightRequests = useRef<Set<number>>(new Set())`.
  - **Priority Window:** Automatically prioritizes `targetIndex` first, then a lookahead of `±6` frames in the user's active scroll direction.
  - **Background Idle Preloading:** Remaining frames are preloaded during browser idle intervals via `requestIdleCallback` (with `setTimeout` fallback).
  - **Off-Thread Decoding:** Uses `img.decode()` before drawing where supported to avoid UI thread jank.

### F. Canvas Bitmap Preservation & DPR Handling
**File:** `FrameSequencePlayer.tsx` (Lines 44–60)
- Only assigns `canvas.width` and `canvas.height` when dimensions or DPR genuinely change.
- When an image is not ready, the canvas preserves the last successfully drawn frame rather than clearing to transparent black.

### G. Server-Side Static Asset Caching
**File:** `server.cjs` (Lines 55–62)
- Replaced global `no-store` with an asset-aware caching strategy:
  ```js
  if (['.webp', '.jpg', '.jpeg', '.png', '.svg', '.woff', '.woff2', '.ttf'].includes(ext)) {
    res.setHeader('Cache-Control', 'public, max-age=31536000, immutable');
  } else if (['.js', '.css'].includes(ext)) {
    res.setHeader('Cache-Control', 'public, max-age=86400');
  } else {
    res.setHeader('Cache-Control', 'no-cache, must-revalidate');
  }
  ```

---

## 4. BEFORE-AND-AFTER BROWSER MEASUREMENTS

Tests were conducted using real-time canvas instrumentation via Playwright on `http://localhost:7079/`.

| Performance Metric | Original Audit (Broken) | Repaired Application (Fixed) | Improvement |
| :--- | :---: | :---: | :---: |
| **Frame 1 Resets while Scrolled (`scrollY > 100`)** | **40,175** | **0** | **100% Elimination** |
| **Draws During 5s Stationary Scroll** | > 1,200 | **4** (settle only) | **99.7% Reduction** |
| **Continuous Draw Loop at Static Scroll** | Infinite (~60 FPS) | **0** (Stops when static) | **Complete Fix** |
| **Frame 1 / Target Frame Oscillations** | **40,248** | **0** | **100% Elimination** |
| **Monotonic Forward Scroll Reversals** | Constant Jitter | **0** (Monotonic forward) | **Smooth Film Playback** |
| **Monotonic Reverse Scroll Reversals** | Constant Jitter | **0** (Monotonic reverse) | **Smooth Reverse Scrub** |
| **Concurrent Initial Network Requests** | 208 simultaneous | **4 max concurrent** | **No Socket Thrashing** |
| **Image HTTP Cache-Control** | `no-cache, no-store` | `max-age=31536000, immutable` | **Full Browser Caching** |

---

## 5. REAL-BROWSER TEST SUITE VERIFICATION

### Test A — Stationary Scroll (5 Seconds at `scrollY = 850px`)
- **Action:** Scrolled to mid-page and held completely static for 5,000 ms.
- **Result:**
  - `totalDraws`: `4` (LERP spring settle to target frame 50)
  - `frame1ResetsWhileScrolled`: `0`
  - `oscillationsDuringStationary`: `0`
  - `lastDrawnFrame`: `frame_050.webp` (held perfectly stationary)
- **Status:** **PASS**

### Test B — Smooth Forward Scroll (`scrollY = 0` to `1000px`)
- **Action:** Stepped downward from 0 to 1000 px.
- **Trace Output:** `[frame_002, frame_003, frame_004, frame_005, frame_006, frame_008, ..., frame_057, frame_058, frame_059]`
- **Forward Reversals:** `0`
- **Status:** **PASS**

### Test C — Smooth Reverse Scroll (`scrollY = 1000` to `0px`)
- **Action:** Stepped upward from 1000 back to 0 px.
- **Trace Output:** `[frame_058, frame_057, frame_056, frame_055, ..., frame_005, frame_004, frame_003, frame_002, frame_001]`
- **Reverse Reversals:** `0`
- **Status:** **PASS**

### Test D — Rapid Scrolling & Section Jumps
- **Action:** Scrolled aggressively across the full page height (`maxScrollY = 10,405px`), reversing randomly between 20%, 50%, and 80%.
- **Result:**
  - All 4 chapter canvases remained valid (`allCanvasesValid: true`).
  - Zero blank-canvas flashes.
  - Zero dropped connections or `ERR_INSUFFICIENT_RESOURCES`.
- **Status:** **PASS**

### Test E — Scene Boundaries & Telemetry HUD
- **Action:** Verified sticky headers, HUD telemetry counters, and canvas dimensions across all 4 chapters.
- **Result:**
  - Chapter 1 (`seq-01`): `1158x566` — "BUILD TELEMETRY • Thames Riverside Site • London SE1 • FRAME 060 / 060"
  - Chapter 2 (`seq-02`): `683x517` — "Act II • Structural Groundworks"
  - Chapter 3 (`seq-03`): `1272x720` — "Act III • Signature Superstructure Timelapse"
  - Chapter 4 (`seq-04`): `1267x715` — "Act IV • Architectural Legacy & Handover"
- **Status:** **PASS**

---

## 6. SEQUENCE SCOPE NOTE

The codebase implements four complete cinematic sequences (`seq-01`, `seq-02`, `seq-03`, `seq-04`) representing the four acts of the construction film:
1. **Act I (Site Inception & Vision):** `seq-01` (60 WebP frames)
2. **Act II (Sub-structure Groundworks & Piling):** `seq-02` (60 WebP frames)
3. **Act III (Superstructure Timelapse):** `seq-03` (28 WebP frames)
4. **Act IV (Architectural Handover & Drone Panorama):** `seq-04` (60 WebP frames)

All 208 frames across all four sequences render with deterministic scroll scrubbing. There are no missing files or corrupted assets.

---

## 7. PRODUCTION BUILD & TYPE-CHECK RESULTS

Command: `npm run build` (`tsc && vite build`)
```
vite v6.4.5 building for production...
transforming...
✓ 2090 modules transformed.
rendering chunks...
computing gzip size...
dist/index.html                   1.35 kB │ gzip:  0.69 kB
dist/assets/index-BXwCNc2Y.css   29.54 kB │ gzip:  5.68 kB
dist/assets/index-ClITPff4.js   316.45 kB │ gzip: 81.19 kB
✓ built in 16.40s
Exit code: 0
```
- **TypeScript:** 0 type errors.
- **Vite:** Production bundle generated cleanly without warnings.
- **Production Server:** Running at `http://localhost:7079/`.

---

## 8. REMAINING LIMITATIONS

None. The original blinking, oscillation, and playback stalling issues have been completely resolved. Frame scrubbing now behaves identically to an Apple-style or high-end automotive interactive scrollytelling experience.
