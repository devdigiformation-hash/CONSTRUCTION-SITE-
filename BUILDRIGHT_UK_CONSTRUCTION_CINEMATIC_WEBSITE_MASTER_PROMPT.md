# BUILDRIGHT — UK CONSTRUCTION CINEMATIC WEBSITE
## A-to-Z AntiGravity / Coding Agent Master Implementation Prompt

**Role:** Act as a senior creative director, award-winning web designer, motion engineer, frontend architect, performance specialist, and QA lead. Deliver a fully functional, visually exceptional UK construction-company website—not a mockup or landing-page-only prototype.

**Execution mandate:** READ → INVENTORY → AUDIT → PLAN → IMPLEMENT → TEST → FIX → VALIDATE → REPORT. Inspect all supplied assets before writing the experience. Do not claim to have inspected assets that are missing.

---

## 0. Input package and source-of-truth hierarchy

The user will supply some or all of the following:
- Original approved **BuildRight** logo (possibly transparent PNG/SVG). Use it unchanged. Do not invent or redraw a logo if supplied.
- Approved final architectural tower image: tall, slender, curved blue-grey glass tower, rounded flowing floor plates, bronze/champagne-gold fins and accents, distinctive sculptural open crown, landscaped multi-level podium, London riverside setting.
- Up to **six ordered ZIP archives** of frame images, corresponding to the cinematic scenes listed below. Some scenes may be missing or shortened by editing. Their actual frame counts, filenames, and durations must be discovered, not assumed.
- Any original video files, metadata, brand copy, contact details, company registration details, service descriptions, and existing website source files.

**Source precedence:** (1) actual supplied logo and brand assets; (2) approved final building reference; (3) actual frame ZIPs in verified order; (4) verified client business information; (5) this prompt's creative guidance. Never make up business contact details, certifications, completed projects, testimonials, or project performance metrics. Clearly label demo content where real details have not been supplied.

If the archive contains inconsistent architecture, branding, geography, or camera angles, flag the discrepancy in an asset report and design transitions that minimize it. Do not pretend to fix fundamentally inconsistent frames through CSS. Request corrected footage if necessary.

## 1. Core vision

Build a premium, cinematic, visually distinctive British construction-company website. The central narrative is **one iconic building from vacant development site to finished landmark**. Scrolling should feel like directing a high-end architectural film. It is a construction services website, not a generic property listing, a cartoon 3D simulation, or a conventional template.

The site should combine:
1. Frame-sequence storytelling from the supplied footage ZIPs.
2. Refined, tactile UI with restrained **morphing glass, glass cards, animated glass highlights, magnetic-feel buttons, editorial typography, subtle depth and premium motion**.
3. Actual construction-company credibility: clear service details, process, capabilities, project inquiry, and functional navigation.
4. Smooth transitions between full-bleed footage, split editorial sections, and project detail sections. **Do not force every section into zigzag**; composition must suit the footage.
5. Strict visual continuity for the same BuildRight tower, site, worker uniforms, brand identity, and London/UK context.

**Non-negotiable content rule:** Do not use images or video featuring women anywhere on this website, including stock media, background people, icons depicting people, testimonial portraits, and generated visuals. Use male workers only where people are needed; abstract icons or people-free architectural visuals are preferred elsewhere.

## 2. Brand identity and design system

