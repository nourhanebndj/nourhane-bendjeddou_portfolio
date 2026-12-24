"use client";
import { useEffect, useRef } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import Lenis from "lenis";
import { useLang } from "./i18n";

gsap.registerPlugin(ScrollTrigger);

export const calm = () => matchMedia("(prefers-reduced-motion: reduce)").matches;
const finePointer = () => matchMedia("(hover:hover) and (pointer:fine)").matches;

// Résolue quand l'écran de chargement laisse place au site
let openIntro;
const intro = new Promise((r) => (openIntro = r));

/* ---------- Écran de chargement (une fois par visite) ---------- */
const TECHS = ["WordPress", "Laravel", "Flutter", "Python", "React", "Power BI"];
const COLS = 7;
const LOAD = 4.4; // durée du compteur en secondes : augmenter pour ralentir l'ouverture

export function Loader({ name }) {
  const ref = useRef(null);
  useEffect(() => {
    const root = document.documentElement;
    if (!("load" in root.dataset)) { openIntro(); return; }
    const el = ref.current;
    const word = el.querySelector(".ld-word"), pct = el.querySelector(".ld-pct");
    const o = { v: 0 };
    let shown = "";
    const done = () => {
      delete root.dataset.load;
      try { sessionStorage.setItem("seen", "1"); } catch (e) {}
      openIntro();
    };
    const show = (txt) => {
      if (txt === shown) return;
      shown = txt;
      word.textContent = txt;
      gsap.fromTo(word, { yPercent: 100 }, { yPercent: 0, duration: 0.6, ease: "power3.out" });
    };
    const tl = gsap.timeline()
      .to(o, {
        v: 100, duration: LOAD, ease: "sine.inOut",
        onUpdate: () => {
          pct.textContent = String(Math.round(o.v)).padStart(3, "0");
          show(o.v > 84 ? name : TECHS[Math.min(TECHS.length - 1, Math.floor(o.v / 14))]);
        },
      })
      .fromTo(el.querySelector(".ld-line i"), { scaleX: 0 }, { scaleX: 1, duration: LOAD, ease: "sine.inOut" }, 0)
      .fromTo(el.querySelectorAll(".ld-cols i"), { scaleY: 0, transformOrigin: "bottom" },
        { scaleY: 1, duration: 1.1, ease: "power3.inOut", stagger: { each: 0.09, from: "center" } }, "+=0.8")
      .set(el.querySelector(".ld-bg"), { autoAlpha: 0 })
      .add(openIntro)
      .set(el.querySelectorAll(".ld-cols i"), { transformOrigin: "top" })
      .to(el.querySelectorAll(".ld-cols i"), { scaleY: 0, duration: 1.2, ease: "power3.inOut", stagger: { each: 0.09, from: "center" } })
      .add(done);
    return () => tl.revert();
  }, [name]);
  return (
    <div className="loader" ref={ref} aria-hidden="true">
      <div className="ld-bg">
        <span className="ld-pc"><b className="ld-pct">000</b>%</span>
        <div className="ld-mask"><span className="ld-word">{TECHS[0]}</span></div>
        <span className="ld-line"><i /></span>
      </div>
      <div className="ld-cols">{Array.from({ length: COLS }, (_, i) => <i key={i} />)}</div>
    </div>
  );
}

/* ---------- Titre révélé mot par mot (l'arabe reste lié, on ne coupe jamais un mot) ---------- */
export function Split({ text, as: Tag = "h2", hero = false }) {
  const ref = useRef(null);
  const played = useRef(false);
  useEffect(() => {
    if (calm() || played.current) return;
    let alive = true;
    const ctx = gsap.context(() => {
      const tw = gsap.from(".sp-i", {
        yPercent: 120, rotate: 3, duration: 1, stagger: 0.07, ease: "power4.out",
        onStart: () => { played.current = true; },
        ...(hero ? { paused: true, delay: 0.25 } : { scrollTrigger: { trigger: ref.current, start: "top 88%", once: true } }),
      });
      if (hero) intro.then(() => alive && tw.play());
    }, ref);
    return () => { alive = false; ctx.revert(); };
  }, [text, hero]);
  return (
    <Tag ref={ref}>
      {text.split(" ").flatMap((w, i) => [i ? " " : "", <span className="sp" key={i}><span className="sp-i">{w}</span></span>])}
    </Tag>
  );
}

/* ---------- Nom géant du pied de page, lettre par lettre ---------- */
export function BigName({ name }) {
  const ref = useRef(null);
  useEffect(() => {
    if (calm()) return;
    const ctx = gsap.context(() => {
      gsap.from("i", {
        yPercent: 115, duration: 1, stagger: 0.03, ease: "power4.out",
        scrollTrigger: { trigger: ref.current, start: "top 98%", once: true },
      });
    }, ref);
    return () => ctx.revert();
  }, []);
  return <div className="big" ref={ref} dir="ltr" aria-hidden="true">{[...name].map((c, i) => <i key={i}>{c === " " ? "\u00A0" : c}</i>)}</div>;
}

