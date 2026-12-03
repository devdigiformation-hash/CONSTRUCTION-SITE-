import argparse
import os
import sys
import time
from playwright.sync_api import sync_playwright

VIEWPORTS = [
    ("desktop_1440x900", 1440, 900, False),
    ("desktop_1920x1080", 1920, 1080, False),
    ("laptop_1366x768", 1366, 768, False),
    ("tablet_768x1024", 768, 1024, True),
    ("mobile_390x844", 390, 844, True),
    ("mobile_360x800", 360, 800, True),
    ("landscape_844x390", 844, 390, True),
]

ROUTES = [
    "/",
    "/services",
    "/services/commercial-construction",
    "/services/design-and-build",
    "/services/refurbishment-and-fit-out",
    "/projects",
    "/about",
    "/contact",
]


def get_video_state(page, seq_id: str):
    return page.evaluate(f"""() => {{
        const wrap = document.querySelector("[data-video-chapter='{seq_id}']");
        if (!wrap) return null;
        const v = wrap.querySelector("video");
        if (!v) return {{ missing: true }};
        const r = wrap.getBoundingClientRect();
        return {{
            src: v.getAttribute("src"),
            paused: v.paused,
            ended: v.ended,
            muted: v.muted,
            loop: v.loop,
            playsInline: v.playsInline,
            playbackRate: v.playbackRate,
            currentTime: Number(v.currentTime.toFixed(3)),
            duration: Number((v.duration || 0).toFixed(3)),
            readyState: v.readyState,
            videoW: v.videoWidth,
            videoH: v.videoHeight,
            rectTop: Math.round(r.top),
            rectBottom: Math.round(r.bottom),
            cssW: Math.round(r.width),
            cssH: Math.round(r.height),
        }};
    }}""")


