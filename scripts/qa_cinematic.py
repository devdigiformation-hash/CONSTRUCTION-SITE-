import argparse
import os
import sys
import time
from playwright.sync_api import sync_playwright

VIEWPORTS = [
    ("desktop_1920x1080", 1920, 1080),
    ("desktop_1440x900", 1440, 900),
    ("laptop_1366x768", 1366, 768),
    ("tablet_768x1024", 768, 1024),
    ("mobile_430x932", 430, 932),
    ("mobile_390x844", 390, 844),
    ("mobile_375x812", 375, 812),
    ("mobile_360x800", 360, 800),
    ("landscape_844x390", 844, 390),
    ("landscape_667x375", 667, 375),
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

def run_qa(base_url: str, expect_dev: bool, screenshot_dir: str | None, video_dir: str | None, quick: bool):
    failures = []
    vps = VIEWPORTS[:2] + [VIEWPORTS[5], VIEWPORTS[7], VIEWPORTS[8]] if quick else VIEWPORTS

    with sync_playwright() as p:
        browser = p.chromium.launch(headless=True)

        for idx_vp, (name, w, h) in enumerate(vps):
            print(f"\n=== QA VIEWPORT: {name} ({w}x{h}) ===")
            ctx_kwargs = {"viewport": {"width": w, "height": h}}
            if video_dir and name in ("desktop_1440x900", "mobile_390x844"):
                os.makedirs(video_dir, exist_ok=True)
                ctx_kwargs["record_video_dir"] = video_dir
                ctx_kwargs["record_video_size"] = {"width": w, "height": h}

            ctx = browser.new_context(**ctx_kwargs)
            page = ctx.new_page()

            console_errs, page_errs, bad_reqs = [], [], []
            seq_urls = []
            page.on("console", lambda m: console_errs.append(m.text) if m.type == "error" else None)
            page.on("pageerror", lambda e: page_errs.append(str(e)))
            page.on("response", lambda r: (
                bad_reqs.append(f"{r.status} {r.url}") if r.status >= 400 else None,
                seq_urls.append(r.url) if "/sequences/" in r.url else None,
            ))
            page.on("requestfailed", lambda r: bad_reqs.append(f"FAIL {r.url}: {r.failure}") if "ERR_ABORTED" not in str(r.failure) else None)

            page.add_init_script("""
                window.__drawnLog = { 'seq-01': [], 'seq-02': [], 'seq-03': [], 'seq-04': [] };
                const origDraw = CanvasRenderingContext2D.prototype.drawImage;
                CanvasRenderingContext2D.prototype.drawImage = function(img, ...rest) {
                    return origDraw.call(this, img, ...rest);
                };
            """)

            page.goto(base_url, wait_until="domcontentloaded", timeout=45000)
            page.wait_for_selector("canvas[data-frame]", timeout=20000)
            page.wait_for_timeout(1200)

            # Check dev-only diagnostic visibility
            diag_count = page.locator("[data-testid^='diag-']").count()
            if expect_dev and diag_count < 4:
                failures.append(f"{name}: expected >=4 dev diagnostic overlays, got {diag_count}")
            if not expect_dev and diag_count != 0:
                failures.append(f"{name}: production leaked {diag_count} dev diagnostic overlays!")

            # Check mobile tier selection on < 768px
            if w < 768:
                mob_used = any("/mobile/" in u for u in seq_urls)
                if not mob_used:
                    failures.append(f"{name}: mobile tier (/mobile/) not selected on {w}px viewport!")
            else:
                desk_used = any("/optimized/" in u for u in seq_urls)
                if not desk_used:
                    failures.append(f"{name}: desktop tier (/optimized/) not selected on {w}px viewport!")

            # Hero overlap & overflow checks
            overflow_top = page.evaluate("() => document.documentElement.scrollWidth - window.innerWidth")
            if overflow_top != 0:
                failures.append(f"{name}: horizontal overflow at top = {overflow_top}px")

            if h >= 520:
                hero_ok = page.evaluate("""() => {
                    const header = document.querySelector('header').getBoundingClientRect();
                    const hud = Array.from(document.querySelectorAll('span')).find(s => s.innerText.includes('BUILD TELEMETRY')).parentElement.getBoundingClientRect();
                    const cue = Array.from(document.querySelectorAll('span')).find(s => s.innerText.includes('SCROLL TO ADVANCE')).parentElement.getBoundingClientRect();
                    const btns = Array.from(document.querySelectorAll('a')).filter(a => a.innerText.includes('Discuss Your Project') || a.innerText.includes('Explore Our Expertise')).map(b => b.getBoundingClientRect());
                    const maxBtnBottom = Math.max(...btns.map(b => b.bottom));
                    return { hudClearsHeader: hud.top >= header.bottom, cueClearsBtns: cue.top >= maxBtnBottom };
                }""")
                if not hero_ok["hudClearsHeader"] or not hero_ok["cueClearsBtns"]:
                    failures.append(f"{name}: hero HUD/cue overlap: {hero_ok}")

            if screenshot_dir:
                os.makedirs(screenshot_dir, exist_ok=True)
                page.screenshot(path=os.path.join(screenshot_dir, f"{name}_act1.png"))

            chapters = page.evaluate("""() => Array.from(document.querySelectorAll('main > div > div')).map(el => ({
                top: el.getBoundingClientRect().top + window.scrollY,
                h: el.getBoundingClientRect().height
            }))""")

            if len(chapters) != 4:
                failures.append(f"{name}: expected 4 cinematic chapters, found {len(chapters)}")

            for idx, label in [(0, "act1"), (1, "act2"), (2, "act3"), (3, "act4")]:
                ch = chapters[idx]
                expected_last = "FRAME 028" if idx == 2 else "FRAME 060"
                expected_mid = "FRAME 015" if idx == 2 else "FRAME 031"

                # Start
                y_start = ch["top"] + (ch["h"] - h) * 0.01
                page.evaluate(f"window.scrollTo({{top: {y_start}, behavior: 'instant'}})")
                page.wait_for_timeout(700)

                # Forward incrementally -> mid -> end
                for r_val in [0.22, 0.45]:
                    y = ch["top"] + (ch["h"] - h) * r_val
                    page.evaluate(f"window.scrollTo({{top: {y}, behavior: 'instant'}})")
                    page.wait_for_timeout(350)

                if w >= 640 and h > 500 or idx != 0:
                    pass
                try:
                    page.wait_for_function(f"""() => {{
                        const c = document.querySelectorAll('main > div > div')[{idx}].querySelector('canvas');
                        const f = Number(c && c.getAttribute('data-frame'));
                        return {13 if idx != 2 else 11} <= f && f <= {35 if idx != 2 else 19};
                    }}""", timeout=8000)
                except Exception:
                    pass

                mid_txt = page.evaluate(f"() => document.querySelectorAll('main > div > div')[{idx}].querySelector('canvas')?.getAttribute('data-frame')")

                # End
                y_end = ch["top"] + (ch["h"] - h) * 0.92
                page.evaluate(f"window.scrollTo({{top: {y_end}, behavior: 'instant'}})")
                expected_num = 28 if idx == 2 else 60
                try:
                    page.wait_for_function(f"""() => {{
                        const c = document.querySelectorAll('main > div > div')[{idx}].querySelector('canvas');
                        return Number(c && c.getAttribute('data-frame')) === {expected_num};
                    }}""", timeout=10000)
                except Exception:
                    pass

                end_info = page.evaluate(f"""() => {{
                    const sec = document.querySelectorAll('main > div > div')[{idx}];
                    const sticky = sec.querySelector('.sticky');
                    const canvas = sec.querySelector('canvas');
                    return {{
                        frame: canvas ? Number(canvas.getAttribute('data-frame')) : 0,
                        overflowX: document.documentElement.scrollWidth - window.innerWidth,
                        stickyScrollH: sticky.scrollHeight - sticky.clientHeight,
                        stickyScrollW: sticky.scrollWidth - sticky.clientWidth,
                        canvasW: canvas ? canvas.width : 0,
                        canvasH: canvas ? canvas.height : 0,
                        pinnedTop: Math.round(sticky.getBoundingClientRect().top)
                    }};
                }}""")

                if end_info["frame"] != expected_num:
                    failures.append(f"{name} {label}: did not reach frame {expected_num}, got {end_info['frame']}")
                if end_info["stickyScrollH"] > 2 or end_info["stickyScrollW"] > 2 or end_info["overflowX"] != 0:
                    failures.append(f"{name} {label}: layout overflow/clip {end_info}")
                if end_info["canvasW"] == 0 or end_info["canvasH"] == 0:
                    failures.append(f"{name} {label}: zero-dimension canvas {end_info}")

                if screenshot_dir and idx in (1, 2, 3):
                    page.screenshot(path=os.path.join(screenshot_dir, f"{name}_{label}_end.png"))

                # Reverse scroll test
                y_rev = ch["top"] + (ch["h"] - h) * 0.15
                page.evaluate(f"window.scrollTo({{top: {y_rev}, behavior: 'instant'}})")
                try:
                    page.wait_for_function(f"""() => {{
                        const c = document.querySelectorAll('main > div > div')[{idx}].querySelector('canvas');
                        const f = Number(c && c.getAttribute('data-frame'));
                        return f > 0 && f < {expected_num - 10};
                    }}""", timeout=8000)
                except Exception:
                    pass
                rev_txt = page.evaluate(f"() => Number(document.querySelectorAll('main > div > div')[{idx}].querySelector('canvas')?.getAttribute('data-frame'))")
                if not rev_txt or rev_txt >= expected_num:
                    failures.append(f"{name} {label}: reverse scroll stuck at {rev_txt}")

                print(f"  {label}: mid=F{mid_txt} end=F{end_info['frame']}/{expected_num} rev=F{rev_txt} canvas={end_info['canvasW']}x{end_info['canvasH']} clip=({end_info['stickyScrollW']},{end_info['stickyScrollH']})", flush=True)

            # Navigate away and return test (only on first 2 viewports to keep runtime concise)
            if idx_vp < 2 or name == "mobile_390x844":
                for route in ROUTES[1:]:
                    resp = page.goto(base_url + route, wait_until="load", timeout=45000)
                    if resp.status >= 400:
                        failures.append(f"{name} {route}: HTTP {resp.status}")
                    page.wait_for_function("() => Array.from(document.querySelectorAll('img')).every(i => i.complete && i.naturalWidth > 0)", timeout=15000)
                    ov_r = page.evaluate("() => document.documentElement.scrollWidth - window.innerWidth")
                    if ov_r != 0:
                        failures.append(f"{name} {route}: overflow {ov_r}")
                # Return to / and verify chapter 1 still renders
                page.goto(base_url, wait_until="load", timeout=45000)
                page.wait_for_timeout(800)
                canvases = page.evaluate("() => document.querySelectorAll('canvas').length")
                if canvases != 4:
                    failures.append(f"{name}: nav-back canvas count={canvases}")

            if console_errs or page_errs or bad_reqs:
                failures.append(f"{name}: runtime errors console={console_errs} page={page_errs} bad_reqs={bad_reqs}")

            ctx.close()
        browser.close()

    if failures:
        print("\nQA FAILURES:")
        for f in failures:
            print("  -", f)
        sys.exit(1)
    else:
        print(f"\nALL QA CHECKS PASSED across {len(vps)} viewports!")

if __name__ == "__main__":
    parser = argparse.ArgumentParser()
    parser.add_argument("--url", default="http://localhost:7079")
    parser.add_argument("--expect-dev", action="store_true")
    parser.add_argument("--screenshots", default=None)
    parser.add_argument("--videos", default=None)
    parser.add_argument("--quick", action="store_true")
    args = parser.parse_args()
    run_qa(args.url, args.expect_dev, args.screenshots, args.videos, args.quick)
