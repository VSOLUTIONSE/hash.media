import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import Lenis from "lenis";

gsap.registerPlugin(ScrollTrigger);

/* Motion tokens — defined once */
export const EASE = "expo.out"; // ≈ cubic-bezier(0.16, 1, 0.3, 1)
export const HOVER_EASE = "power2.out";
export const DUR = { micro: 0.3, standard: 0.8, large: 1.2, hero: 1.4 };
export const STAGGER = { words: 0.08, lines: 0.12, cards: 0.15, letters: 0.03 };

export const prefersReduced = () => window.matchMedia("(prefers-reduced-motion: reduce)").matches;
const finePointer = () => window.matchMedia("(pointer: fine)").matches && window.innerWidth >= 768;
const isMobile = () => window.innerWidth < 768;

let lenis: Lenis | null = null;
export const getLenis = () => lenis;

/* Smooth scroll sharing GSAP's ticker */
export function initSmoothScroll() {
  if (prefersReduced()) return () => {};
  lenis = new Lenis({ duration: 1.1, easing: (t) => 1 - Math.pow(2, -10 * t) });
  lenis.on("scroll", ScrollTrigger.update);
  const tick = (time: number) => lenis?.raf(time * 1000);
  gsap.ticker.add(tick);
  gsap.ticker.lagSmoothing(0);
  return () => {
    gsap.ticker.remove(tick);
    lenis?.destroy();
    lenis = null;
  };
}

const willChange = (els: gsap.TweenTarget) => ({
  onStart: () => gsap.set(els, { willChange: "transform, opacity" }),
  onComplete: () => gsap.set(els, { willChange: "auto" }),
});

/* Split a heading into masked lines without changing its layout */
function splitLines(el: HTMLElement) {
  if (el.dataset.split === "done") return el.querySelectorAll<HTMLElement>(".m-line-inner");
  el.dataset.original = el.innerHTML;

  /* Measure word positions on the untouched DOM so explicit <br> breaks and
     text-wrap: balance are respected, then rebuild the heading as masked lines. */
  type Word = { text: string; className: string; top: number };
  const words: Word[] = [];
  const collect = (node: Node, inherited: string) => {
    Array.from(node.childNodes).forEach((child) => {
      if (child.nodeType === 3) {
        const text = child.textContent || "";
        const re = /\S+/g;
        let match: RegExpExecArray | null;
        while ((match = re.exec(text))) {
          const range = document.createRange();
          range.setStart(child, match.index);
          range.setEnd(child, match.index + match[0].length);
          const rects = Array.from(range.getClientRects());
          const top = rects.length ? Math.min(...rects.map((r) => r.top)) : 0;
          words.push({ text: match[0], className: inherited.trim(), top });
        }
      } else if (child.nodeType === 1) {
        const c = child as HTMLElement;
        if (c.tagName === "BR") return;
        collect(c, [inherited, c.className].filter(Boolean).join(" "));
      }
    });
  };
  collect(el, "");

  const lines: Word[][] = [];
  let lastTop: number | null = null;
  words.forEach((w) => {
    if (lastTop === null || Math.abs(w.top - lastTop) > 4) { lines.push([]); lastTop = w.top; }
    lines[lines.length - 1].push(w);
  });
  el.innerHTML = "";
  lines.filter((l) => l.length).forEach((l) => {
    const mask = document.createElement("span");
    mask.className = "m-line";
    const inner = document.createElement("span");
    inner.className = "m-line-inner";
    l.forEach((w, i) => {
      const s = document.createElement("span");
      s.className = w.className ? `m-word ${w.className}` : "m-word";
      s.textContent = w.text;
      inner.appendChild(s);
      if (i < l.length - 1) inner.appendChild(document.createTextNode(" "));
    });
    mask.appendChild(inner);
    el.appendChild(mask);
  });
  el.dataset.split = "done";
  return el.querySelectorAll<HTMLElement>(".m-line-inner");
}