def run_suite(base_url: str, screenshot_dir: str | None):
    failures = []
    with sync_playwright() as p:
        browser = p.chromium.launch(headless=True)

        # 1. Deep Playback Lifecycle & Scroll-Independence Audit (Desktop 1440x900)
        print("=== DEEP AUTOPLAY LIFECYCLE AUDIT (1440x900) ===", flush=True)
        ctx = browser.new_context(viewport={"width": 1440, "height": 900})
        page = ctx.new_page()
        con_errs, page_errs, bad_reqs = [], [], []
        seq_reqs = []
        page.on("console", lambda m: con_errs.append(m.text) if m.type == "error" else None)
        page.on("pageerror", lambda e: page_errs.append(str(e)))
        page.on("response", lambda r: (
            bad_reqs.append(f"{r.status} {r.url}") if r.status >= 400 else None,
            seq_reqs.append((r.status, r.url.split("/")[-1])) if "/videos/" in r.url else None,
        ))
        page.on("requestfailed", lambda r: bad_reqs.append(f"FAIL {r.url}: {r.failure}") if "ERR_ABORTED" not in str(r.failure) else None)

        page.goto(base_url, wait_until="domcontentloaded", timeout=45000)
        page.wait_for_selector("video", timeout=20000)
        page.wait_for_timeout(1400)

        canvas_count = page.locator("canvas").count()
        sticky_count = page.locator("main .sticky").count()
        scroll_h = page.evaluate("() => document.documentElement.scrollHeight")
        scrub_badges = page.evaluate("""() => {
            const text = document.body.innerText;
            return ['SCROLL TO ADVANCE', 'FRAME 001', 'FRAME 028', 'FRAME 060'].filter(t => text.includes(t));
        }""")
        print(f"Canvas count={canvas_count}, stickyCount={sticky_count}, totalScrollHeight={scroll_h}px, scrubTextFound={scrub_badges}", flush=True)
        if canvas_count != 0:
            failures.append(f"Expected 0 scrub canvases, found {canvas_count}")
        if sticky_count != 0:
            failures.append(f"Expected 0 pinned sticky sections in main, found {sticky_count}")
        if scroll_h > 8500:
            failures.append(f"Page height too tall ({scroll_h}px), possible sticky scroll trap")
        if scrub_badges:
            failures.append(f"Stale scroll-scrubbing copy still present: {scrub_badges}")

        # Verify initial hero plays automatically while off-screen acts stay paused at 0
        s1_t0 = get_video_state(page, "seq-01")
        page.wait_for_timeout(900)
        s1_t1 = get_video_state(page, "seq-01")
        s2_init = get_video_state(page, "seq-02")
        s3_init = get_video_state(page, "seq-03")
        s4_init = get_video_state(page, "seq-04")
        print(f"Hero initial t0={s1_t0['currentTime']}s -> t1={s1_t1['currentTime']}s paused={s1_t1['paused']} rate={s1_t1['playbackRate']} res={s1_t1['videoW']}x{s1_t1['videoH']}", flush=True)
        print(f"Offscreen initial paused: s2={s2_init['paused']} s3={s3_init['paused']} s4={s4_init['paused']}", flush=True)

        if s1_t1["paused"] or s1_t1["currentTime"] <= s1_t0["currentTime"]:
            failures.append(f"Hero seq-01 did not auto-play smoothly on load: {s1_t0} -> {s1_t1}")
        if s1_t1["playbackRate"] != 1.0:
            failures.append(f"Hero playbackRate != 1.0: {s1_t1['playbackRate']}")
        if not (s2_init["paused"] and s3_init["paused"] and s4_init["paused"]):
            failures.append("Offscreen videos should remain paused on initial hero view")

        # Minor scroll down/up inside Hero must NOT freeze, accelerate, reverse, or restart playback
        page.evaluate("window.scrollTo({top: 120, behavior: 'instant'})")
        page.wait_for_timeout(450)
        s1_minor_down = get_video_state(page, "seq-01")
        page.evaluate("window.scrollTo({top: 10, behavior: 'instant'})")
        page.wait_for_timeout(450)
        s1_minor_up = get_video_state(page, "seq-01")
        print(f"Hero during minor scroll down/up: {s1_t1['currentTime']} -> {s1_minor_down['currentTime']} -> {s1_minor_up['currentTime']}", flush=True)
        if not (s1_t1["currentTime"] < s1_minor_down["currentTime"] < s1_minor_up["currentTime"]):
            failures.append(f"Hero playback disrupted by minor scroll: {s1_t1['currentTime']} -> {s1_minor_down['currentTime']} -> {s1_minor_up['currentTime']}")

        if screenshot_dir:
            os.makedirs(screenshot_dir, exist_ok=True)
            page.screenshot(path=os.path.join(screenshot_dir, "desktop_1440x900_hero.png"))

        # Test entry, pause-free idle playback, exit reset, and re-entry restart for seq-02, seq-03, seq-04
        for seq_id in ["seq-02", "seq-03", "seq-04"]:
            page.evaluate(f"document.querySelector(\"[data-video-chapter='{seq_id}']\").scrollIntoView({{block: 'center', behavior: 'instant'}})")
            page.wait_for_timeout(600)
            st_a = get_video_state(page, seq_id)
            page.wait_for_timeout(1200)
            st_b = get_video_state(page, seq_id)
            print(f"{seq_id} entry advance without scrolling: {st_a['currentTime']}s -> {st_b['currentTime']}s (paused={st_b['paused']}, res={st_b['videoW']}x{st_b['videoH']})", flush=True)
            if st_b["paused"] or st_b["currentTime"] <= st_a["currentTime"]:
                failures.append(f"{seq_id} did not play automatically when visible: {st_a} -> {st_b}")

            if screenshot_dir:
                page.screenshot(path=os.path.join(screenshot_dir, f"desktop_1440x900_{seq_id}.png"))

            # On seq-03 (~4.55s), wait to end and verify final frame holds without restarting while in view!
            if seq_id == "seq-03":
                page.wait_for_timeout(4200)
                st_end = get_video_state(page, "seq-03")
                page.wait_for_timeout(700)
                st_after_hold = get_video_state(page, "seq-03")
                # Minor scroll inside seq-03 must NOT restart after ending
                page.evaluate("window.scrollBy(0, 40)")
                page.wait_for_timeout(500)
                st_jiggle = get_video_state(page, "seq-03")
                phase3_visible = page.locator("text=Phase 3: Curved Bronze Fins").is_visible()
                print(f"seq-03 ended hold: end={st_end['currentTime']}s ended={st_end['ended']} hold={st_after_hold['currentTime']}s jiggle={st_jiggle['currentTime']}s phase3={phase3_visible}", flush=True)
                if not st_end["ended"] or st_jiggle["currentTime"] < st_end["duration"] - 0.3 or not phase3_visible:
                    failures.append(f"seq-03 end/hold check failed: end={st_end} jiggle={st_jiggle} phase3={phase3_visible}")

            # Scroll away to footer -> must pause & reset to ~0
            page.evaluate("window.scrollTo({top: document.documentElement.scrollHeight, behavior: 'instant'})")
            page.wait_for_timeout(600)
            st_exit = get_video_state(page, seq_id)
            print(f"{seq_id} after exit: paused={st_exit['paused']} currentTime={st_exit['currentTime']}s", flush=True)
            if not st_exit["paused"] or st_exit["currentTime"] > 0.2:
                failures.append(f"{seq_id} did not pause and reset on exit: {st_exit}")

            # Re-enter -> must restart cleanly from beginning and play forward again!
            page.evaluate(f"document.querySelector(\"[data-video-chapter='{seq_id}']\").scrollIntoView({{block: 'center', behavior: 'instant'}})")
            page.wait_for_timeout(500)
            st_re1 = get_video_state(page, seq_id)
            page.wait_for_timeout(900)
            st_re2 = get_video_state(page, seq_id)
            print(f"{seq_id} re-entry restart: {st_re1['currentTime']}s -> {st_re2['currentTime']}s (paused={st_re2['paused']})", flush=True)
            if st_re2["paused"] or st_re1["currentTime"] > 1.8 or st_re2["currentTime"] <= st_re1["currentTime"]:
                failures.append(f"{seq_id} re-entry restart failed: {st_re1} -> {st_re2}")

        # Verify Hero restarts from beginning when returning to top after visiting footer
        page.evaluate("window.scrollTo({top: 0, behavior: 'instant'})")
        page.wait_for_timeout(500)
        s1_back1 = get_video_state(page, "seq-01")
        page.wait_for_timeout(900)
        s1_back2 = get_video_state(page, "seq-01")
        print(f"Hero re-entry restart: {s1_back1['currentTime']}s -> {s1_back2['currentTime']}s", flush=True)
        if s1_back2["paused"] or s1_back1["currentTime"] > 1.8 or s1_back2["currentTime"] <= s1_back1["currentTime"]:
            failures.append(f"Hero re-entry restart failed: {s1_back1} -> {s1_back2}")

        # Route & Interactive Checks
        for rt in ROUTES[1:]:
            resp = page.goto(base_url + rt, wait_until="domcontentloaded", timeout=30000)
            page.wait_for_timeout(300)
            if resp.status >= 400:
                failures.append(f"{rt}: HTTP {resp.status}")
            ov = page.evaluate("() => document.documentElement.scrollWidth - window.innerWidth")
            if ov != 0:
                failures.append(f"{rt}: horizontal overflow {ov}px")

        page.goto(base_url + "/projects", wait_until="domcontentloaded", timeout=30000)
        page.locator("text=View Architectural Specifications").first.click()
        if not page.locator("[role='dialog']").is_visible():
            failures.append("Projects modal failed to open")
        page.keyboard.press("Escape")

        if con_errs or page_errs or bad_reqs:
            failures.append(f"1440x900 errors: console={con_errs} page={page_errs} bad={bad_reqs}")
        ctx.close()

        # 2. Multi-Viewport Responsive & Mobile Autoplay Matrix
        for name, w, h, has_touch in VIEWPORTS:
            print(f"\n=== VIEWPORT: {name} ({w}x{h}, touch={has_touch}) ===", flush=True)
            ctx = browser.new_context(viewport={"width": w, "height": h}, is_mobile=has_touch, has_touch=has_touch)
            page = ctx.new_page()
            v_con, v_page, v_bad = [], [], []
            page.on("console", lambda m: v_con.append(m.text) if m.type == "error" else None)
            page.on("pageerror", lambda e: v_page.append(str(e)))
            page.on("response", lambda r: v_bad.append(f"{r.status} {r.url}") if r.status >= 400 else None)

            page.goto(base_url, wait_until="domcontentloaded", timeout=45000)
            page.wait_for_selector("video", timeout=20000)
            page.wait_for_timeout(1200)

            ov_x = page.evaluate("() => document.documentElement.scrollWidth - window.innerWidth")
            if ov_x != 0:
                failures.append(f"{name}: horizontal overflow = {ov_x}px")

            # Verify tier routing (<768px -> -mobile.mp4, >=768px -> desktop .mp4)
            s1 = get_video_state(page, "seq-01")
            expected_mob = w < 768
            actual_mob = "-mobile.mp4" in (s1["src"] or "")
            if actual_mob != expected_mob:
                failures.append(f"{name}: wrong video tier src={s1['src']} expected_mobile={expected_mob}")

            # Verify every video auto-plays on scroll into view and pauses/resets on exit
            for seq_id in ["seq-01", "seq-02", "seq-03", "seq-04"]:
                page.evaluate(f"document.querySelector(\"[data-video-chapter='{seq_id}']\").scrollIntoView({{block: 'center', behavior: 'instant'}})")
                page.wait_for_timeout(900)
                st = get_video_state(page, seq_id)
                print(f"  {seq_id}: paused={st['paused']} t={st['currentTime']}s box={st['cssW']}x{st['cssH']} vid={st['videoW']}x{st['videoH']} tier={'mobile' if '-mobile' in st['src'] else 'desktop'}", flush=True)
                if st["paused"] or st["currentTime"] <= 0.1 or st["videoW"] == 0:
                    failures.append(f"{name} {seq_id}: failed autoplay or decode: {st}")
                if screenshot_dir and name in ("mobile_390x844", "landscape_844x390"):
                    page.screenshot(path=os.path.join(screenshot_dir, f"{name}_{seq_id}.png"))

            if v_con or v_page or v_bad:
                failures.append(f"{name}: errors con={v_con} page={v_page} bad={v_bad}")
            ctx.close()

        browser.close()

    if failures:
        print("\nAUTOPLAY QA FAILURES:")
        for f in failures:
            print("  -", f)
        sys.exit(1)
    else:
        print(f"\nALL AUTOPLAY VIDEO QA CHECKS PASSED across {len(VIEWPORTS)} viewports!")


if __name__ == "__main__":
    parser = argparse.ArgumentParser()
    parser.add_argument("--url", default="http://localhost:7079")
    parser.add_argument("--screenshots", default=None)
    args = parser.parse_args()
    run_suite(args.url, args.screenshots)
