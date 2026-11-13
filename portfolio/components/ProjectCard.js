"use client";
import Link from "next/link";
import { useEffect, useRef } from "react";
import Reveal from "./Reveal";
const bold = (s) => s.split("**").map((t, i) => (i % 2 ? <strong key={i}>{t}</strong> : t));
export default function ProjectCard({ p, i }) {
  const par = useRef(null);
  useEffect(() => {
    if (matchMedia("(prefers-reduced-motion:reduce)").matches) return;
    let raf;
    const f = () => { cancelAnimationFrame(raf); raf = requestAnimationFrame(() => {
      const r = par.current.parentElement.getBoundingClientRect();
      const d = (r.top + r.height / 2 - innerHeight / 2) / innerHeight;
      par.current.style.transform = `translate3d(0,${Math.max(-1, Math.min(1, d)) * -10}px,0)`;
    }); };
    f(); addEventListener("scroll", f, { passive: true });
    return () => { removeEventListener("scroll", f); cancelAnimationFrame(raf); };
  }, []);
  return (
    <Reveal className={`work-row${p.slug === "manufacturing-workflow-system" ? " work-row--manufacturing" : ""}`}>
      <Link href={`/work/${p.slug}`} className="work-img" aria-label={p.title}>
        <div ref={par} className="par">
          {p.video ? (
            <video src={p.video} poster={p.image} autoPlay muted loop playsInline aria-label={`${p.title} preview`} />
          ) : (
            <img src={p.image} alt={p.title} loading="lazy" />
          )}
        </div>
      </Link>
      <div className="work-text">
        <div className="work-meta">
          <span className="idx">{String(i + 1).padStart(2, "0")}</span>
          <div className="work-tags">{p.tags.map((t) => <span key={t}>{t}</span>)}</div>
        </div>
        <h2>{p.title}</h2>
        <p>{bold(p.summary)}</p>
        <Link href={`/work/${p.slug}`} className="unpack">Unpack the thinking behind it <i>→</i></Link>
      </div>
    </Reveal>
  );
}