/* 3. Headline + body reveals */
function headlines(root: HTMLElement, cleanups: (() => void)[]) {
  root.querySelectorAll<HTMLElement>("main h2, [data-reveal]").forEach((el) => {
    if (el.closest("[data-no-reveal]")) return;
    if (prefersReduced()) {
      gsap.from(el, { opacity: 0, duration: DUR.micro, scrollTrigger: { trigger: el, start: "top 85%", once: true } });
      return;
    }
    const lines = splitLines(el);
    gsap.fromTo(lines, { yPercent: 110, rotate: 3 }, {
      yPercent: 0, rotate: 0, duration: DUR.large, ease: EASE, stagger: STAGGER.lines, ...willChange(lines),
      scrollTrigger: { trigger: el, start: "top 85%", once: true },
    });
    cleanups.push(() => { if (el.dataset.original !== undefined) { el.innerHTML = el.dataset.original; delete el.dataset.split; } });
  });
  root.querySelectorAll<HTMLElement>("[data-fade]").forEach((el) => {
    gsap.from(el.children.length ? el.children : el, {
      opacity: 0, y: prefersReduced() ? 0 : isMobile() ? 14 : 24, duration: DUR.standard, ease: EASE, stagger: STAGGER.words,
      scrollTrigger: { trigger: el, start: "top 85%", once: true },
    });
  });
}

/* 2. Hero mesh — pointer drift + scroll scale/parallax */
function hero(root: HTMLElement, cleanups: (() => void)[]) {
  const section = root.querySelector<HTMLElement>("[data-hero]");
  const mesh = root.querySelector<HTMLElement>("[data-hero-mesh]");
  const copy = root.querySelector<HTMLElement>("[data-hero-copy]");
  if (!section || !mesh || prefersReduced()) return;
  gsap.fromTo(mesh, { opacity: 0, filter: "blur(40px) saturate(0.4)" }, { opacity: 1, filter: "blur(0px) saturate(1)", duration: DUR.hero, ease: EASE, clearProps: "filter" });
  const qx = gsap.quickTo(mesh, "xPercent", { duration: 1.2, ease: HOVER_EASE });
  const qy = gsap.quickTo(mesh, "yPercent", { duration: 1.2, ease: HOVER_EASE });
  const move = (e: PointerEvent) => {
    const r = section.getBoundingClientRect();
    qx(((e.clientX - r.left) / r.width - 0.5) * 8);
    qy(((e.clientY - r.top) / r.height - 0.5) * 8);
  };
  if (finePointer()) { section.addEventListener("pointermove", move); cleanups.push(() => section.removeEventListener("pointermove", move)); }
  gsap.to(mesh, { scale: 1.15, ease: "none", scrollTrigger: { trigger: section, start: "top top", end: "bottom top", scrub: true } });
  if (copy) gsap.to(copy, { y: () => section.offsetHeight * 0.15, ease: "none", scrollTrigger: { trigger: section, start: "top top", end: "bottom top", scrub: true } });
}

/* 5. Numbers */
function counts(root: HTMLElement) {
  root.querySelectorAll<HTMLElement>("[data-count]").forEach((el) => {
    const target = Number(el.dataset.count);
    const suffix = el.dataset.suffix ?? "";
    if (Number.isNaN(target)) return;
    const card = el.closest<HTMLElement>("[data-count-card]");
    const rect = card?.querySelector<SVGRectElement>("rect[data-draw]");
    if (prefersReduced()) { el.textContent = `${target}${suffix}`; return; }
    const obj = { v: 0 };
    el.textContent = `0${suffix}`;
    const tl = gsap.timeline({ scrollTrigger: { trigger: card ?? el, start: "top 70%", once: true } });
    tl.to(obj, { v: target, duration: 1.6, ease: EASE, onUpdate: () => { el.textContent = `${Math.round(obj.v)}${suffix}`; } }, 0);
    if (rect) {
      const len = rect.getTotalLength();
      gsap.set(rect, { strokeDasharray: len, strokeDashoffset: len });
      tl.to(rect, { strokeDashoffset: 0, duration: 1.6, ease: EASE }, 0);
    }
  });
}

/* 6. Images: clip wipe + parallax */
function images(root: HTMLElement) {
  if (prefersReduced()) return;
  root.querySelectorAll<HTMLElement>("[data-image]").forEach((wrap) => {
    const img = wrap.querySelector("img");
    gsap.fromTo(wrap, { clipPath: "inset(100% 0% 0% 0%)" }, { clipPath: "inset(0% 0% 0% 0%)", duration: DUR.large, ease: EASE, scrollTrigger: { trigger: wrap, start: "top 85%", once: true } });
    if (img) {
      gsap.fromTo(img, { scale: 1.2 }, { scale: 1, duration: DUR.large, ease: EASE, scrollTrigger: { trigger: wrap, start: "top 85%", once: true } });
      if (!isMobile()) gsap.fromTo(img, { yPercent: -4 }, { yPercent: 4, ease: "none", scrollTrigger: { trigger: wrap, start: "top bottom", end: "bottom top", scrub: true } });
    }
  });
}

