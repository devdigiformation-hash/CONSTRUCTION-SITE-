import { CinematicSceneConfig } from '../types/sequence';

export const SCENE_CONFIGS: Record<string, CinematicSceneConfig> = {
  'seq-01': {
    id: 'seq-01',
    name: 'Site Vision and Project Introduction',
    frameCount: 60,
    sourceDurationSeconds: 9.963,
    extractionFPS: 6.02,
    scrollDistanceVh: 'h-[340vh]',
    scrubEndRatio: 0.88,
  },
  'seq-02': {
    id: 'seq-02',
    name: 'Foundation and Groundwork',
    frameCount: 60,
    sourceDurationSeconds: 9.963,
    extractionFPS: 6.02,
    scrollDistanceVh: 'h-[340vh]',
    scrubEndRatio: 0.88,
  },
  'seq-03': {
    id: 'seq-03',
    name: 'Structural Construction and Building Assembly',
    frameCount: 28,
    sourceDurationSeconds: 4.529,
    extractionFPS: 6.18,
    scrollDistanceVh: 'h-[280vh]',
    scrubEndRatio: 0.88,
  },
  'seq-04': {
    id: 'seq-04',
    name: 'Completed Building & Final Drone Reveal',
    frameCount: 60,
    sourceDurationSeconds: 9.963,
    extractionFPS: 6.02,
    scrollDistanceVh: 'h-[360vh]',
    scrubEndRatio: 0.88,
  },
};