**Brand:** BuildRight (use the exact spelling and supplied logo).
**Positioning:** Premium UK construction, commercial developments, structural engineering coordination, precision craftsmanship, end-to-end project delivery.
**Suggested visual palette:** deep architectural midnight navy (#081A2C), slate blue (#18324A), warm architectural bronze (#B68C56), muted champagne (#D7BC92), clean ivory (#F4F3EF), cool mist (#E6EDF2). Adjust to match the actual logo; maintain contrast and visual discipline.
**Typography:** Pair a confident modern display sans with a legible body sans; self-host only properly licensed fonts, provide robust fallbacks. Bold, premium headlines rather than tiny subtitle-like hero typography.
**Visual style:** cinematic dark-on-light contrast, clean editorial grids, large architectural imagery, precise spacing, generous whitespace, restrained warm metallic accents. Glass surfaces should be selectively applied, not layered over every element.

Build reusable design tokens for colors, type scale, spacing, radii, glass opacity, blur, borders, shadow, motion timing, focus styles, and responsive breakpoints. Do not bake text or buttons into footage. All interactive UI must be real HTML and accessible.

### Premium components
- Transparent-to-solid sticky navbar with approved logo, desktop mega-menu or clean services dropdown, mobile menu, active-page state.
- Hero film canvas with elegant headline, concise supporting copy, two working CTAs, scroll indicator and unobtrusive progress treatment.
- Animated glass service cards with real hover/focus/touch states.
- Curated morphing glass transitions: shape/opacity/blur changes triggered by scroll, with restrained motion and accessible fallback.
- Premium magnetic-feel CTA buttons with actual click behavior and keyboard equivalents.
- Responsive editorial split-layout blocks, full-bleed sequences, architectural specification callouts, capability grid, project timeline, FAQs, and inquiry form.
- Subtle image reveal masks, parallax where safe, directional motion, scroll progress rail, and polished footer.
- No generic neon gradients, gimmicky spinning 3D objects, excessive blur, unreadable transparent panels, or nonfunctional decorative controls.

## 3. Architecture and routes — build a full website

Use **Next.js (current stable App Router) + React + TypeScript + Tailwind CSS** unless an existing project has a different established stack; preserve compatible existing infrastructure. GSAP ScrollTrigger and Lenis may be used if genuinely needed; coordinate scroll controllers and avoid competing scroll systems. Use accessible semantic HTML, metadata, sitemap and structured data only where accurate.

Required routes:
- `/` — immersive cinematic homepage.
- `/services` — all service overview.
- `/services/commercial-construction` — **full service detail page #1**.
- `/services/design-and-build` — **full service detail page #2**.
- `/services/refurbishment-and-fit-out` — **full service detail page #3**.
- `/projects` — project portfolio with honest placeholders if real projects unavailable.
- `/about` — company approach, values, process, people-free or male-only visual assets.
- `/contact` — working, validated inquiry form and clearly marked verified contact details.

Optional routes only if supported by verified business info: `/services/civil-and-structural-works`, `/projects/[slug]`, `/insights`, `/careers`.

**Each of the three mandatory service-detail pages** must be substantive and unique, not a duplicate heading with different images. Include distinct hero, service scope, process, benefits, typical deliverables, safety/quality approach without unsupported claims, relevant FAQ, contextual cinematic/architectural visual, and a functioning consultation CTA. Use factual language and do not invent qualifications or guarantees.

## 4. Asset discovery and frame-sequence ingestion — critical

The user may supply ZIPs extracted from Google Flow/Veo video clips (video-to-JPG/PNG/WebP frames). **Do not attempt to play a giant 4K MP4 as the main scroll experience.** Build an optimized ordered image-sequence engine.

Before implementation:
1. Locate all ZIP archives, unpack safely, reject path traversal and suspicious entries, inspect dimensions, file formats, alpha, naming patterns, frame counts, and sizes.
2. Inspect representative frames from beginning, quarter points, midpoint, and end of each sequence; verify actual visual contents. Produce an asset manifest and note continuity issues.
3. Determine frame order from numeric indices or reliable metadata, not arbitrary lexicographic order (`frame_10` must not precede `frame_2`). Detect gaps, duplicates, corrupted images, and mixed dimensions.
4. Identify scene mapping from content. Default mapping is Scenes 01–06 below, but **do not trust ZIP numbering blindly**.
5. Record original frame count and source duration if available. Do not assume all clips are ten seconds: user may have trimmed them to five, six, eight, or other durations. If source FPS/duration is unknown, preserve frame order and set a clearly documented scroll timeline rather than inventing an exact playback duration.
6. Build source-preserving master assets plus optimized derivatives; retain originals outside the browser payload. For photographic sequences, evaluate high-quality AVIF/WebP derivatives with careful visual QA. Do not mislabel upscaled or compressed derivatives as original native 4K.
7. Keep sharpness, edge fidelity, bronze/glass textures, and brand signage. Avoid visible banding, pixelation, oversharpening and muddy low-bitrate imagery.
8. Generate responsive resolutions for mobile/tablet/desktop as appropriate; never transfer hundreds of full-resolution 4K images at initial page load.
9. Produce a machine-readable scene manifest (ordered paths, width, height, frame count, intended scroll segment, fallback poster, quality variants).
10. Include a reproducible asset processing script and documented commands, with safe error handling and useful logs.

**Performance strategy:** Load the current scene's first frame/poster first; preload a small window ahead/behind the scroll position, use an LRU or bounded cache, cancel obsolete requests, decode off main thread where practical, limit concurrent fetches, avoid flashing during fast reverse scroll, and keep adjacent scene transitions seamless. Use canvas where it materially improves frame sequencing; handle device-pixel-ratio scaling, resize, `object-fit: cover/contain` framing, and context loss. If canvas is unsuitable for a page, use a tested image-layer strategy. Ensure scroll direction reverses frame order naturally. Implement reduced-motion static poster and optional simple progression fallback. Never make an unverified promise of pixel-perfect 4K on every device; preserve source quality and test actual rendering.

## 5. Cinematic narrative — actual scenes and visual behavior

The approved six-scene plan is below, but if the user provides fewer ZIPs, trimmed sequences, or consolidates scenes, **adapt the implementation to the actual delivered assets**. Do not fabricate missing footage.

### Scene 01 — THE VISION BEGINS
**Content:** Aerial London riverside development plot, BuildRight navy hoardings, excavation equipment, yellow cranes, prepared site.
**Homepage placement:** Full-viewport hero. Large premium headline, two CTAs (`Explore Our Expertise`, `Discuss Your Project`). The drone sequence is the visual hero; scroll reveals site details.
**Headline:** `Every Landmark Begins With a Vision.`
**Behavior:** Strong first frame, intentional scroll-cue, gentle overlay for legibility, then cinematic handoff into the foundation chapter.

### Scene 02 — ENGINEERING THE FOUNDATION
**Content:** Same site, foundation excavation, reinforcing steel, concrete pump, workers wearing white helmets and lime-yellow BuildRight high-vis over navy workwear.
**Placement:** Split section; video right / editorial copy left on desktop, sensible stacked composition on mobile.
**Headline:** `Strength Starts Beneath the Surface.`
**Supporting copy:** Groundwork, precision, planning and structural coordination. Do not claim specific engineering credentials without evidence.

### Scene 03 — THE BUILDING ASSEMBLES — SIGNATURE SEQUENCE
**Content:** Same site transforms from zero above-ground building to the **exact approved finished tower** in a fast time-lapse: foundation → structural columns/floors → rounded slabs → full height → curved glass/bronze facade → sculptural crown → landscaped podium.
**Placement:** Immersive full-width/full-height sticky sequence. This is the signature moment; give it generous scroll distance but respect the actual delivered frame count.
**Headline:** `From Blueprint to Skyline.`
**Architecture lock:** tall slender tower; softly tapering upper silhouette; flowing rounded horizontal floors/balconies; blue-grey curved glass; warm bronze/champagne-gold vertical accents; distinctive open sculptural crown; multi-level landscaped podium. **The completed tower image is an END-STATE reference, never the first frame of construction.** If the supplied frames start with a completed tower rather than an empty site, flag that discrepancy; do not simulate a correct build by reverse-playing unsuitable footage without approval.

### Scene 04 — PRECISION IN EVERY DETAIL
**Content:** Male BuildRight workers in proper fall protection install a curved glass facade panel with suction tools; the panel is aligned, secured and released.
**Placement:** Editorial split section with video left / copy right; optional close-up detail captions.
**Headline:** `Precision in Every Detail.`
**Behavior:** Smooth reveal and subtle glass-inspired visual motifs without interfering with the actual panel action.

### Scene 05 — THE FINAL TRANSFORMATION
**Content:** Same tower fully finished, refined bronze and glass facade, premium entrance, landscaping, illuminated podium, exterior completion.
**Placement:** Wide reveal or cinematic image-sequence chapter with small project specification-style highlights.
**Headline:** `Built for Generations.`
**Important:** If this chapter is redundant with the completed state of Scene 03 or is not supplied, combine its story function with the finale. Do not add artificial repetition merely to meet a scene count.

### Scene 06 — 360° DRONE REVEAL
**Content:** Fully finished approved BuildRight tower in London; ascending drone orbit / sweeping side elevation / crown and river reveal / wide final shot.
**Placement:** Final immersive cinematic sequence, followed by strong contact CTA and footer.
**Headline:** `We Don't Just Build. We Shape Tomorrow.`
**Behavior:** Scroll scrubs the actual delivered camera frames. Do not programmatically fake a full 360° rotation of a flat still; if the footage is a partial orbit, represent it faithfully.

**Story sequencing note:** The courier project's zigzag layout is an inspiration, not a rigid template. BuildRight should use alternating left/right splits for process chapters, a full-screen building-assembly signature, a generous finishing reveal, and a final drone panorama. Motion must be continuous and elegant rather than mechanically repeating the same animation.

## 6. Page-level design and content specifications

### Homepage sections (recommended order)
1. Film hero / vision / primary CTA.
2. Short credibility statement with verified or neutral copy; no invented numbers.
3. Foundation engineering split film chapter.
4. Signature building assembly full-screen sequence.
5. Three premium glass service cards linking to the three real service-detail pages.
6. Precision facade installation split film chapter.
7. Company process / delivery stages in a visually elegant timeline.
8. Final transformation / completed architecture.
9. Project showcase with honest demo labeling when applicable.
10. Final drone reveal.
11. Contact CTA, form preview and full footer.

### Service detail #1 — Commercial Construction
Explain concept-to-completion coordination, site preparation, structural delivery, envelope, finishing, handover. Include relevant project phases, deliverables, FAQs, project consultation CTA, and appropriate construction visual.

### Service detail #2 — Design & Build
Explain integrated planning and delivery, early design coordination, budgeting and programme discussion (without invented guarantees), technical development, construction and handover. Use a distinctive editorial layout and an appropriate design-to-site visual.

### Service detail #3 — Refurbishment & Fit-Out
Explain commercial upgrades, interiors, facade/space improvements, phased works, finishes and handover. Use a different visual rhythm and relevant detail imagery. Do not claim experience in regulated specialties without evidence.

### Other pages
- **Projects:** filters and cards, project-detail readiness; never present the conceptual BuildRight tower as a real completed client commission unless user confirms. Label it `Concept Showcase` or equivalent.
- **About:** clear mission, approach, quality philosophy, male-only team imagery if needed; no fictional leadership bios.
- **Contact:** client-side and server-side validation, accessible errors, consent text as appropriate, spam protection, configured delivery destination; if no backend credentials supplied, provide a working local/demo submission state clearly marked and document setup steps rather than falsely claiming emails are sent.

## 7. UI motion, glass, interaction and responsiveness

- High-end sticky header; nav transitions from transparent over film to legible dark/navy glass on scroll.
- Scroll-triggered text reveals that are subtle, readable and reversible.
- Glass cards with layered translucent surfaces, restrained backdrop blur, fine metallic border and hover sheen.
- Premium buttons with physical-feeling hover/focus, not distracting spring bounces.
- Visual continuity between frame-sequence canvases and static cards; avoid white flashes.
- Responsive grid: cinematic desktop, refined tablet, mobile-first performance. On narrow screens, stack splits and crop imagery intentionally so the building and workers remain visible.
- No hover-only interactions; touch alternatives and keyboard focus states required.
- Respect `prefers-reduced-motion`; provide accessible controls for motion-heavy sections when appropriate.
- Maintain WCAG-conscious contrast; glass transparency must not reduce readability.
- No horizontal overflow, trapped scroll, content jump or unresponsive controls.

## 8. Engineering and performance requirements

- Strong TypeScript types, maintainable component boundaries, reusable scene manifest and clear asset pipeline.
- SSR/SSG for crawlable text content where appropriate; keep cinematic engine client-only if necessary.
- Progressive enhancement: core content and navigation must remain usable if motion engine fails.
- Lazy-load below-the-fold sequences; prefetch only near-term frames.
- Manage request queues, cache memory, decoded image lifetimes, frame interpolation policy, resize, mobile DPR and visibility changes.
- Use `requestAnimationFrame` scheduling and passive scroll integrations where appropriate; avoid updating React state for every raw scroll event.
- Prevent layout shifts using known aspect ratios, fixed media containers and poster frames.
- Aim for excellent Core Web Vitals under realistic device/network testing, but do not promise 100/100 Lighthouse scores without measuring.
- Correct page titles, descriptions, Open Graph, sitemap, robots, canonical URLs, breadcrumb schema and organization/service schema only when facts are verified.
- Secure form submission, input sanitization, rate limiting and environment-variable handling where applicable.
- Do not include autoplay audio; any audio UI must be explicitly opt-in. The supplied film production direction is **no background music**.

## 9. Content integrity and geographic constraints

- UK identity throughout; London riverside site is a **conceptual visual setting** unless project authenticity is established.
- No Pakistani addresses, tracking references, or unrelated brand signage.
- No women in any images, video frames, generated art, thumbnails, testimonials or background scenes.
- Use the original BuildRight logo and preserve its aspect ratio, clear space and colors.
- Never claim UK regulatory approval, insurance, awards, accreditations, years of trading, client roster, delivery volumes or safety record without supplied evidence.
- Never invent address, email, phone, company number, or social handles. Ask for missing operational data or use clearly identified placeholders that cannot be mistaken for live contact information.

## 10. Required execution workflow

### Phase A — Inspect
Inventory repository and all provided ZIPs/logo/images. Identify stack, dependencies, media dimensions, frame order, gaps, continuity mismatches, and missing business facts. Produce a short inspection report before major implementation.

### Phase B — Design
Create a coherent sitemap, design token system, cinematic scene map, scroll choreography, desktop/tablet/mobile wireframes, and asset optimization plan. Prioritize the actual user-supplied visuals over generic stock photography.

### Phase C — Implement
Build all required routes, reusable UI components, sequence engine, scene transitions, service pages, projects, about, contact, metadata and responsive navigation. All CTAs must link or work; no dead buttons.

### Phase D — Test and fix
Run dependency installation, lint, TypeScript checking, production build, route checks, responsive visual inspection, keyboard navigation, reduced-motion testing, scroll forward/backward testing, slow-network testing, and memory/performance profiling. Inspect frame clarity at common desktop and mobile sizes. Fix issues and rerun tests.

### Phase E — Validate and hand over
Provide: file tree of key changes, implemented routes, frame ZIP mapping, source-versus-optimized asset strategy, actual verified build/test results, missing business inputs, known limitations, and clear local/deployment instructions. Distinguish completed tasks from recommendations.

## 11. Acceptance criteria — do not finish early

- [ ] Approved BuildRight logo used unchanged throughout.
- [ ] Six scene slots or intelligently consolidated real supplied sequences, with no fabricated missing footage.
- [ ] Actual ZIP frame counts, order, quality, and duration reviewed; shortened sequences respected.
- [ ] Signature sequence faithfully depicts the approved building architecture and end-state reference.
- [ ] Premium editorial homepage with cinematic scrolling, alternating splits, full-bleed chapters and final drone reveal.
- [ ] At least THREE unique, fully implemented service-detail pages.
- [ ] Services, Projects, About, Contact and homepage routes function.
- [ ] Premium glassmorphism, glass cards, motion, buttons and responsive polish implemented with restraint.
- [ ] All links, menus, buttons, form interactions and CTAs functional.
- [ ] No images/videos featuring women anywhere.
- [ ] No invented business facts or false project claims.
- [ ] Frames preserve visual fidelity while using efficient loading/caching.
- [ ] Forward and reverse scroll feel smooth; no flicker, image gaps, or blank canvases.
- [ ] Mobile, tablet, desktop, reduced-motion and keyboard experiences verified.
- [ ] Production build and available tests executed, with truthful report of results.

## 12. Final instruction to the coding agent

**Do not deliver a generic construction template. Do not stop at a hero. Do not replace the supplied footage with stock clips. Do not treat the ZIPs as five or six giant autoplay videos.** This must be a polished, premium, full-service BuildRight UK website where the approved architectural landmark is the continuous visual protagonist and the supplied frame sequences drive an unforgettable scroll-based story. Audit first, then implement completely, test rigorously, and report exactly what was built and what remains dependent on user-supplied data.