/* 7. Magnetic buttons + cursor-entry fill */
function magnetic(root: HTMLElement, cleanups: (() => void)[]) {
  if (prefersReduced() || !finePointer()) return;
  root.querySelectorAll<HTMLElement>("[data-magnetic], .btn-pill, .hero-cta").forEach((btn) => {
    if (btn.dataset.magBound) return;
    btn.dataset.magBound = "1";
    const qx = gsap.quickTo(btn, "x", { duration: 0.6, ease: HOVER_EASE });
    const qy = gsap.quickTo(btn, "y", { duration: 0.6, ease: HOVER_EASE });
    const move = (e: PointerEvent) => {
      const r = btn.getBoundingClientRect();
      const dx = e.clientX - (r.left + r.width / 2);
      const dy = e.clientY - (r.top + r.height / 2);
      const clamp = (v: number) => Math.max(-60, Math.min(60, v));
      qx(clamp(dx * 0.4)); qy(clamp(dy * 0.4));
    };
    const enter = () => {};
    const leave = () => {
      gsap.to(btn, { x: 0, y: 0, duration: 0.9, ease: "elastic.out(1, 0.5)" });
    };
    btn.addEventListener("pointermove", move);
    btn.addEventListener("pointerenter", enter);
    btn.addEventListener("pointerleave", leave);
    cleanups.push(() => {
      btn.removeEventListener("pointermove", move);
      btn.removeEventListener("pointerenter", enter);
      btn.removeEventListener("pointerleave", leave);
      delete btn.dataset.magBound;
      gsap.set(btn, { clearProps: "transform" });
    });
  });
}

/* 7. Custom cursor (fine pointer only) */
export function initCursor() {
  if (prefersReduced() || !finePointer()) return () => {};
  const dot = document.createElement("div");
  dot.className = "m-cursor";
  dot.setAttribute("aria-hidden", "true");
  const label = document.createElement("span");
  dot.appendChild(label);
  document.body.appendChild(dot);
  const qx = gsap.quickTo(dot, "x", { duration: 0.35, ease: HOVER_EASE });
  const qy = gsap.quickTo(dot, "y", { duration: 0.35, ease: HOVER_EASE });
  const move = (e: PointerEvent) => { qx(e.clientX); qy(e.clientY); };
  const over = (e: Event) => {
    const t = e.target as HTMLElement;
    const card = t.closest<HTMLElement>("[data-cursor]");
    const link = t.closest("a, button");
    label.textContent = card?.dataset.cursor ?? "";
    gsap.to(dot, { width: card || link ? 56 : 12, height: card || link ? 56 : 12, duration: DUR.micro, ease: HOVER_EASE });
  };
  window.addEventListener("pointermove", move);
  document.addEventListener("pointerover", over);
  return () => { window.removeEventListener("pointermove", move); document.removeEventListener("pointerover", over); dot.remove(); };
}

/* 8. Velocity-reactive marquee */
function marquee(root: HTMLElement, cleanups: (() => void)[]) {
  root.querySelectorAll<HTMLElement>("[data-marquee]").forEach((track) => {
    track.style.animation = "none";
    if (prefersReduced()) return;
    const tween = gsap.to(track, { xPercent: -50, duration: 38, ease: "none", repeat: -1 });
    const st = ScrollTrigger.create({
      onUpdate: (self) => {
        const v = self.getVelocity();
        const dir = self.direction;
        const speed = Math.min(4, 1 + Math.abs(v) / 600) * (dir < 0 ? -1 : 1);
        gsap.to(tween, { timeScale: speed, duration: 0.2, overwrite: true, onComplete: () => { gsap.to(tween, { timeScale: dir < 0 ? -1 : 1, duration: 1.2, ease: HOVER_EASE }); } });
      },
    });
    const hoverIn = () => gsap.to(tween, { timeScale: 0, duration: 0.5 });
    const hoverOut = () => gsap.to(tween, { timeScale: 1, duration: 0.5 });
    track.addEventListener("pointerenter", hoverIn); track.addEventListener("pointerleave", hoverOut);
    cleanups.push(() => { tween.kill(); st.kill(); track.removeEventListener("pointerenter", hoverIn); track.removeEventListener("pointerleave", hoverOut); track.style.animation = ""; gsap.set(track, { clearProps: "transform" }); });
  });
}