/* ---------- Curseur : anneau qui suit la souris et grossit sur les liens ---------- */
function cursor() {
  const el = document.querySelector(".cur");
  if (!el || !finePointer()) return () => {};
  const x = gsap.quickTo(el, "x", { duration: 0.35, ease: "power3" });
  const y = gsap.quickTo(el, "y", { duration: 0.35, ease: "power3" });
  const move = (e) => {
    el.classList.add("on");
    x(e.clientX); y(e.clientY);
    const t = e.target instanceof Element ? e.target : null;
    el.classList.toggle("view", !!t?.closest(".pc"));
    el.classList.toggle("link", !!t?.closest("a,button"));
  };
  const out = () => el.classList.remove("on");
  addEventListener("pointermove", move, { passive: true });
  document.documentElement.addEventListener("pointerleave", out);
  return () => { removeEventListener("pointermove", move); document.documentElement.removeEventListener("pointerleave", out); };
}

/* ---------- Boutons aimantés ---------- */
function magnets() {
  if (!finePointer()) return () => {};
  const offs = [...document.querySelectorAll("[data-magnet]")].map((el) => {
    const x = gsap.quickTo(el, "x", { duration: 0.4, ease: "power3" });
    const y = gsap.quickTo(el, "y", { duration: 0.4, ease: "power3" });
    const move = (e) => {
      const r = el.getBoundingClientRect();
      x((e.clientX - r.left - r.width / 2) * 0.25);
      y((e.clientY - r.top - r.height / 2) * 0.35);
    };
    const out = () => { x(0); y(0); };
    el.addEventListener("pointermove", move);
    el.addEventListener("pointerleave", out);
    return () => { el.removeEventListener("pointermove", move); el.removeEventListener("pointerleave", out); };
  });
  return () => offs.forEach((f) => f());
}

/* ---------- Chef d'orchestre ---------- */
export function Motion() {
  const { lang } = useLang();
  // la hauteur des textes change avec la langue
  useEffect(() => { ScrollTrigger.refresh(); }, [lang]);

  useEffect(() => {
    let alive = true;
    const still = calm();
    const top = document.querySelector(".top");
    const offs = [];

    const ctx = gsap.context(() => {
      ScrollTrigger.create({
        start: 0, end: "max",
        onUpdate: (s) => {
          gsap.set(".prog", { scaleX: s.progress });
          const y = s.scroll();
          top.classList.toggle("scrolled", y > 40);
          if (!still) top.classList.toggle("hide", y > 400 && s.direction > 0);
        },
      });
      document.querySelectorAll("[data-count]").forEach((el) => {
        const to = +el.dataset.count, o = { v: 0 };
        if (still) { el.textContent = to; return; }
        intro.then(() => alive && gsap.to(o, { v: to, duration: 1.6, delay: 0.6, ease: "power2.out", onUpdate: () => (el.textContent = Math.round(o.v)) }));
      });
      if (still) return;

      const tl = gsap.timeline({ paused: true, defaults: { ease: "power3.out" } })
        .from(".top", { y: -30, opacity: 0, duration: 0.6 })
        .from(".intro > *:not(h1)", { y: 36, opacity: 0, stagger: 0.1, duration: 0.8 }, 0.2)
        .fromTo(".photo", { clipPath: "inset(100% 0% 0% 0%)" }, { clipPath: "inset(0% 0% 0% 0%)", duration: 1.1, ease: "power4.inOut", clearProps: "clipPath" }, 0)
        .from(".photo-back", { scaleY: 0, transformOrigin: "bottom", duration: 1, ease: "power4.inOut" }, 0.15)
        .from(".float", { scale: 0, duration: 0.6, ease: "back.out(2)", stagger: 0.08 }, 0.8);
      intro.then(() => alive && tl.play());

      gsap.to(".float", { y: "+=12", duration: 2.4, ease: "sine.inOut", repeat: -1, yoyo: true, stagger: 0.4 });
      gsap.to(".photo-wrap", { yPercent: 10, ease: "none", scrollTrigger: { trigger: ".hero", start: "top top", end: "bottom top", scrub: true } });

      gsap.set("[data-reveal]", { opacity: 0 });
      ScrollTrigger.batch("[data-reveal]", {
        start: "top 90%", once: true,
        onEnter: (els) => gsap.fromTo(els, { y: 44, opacity: 0, transition: "none" }, { y: 0, opacity: 1, duration: 0.9, stagger: 0.1, ease: "power3.out", clearProps: "transform,opacity,transition" }),
      });
    });

    if (!still) {
      const lenis = new Lenis({ anchors: true });
      lenis.on("scroll", ScrollTrigger.update);
      const tick = (t) => lenis.raf(t * 1000);
      gsap.ticker.add(tick);
      gsap.ticker.lagSmoothing(0);
      offs.push(() => { gsap.ticker.remove(tick); lenis.destroy(); }, cursor(), magnets());
    }
    return () => { alive = false; offs.forEach((f) => f()); ctx.revert(); };
  }, []);

  return (
    <>
      <span className="prog" aria-hidden="true" />
      <span className="cur" aria-hidden="true"><b>↗</b></span>
    </>
  );
}
