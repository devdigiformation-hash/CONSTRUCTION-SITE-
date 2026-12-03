export interface SequenceResolution {
  width: number;
  height: number;
}

export type SequenceLayout = 'hero-morph' | 'split-right' | 'full-bleed' | 'expand-fullscreen';

export interface SequenceManifest {
  id: string;
  sequenceNumber: number;
  title: string;
  headline: string;
  subhead: string;
  sourceDir: string;
  videoSource: string;
  videoDuration: number;
  layout: SequenceLayout;
  routeStage: string;
  frameCount: number;
  originalResolution: SequenceResolution;
  optimizedResolution: SequenceResolution;
  mobileResolution?: SequenceResolution;
  fps: number;
  durationSeconds: number;
  poster: string;
  mobilePoster?: string;
  videoDesktop?: string;
  videoMobile?: string;
  frames: string[];
  mobileFrames?: string[];
  originalFrameTemplate: string;
}
