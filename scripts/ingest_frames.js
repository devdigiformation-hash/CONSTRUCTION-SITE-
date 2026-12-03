import fs from 'fs';
import path from 'path';
import { execFile } from 'child_process';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const ASSET_VERSION = 'br2';

const SEQUENCE_CONFIG = [
  {
    id: 'seq-01',
    sequenceNumber: 1,
    title: 'The Vision Begins',
    headline: 'Every Landmark Begins With a Vision.',
    subhead: 'Prime London riverside development plot transformed from vacant urban ground into a generational architectural masterpiece.',
    sourceDir: '1',
    videoSource: '1.mp4',
    videoDuration: 9.963,
    layout: 'hero-morph',
    routeStage: 'Thames Riverside Site • London SE1'
  },
  {
    id: 'seq-02',
    sequenceNumber: 2,
    title: 'Engineering The Foundation',
    headline: 'Strength Starts Beneath the Surface.',
    subhead: 'Deep pile boring, steel reinforcement cages, high-specification concrete pumping, and millimeter-level laser surveying.',
    sourceDir: '2',
    videoSource: '2.mp4',
    videoDuration: 9.963,
    layout: 'split-right',
    routeStage: 'Sub-structure Groundworks • Foundation Engineering'
  },
  {
    id: 'seq-03',
    sequenceNumber: 3,
    title: 'From Blueprint to Skyline',
    headline: 'From Blueprint to Skyline.',
    subhead: 'The signature 42-storey mixed-use tower rises through synchronized crane operations, curved post-tensioned slabs, and bronze facade installation.',
    sourceDir: '3',
    videoSource: '3.mp4',
    videoDuration: 4.529,
    layout: 'full-bleed',
    routeStage: 'Superstructure Timelapse • Floor 01 to Crown'
  },
  {
    id: 'seq-04',
    sequenceNumber: 4,
    title: 'We Shape Tomorrow',
    headline: 'We Don’t Just Build. We Shape Tomorrow.',
    subhead: 'Ascending 360° drone panorama revealing the finished curved glass & champagne bronze tower, illuminated landscaped podium, and Thames riverfront.',
    sourceDir: '4',
    videoSource: '4.mp4',
    videoDuration: 9.963,
    layout: 'expand-fullscreen',
    routeStage: 'Architectural Handover • London Landmark'
  }
];

function naturalSort(a, b) {
  return a.localeCompare(b, undefined, { numeric: true, sensitivity: 'base' });
}

function runFfmpeg(args) {
  return new Promise((resolve, reject) => {
    execFile('ffmpeg', args, { maxBuffer: 10 * 1024 * 1024 }, (err, stdout) => {
      if (err) reject(err);
      else resolve(stdout);
    });
  });
}

async function processInParallel(items, concurrency, fn) {
  const results = [];
  let index = 0;

  async function worker() {
    while (index < items.length) {
      const i = index++;
      results[i] = await fn(items[i], i);
    }
  }

  const workers = Array.from({ length: Math.min(concurrency, items.length) }, () => worker());
  await Promise.all(workers);
  return results;
}