/* 10. Final call to action */
function finalCta(root: HTMLElement, cleanups: (() => void)[]) {
  const section = root.querySelector<HTMLElement>("[data-final-cta]");
  if (!section) return;
  const head = section.querySelector<HTMLElement>("[data-letters]");
  const card = section.querySelector<HTMLElement>("[data-cta-card]");
  if (prefersReduced()) return;
  gsap.fromTo(section, { filter: "saturate(0.8)" }, { filter: "saturate(1.35)", ease: "none", scrollTrigger: { trigger: section, start: "top bottom", end: "center center", scrub: true } });
  if (head) {
    const original = head.innerHTML;
    const chars: HTMLElement[] = [];
    const build = (node: Node): Node[] => Array.from(node.childNodes).flatMap((c) => {
      if (c.nodeType === 3) return Array.from(c.textContent || "").map((ch) => {
        if (ch === " ") return document.createTextNode(" ");
        const mask = document.createElement("span"); mask.className = "m-char-mask";
        const s = document.createElement("span"); s.className = "m-char"; s.textContent = ch; chars.push(s); mask.appendChild(s); return mask;
      });
      return [c.cloneNode(false)];
    });
    const nodes = build(head); head.innerHTML = ""; nodes.forEach((n) => head.appendChild(n));
    gsap.fromTo(chars, { yPercent: 110 }, { yPercent: 0, duration: DUR.large, ease: EASE, stagger: STAGGER.letters, ...willChange(chars), scrollTrigger: { trigger: head, start: "top 85%", once: true } });
    cleanups.push(() => { head.innerHTML = original; });
  }
  if (card) gsap.from(card, { y: isMobile() ? 30 : 60, opacity: 0, duration: DUR.large, ease: EASE, scrollTrigger: { trigger: card, start: "top 90%", once: true } });
}

/* Section pin moments: case-study stack (data-stack > data-stack-card) */
function stack(root: HTMLElement) {
  if (prefersReduced()) return;
  const cards = gsap.utils.toArray<HTMLElement>(root.querySelectorAll("[data-stack-card]"));
  cards.forEach((card, i) => {
    const next = cards[i + 1];
    if (!next) return;
    gsap.to(card, { scale: 0.94, opacity: 0.6, ease: "none", scrollTrigger: { trigger: next, start: "top bottom", end: "top 15%", scrub: true } });
  });
}

/* Run every section's motion for the current page; returns cleanup */
export function initPageMotion(root: HTMLElement) {
  const cleanups: (() => void)[] = [];
  let cancelled = false;
  let textCtx: ReturnType<typeof gsap.context> | null = null;

  const ctx = gsap.context(() => {
    hero(root, cleanups);
    counts(root);
    images(root);
    marquee(root, cleanups);
    finalCta(root, cleanups);
    stack(root);
    magnetic(root, cleanups);
  }, root);

  /* Headings are split into lines by measuring live layout, so wait for web
     fonts to load first — otherwise fallback metrics lock in wrong line breaks. */
  const runHeadlines = () => {
    if (cancelled) return;
    textCtx = gsap.context(() => headlines(root, cleanups), root);
  };
  if (document.fonts) document.fonts.ready.then(runHeadlines);
  else runHeadlines();

  const refresh = () => ScrollTrigger.refresh();
  document.fonts?.ready.then(refresh);
  window.addEventListener("load", refresh);
  const imgs = Array.from(root.querySelectorAll("img")).filter((i) => !i.complete);
  imgs.forEach((i) => i.addEventListener("load", refresh, { once: true }));
  return () => {
    cancelled = true;
    window.removeEventListener("load", refresh);
    textCtx?.revert();
    ctx.revert();
    cleanups.reverse().forEach((c) => c());
  };
}

export { gsap, ScrollTrigger };
