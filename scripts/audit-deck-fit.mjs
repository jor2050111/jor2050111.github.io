#!/usr/bin/env node
// Second-pass fit check for one slide deck: the misses audit-deck.mjs
// cannot see.
//
// Usage: node scripts/audit-deck-fit.mjs cis360/ch04 [--base URL]
//
// Why this exists: on 2026-12-15 a deck passed audit-deck.mjs with zero
// findings while SVG labels spilled out of their boxes and code lines
// wrapped in the middle of a statement, and one label sat gold on white. SVG text does not count as
// overflow in the DOM, and wrapped code still fits its container, so both
// need their own measurement. Reads at 1920x1080 and 390x844 (SVG only on
// the phone, where long code may wrap). Serve the repo root first:
// python3 -m http.server 8137.
//
// Exit code 1 when anything is found.

import { createRequire } from "node:module";
import { execSync } from "node:child_process";
import path from "node:path";

const require = createRequire(import.meta.url);
function loadPlaywright() {
    try {
        return require("playwright");
    } catch {
        const root = execSync("npm root -g").toString().trim();
        return require(path.join(root, "playwright"));
    }
}

// A dropped stylesheet makes every finding wrong, so stop instead.
async function requireStyles(page) {
    const lost = await page.evaluate(() => [...document.querySelectorAll("link[rel~=stylesheet]")]
        .filter((l) => !l.sheet).map((l) => l.href));
    if (lost.length) throw new Error(`Stylesheet did not load, run the audit again: ${lost.join(", ")}`);
}

const args = process.argv.slice(2);
const deck = args.find((a) => !a.startsWith("--") && !a.startsWith("http"));
const b = args.indexOf("--base");
const base = b >= 0 ? args[b + 1] : "http://127.0.0.1:8137";
const browser = await loadPlaywright().chromium.launch();
let found = 0;