async function main() {
  const force = process.argv.includes('--force');
  console.log(`=== BUILDRIGHT MULTI-TIER FRAME INGESTION PIPELINE (force=${force}) ===`);

  const baseDir = path.resolve(__dirname, '..');
  const publicDir = path.join(baseDir, 'public');
  const sequencesDir = path.join(publicDir, 'sequences');
  const srcDataDir = path.join(baseDir, 'src', 'data');

  fs.mkdirSync(sequencesDir, { recursive: true });
  fs.mkdirSync(srcDataDir, { recursive: true });

  const logoSrc = path.join(baseDir, 'WhatsApp Image 2026-11-04 at 11.36.00 AM (1).jpeg');
  if (fs.existsSync(logoSrc)) {
    fs.copyFileSync(logoSrc, path.join(publicDir, 'logo.jpg'));
    console.log('✓ BuildRight official logo copied to public/logo.jpg');
  }

  const manifest = [];
  const concurrency = 8;

  for (const seq of SEQUENCE_CONFIG) {
    console.log(`\nProcessing Sequence [${seq.id}] - ${seq.title}...`);
    const seqFolder = path.join(sequencesDir, seq.id);
    const optFolder = path.join(seqFolder, 'optimized');
    const mobFolder = path.join(seqFolder, 'mobile');
    fs.mkdirSync(optFolder, { recursive: true });
    fs.mkdirSync(mobFolder, { recursive: true });

    const rawDir = path.join(baseDir, seq.sourceDir);
    const files = fs
      .readdirSync(rawDir)
      .filter((f) => f.toLowerCase().endsWith('.jpg') || f.toLowerCase().endsWith('.jpeg'))
      .sort(naturalSort);

    console.log(`Found ${files.length} source frames in ${seq.sourceDir}/. Encoding desktop (1440w) + mobile (960w) WebP...`);

    const frameResults = await processInParallel(files, concurrency, async (file, idx) => {
      const srcFile = path.join(rawDir, file);
      const outName = `frame_${String(idx + 1).padStart(3, '0')}.webp`;
      const destDesktop = path.join(optFolder, outName);
      const destMobile = path.join(mobFolder, outName);

      if (force || !fs.existsSync(destDesktop)) {
        await runFfmpeg([
          '-y', '-loglevel', 'error', '-i', srcFile,
          '-vf', 'scale=1440:-2:flags=lanczos',
          '-c:v', 'libwebp', '-quality', '75', '-compression_level', '6',
          destDesktop
        ]);
      }

      if (force || !fs.existsSync(destMobile)) {
        await runFfmpeg([
          '-y', '-loglevel', 'error', '-i', srcFile,
          '-vf', 'scale=960:-2:flags=lanczos',
          '-c:v', 'libwebp', '-quality', '72', '-compression_level', '6',
          destMobile
        ]);
      }

      return {
        desktop: `/sequences/${seq.id}/optimized/${outName}?v=${ASSET_VERSION}`,
        mobile: `/sequences/${seq.id}/mobile/${outName}?v=${ASSET_VERSION}`
      };
    });

    // Keep poster.webp synchronized with frame_001, while manifest points poster directly to frame_001 to avoid duplicate HTTP requests
    const posterDest = path.join(seqFolder, 'poster.webp');
    fs.copyFileSync(path.join(optFolder, 'frame_001.webp'), posterDest);

    const calculatedFps = files.length / seq.videoDuration;

    manifest.push({
      id: seq.id,
      sequenceNumber: seq.sequenceNumber,
      title: seq.title,
      headline: seq.headline,
      subhead: seq.subhead,
      sourceDir: seq.sourceDir,
      videoSource: seq.videoSource,
      videoDuration: seq.videoDuration,
      layout: seq.layout,
      routeStage: seq.routeStage,
      frameCount: files.length,
      originalResolution: { width: 3840, height: 2160 },
      optimizedResolution: { width: 1440, height: 810 },
      mobileResolution: { width: 960, height: 540 },
      fps: Number(calculatedFps.toFixed(2)),
      durationSeconds: seq.videoDuration,
      poster: frameResults[0].desktop,
      mobilePoster: frameResults[0].mobile,
      frames: frameResults.map((r) => r.desktop),
      mobileFrames: frameResults.map((r) => r.mobile),
      originalFrameTemplate: `/${seq.sourceDir}/${seq.sourceDir}_{index}.jpg`
    });

    console.log(`✓ [${seq.id}] complete: ${files.length} desktop + ${files.length} mobile WebP frames.`);
  }

  const manifestPath = path.join(publicDir, 'sequences-manifest.json');
  fs.writeFileSync(manifestPath, JSON.stringify(manifest, null, 2));
  console.log(`\n✓ Manifest written to ${manifestPath}`);

  const srcManifestPath = path.join(srcDataDir, 'sequences.json');
  fs.writeFileSync(srcManifestPath, JSON.stringify(manifest, null, 2));
  console.log(`✓ Manifest copied to ${srcManifestPath}`);

  const tsContent = `import { SequenceManifest } from '../types/sequence';\nimport sequenceData from './sequences.json';\n\nexport const sequences: SequenceManifest[] = sequenceData as SequenceManifest[];\n`;
  fs.writeFileSync(path.join(srcDataDir, 'sequences.ts'), tsContent);
  console.log('✓ Type export written to src/data/sequences.ts');
  console.log('\n=== ALL SEQUENCES SUCCESSFULLY INGESTED & OPTIMIZED! ===\n');
}

main().catch((err) => {
  console.error('Pipeline error:', err);
  process.exit(1);
});
