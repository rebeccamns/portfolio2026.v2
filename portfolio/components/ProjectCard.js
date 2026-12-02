"use client";
import Link from "next/link";
import Reveal from "./Reveal";
import ProjectVideo from "./ProjectVideo";
const bold = (s) => s.split("**").map((t, i) => (i % 2 ? <strong key={i}>{t}</strong> : t));
export default function ProjectCard({ p, i }) {
  return (
    <Reveal className={`work-row${p.slug === "return-china" ? " work-row--manufacturing" : ""}`}>
      <Link href={`/work/${p.slug}`} className="work-img" aria-label={p.title}>
        <div className="par">
          {p.video ? (
            <ProjectVideo src={p.video} poster={p.image} autoPlay muted loop playsInline observeVisibility preload="metadata" aria-label={`${p.title} preview`} />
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
        <Link href={`/work/${p.slug}`} className="unpack">Read the case study <i>{"→"}</i></Link>
      </div>
    </Reveal>
  );
}