for (const [width, height] of [[1920, 1080], [390, 844]]) {
    const page = await browser.newPage({ viewport: { width, height } });
    await page.goto(`${base}/slides/${deck}/#slide-1`, { waitUntil: "load" });
    await page.waitForSelector(".slide.active");
    await requireStyles(page);
    const count = await page.evaluate(() => document.querySelectorAll(".slide").length);
    for (let n = 1; n <= count; n += 1) {
        await page.evaluate((k) => { window.location.hash = `#slide-${k}`; }, n);
        await page.waitForFunction((k) =>
            [...document.querySelectorAll(".slide")][k - 1].classList.contains("active"), n);
        await page.waitForTimeout(350);
        for (const state of ["", " (revealed)"]) {
            if (state) {
                const opened = await page.evaluate(() => {
                    const btns = [...document.querySelectorAll(".slide.active button.reveal")];
                    btns.forEach((x) => x.click());
                    return btns.length;
                });
                if (!opened) break;
                await page.waitForTimeout(500);
            }
            const hits = await page.evaluate((desktop) => {
                const out = [];
                const slide = document.querySelector(".slide.active");
                const seen = (el) => {
                    const r = el.getBoundingClientRect();
                    return r.width > 1 && r.height > 1 && el.checkVisibility({
                        checkOpacity: true, checkVisibilityCSS: true });
                };
                for (const svg of slide.querySelectorAll("svg")) {
                    if (!seen(svg)) continue;
                    const frame = svg.getBoundingClientRect();
                    const rects = [...svg.querySelectorAll("rect")].filter(seen)
                        .map((r) => r.getBoundingClientRect());
                    const texts = [...svg.querySelectorAll("text")].filter(seen);
                    const boxes = texts.map((t) => t.getBoundingClientRect());
                    texts.forEach((t, i) => {
                        const x = boxes[i];
                        const label = t.textContent.trim().slice(0, 50);
                        const cx = x.x + x.width / 2;
                        const cy = x.y + x.height / 2;
                        const home = rects.filter((r) => cx > r.left && cx < r.right
                            && cy > r.top && cy < r.bottom)
                            .sort((p, q) => p.width * p.height - q.width * q.height)[0];
                        if (home && home.height >= x.height * 0.8
                            && (x.left < home.left + 2 || x.right > home.right - 2)) {
                            out.push(`SVG label spills out of its box: "${label}"`);
                        }
                        if (x.left < frame.left - 2 || x.right > frame.right + 2
                            || x.bottom > frame.bottom + 3 || x.top < frame.top - 3) {
                            out.push(`SVG label leaves the drawing: "${label}"`);
                        }
                        for (let j = i + 1; j < boxes.length; j += 1) {
                            const y = boxes[j];
                            const w = Math.min(x.right, y.right) - Math.max(x.left, y.left);
                            const h = Math.min(x.bottom, y.bottom) - Math.max(x.top, y.top);
                            if (w > 3 && h > Math.min(x.height, y.height) * 0.35) {
                                out.push(`SVG labels overlap: "${label}" and "${texts[j].textContent.trim().slice(0, 40)}"`);
                            }
                        }
                        const px = x.height / 1.2;
                        if (!desktop && px < 8) out.push(`SVG label is about ${Math.round(px)} px tall on a phone: "${label}"`);
                        if (desktop && px < 15) out.push(`SVG label is about ${Math.round(px)} px tall: "${label}"`);
                    });
                }
                if (desktop) {
                    const rgba = (v) => {
                        const m = (v.match(/[\d.]+/g) || []).map(Number);
                        const unit = v.startsWith("color(srgb") ? 255 : 1;
                        return [m[0] * unit, m[1] * unit, m[2] * unit, m[3] ?? 1];
                    };
                    const lum = (c) => c.slice(0, 3).map((x) => x / 255)
                        .map((x) => (x <= 0.04045 ? x / 12.92 : ((x + 0.055) / 1.055) ** 2.4))
                        .reduce((a, x, i) => a + x * [0.2126, 0.7152, 0.0722][i], 0);
                    for (const el of slide.querySelectorAll("*:not(svg *)")) {
                        const words = [...el.childNodes].filter((x) => x.nodeType === 3)
                            .map((x) => x.textContent.trim()).join(" ").trim();
                        if (!words || !seen(el)) continue;
                        const style = getComputedStyle(el);
                        const layers = [];
                        let solid = false; let art = false;
                        for (let a = el; a && !solid; a = a.parentElement) {
                            const look = getComputedStyle(a);
                            if (look.backgroundImage.includes("gradient")) { art = true; break; }
                            const c = rgba(look.backgroundColor);
                            if (c[3] > 0) layers.push(c);
                            solid = c[3] >= 1;
                        }
                        if (art || !solid || rgba(style.color)[3] < 0.05) continue;
                        const back = layers.reverse().reduce((under, over) =>
                            over.slice(0, 3).map((x, i) => x * over[3] + under[i] * (1 - over[3])), [255, 255, 255]);
                        const [hi, lo] = [lum(rgba(style.color)), lum(back)].sort((x, y) => y - x);
                        const ratio = (hi + 0.05) / (lo + 0.05);
                        if (ratio < 3) out.push(`Text contrast is ${ratio.toFixed(1)} to 1: "${words.slice(0, 40)}"`);
                    }
                    for (const pre of slide.querySelectorAll("pre")) {
                        if (!seen(pre)) continue;
                        const walker = document.createTreeWalker(pre, NodeFilter.SHOW_TEXT);
                        let node; let line = ""; let top = null; let wrapped = false;
                        const flush = () => {
                            if (wrapped) out.push(`Code line wraps: "${line.trim().slice(0, 70)}"`);
                            line = ""; top = null; wrapped = false;
                        };
                        while ((node = walker.nextNode())) {
                            const text = node.textContent;
                            for (let c = 0; c < text.length; c += 1) {
                                if (text[c] === "\n") { flush(); continue; }
                                line += text[c];
                                if (/\s/.test(text[c])) continue;
                                const range = document.createRange();
                                range.setStart(node, c); range.setEnd(node, c + 1);
                                const r = range.getBoundingClientRect();
                                if (!r.height) continue;
                                if (top !== null && r.top - top > r.height * 0.8) wrapped = true;
                                if (top === null) top = r.top;
                            }
                        }
                        flush();
                    }
                }
                return [...new Set(out)];
            }, width > 760);
            for (const hit of hits) {
                found += 1;
                console.log(`${width}x${height} slide ${n}${state}: ${hit}`);
            }
        }
    }
    await page.close();
}
await browser.close();
console.log(`${deck}: ${found} fit finding(s)`);
process.exit(found ? 1 : 0);
