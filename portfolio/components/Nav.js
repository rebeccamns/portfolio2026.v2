"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useLayoutEffect, useRef, useState } from "react";
const items = [["Work", "/"], ["About", "/about"], ["Resume", "/resume"], ["Contact", "/contact"]];
export default function Nav() {
  const path = usePathname();
  const [open, setOpen] = useState(false);
  const [pill, setPill] = useState({ x: 0, w: 0, o: 0 });
  const wrap = useRef(null), bar = useRef(null), nav = useRef(null);
  const active = (h) => (h === "/" ? path === "/" || path.startsWith("/work") : path.startsWith(h));
  const place = (el) => el && setPill({ x: el.offsetLeft, w: el.offsetWidth, o: 1 });
  const home = () => { const a = wrap.current?.querySelector(".active"); a ? place(a) : setPill((p) => ({ ...p, o: 0 })); };
  useLayoutEffect(home, [path]);
  useEffect(() => setOpen(false), [path]);
  useEffect(() => {
    const f = () => {
      const h = document.documentElement;
      if (nav.current) nav.current.classList.toggle("scrolled", scrollY > 8);
      if (bar.current) bar.current.style.transform = `scaleX(${h.scrollTop / (h.scrollHeight - h.clientHeight || 1)})`;
    };
    f(); addEventListener("scroll", f, { passive: true }); return () => removeEventListener("scroll", f);
  }, [path]);
  return (
    <nav ref={nav}>
      <div className="nav-container">
        <Link href="/" className="logo">R</Link>
        <button className="nav-toggle" aria-label={open ? "Close menu" : "Open menu"} aria-expanded={open} aria-controls="primary-navigation" onClick={() => setOpen(!open)}>{open ? "Close" : "Menu"}</button>
        <div id="primary-navigation" ref={wrap} className={`nav-links ${open ? "open" : ""}`} onMouseLeave={home}>
          <span className="pill" style={{ transform: `translateX(${pill.x}px)`, width: pill.w, opacity: pill.o }} />
          {items.map(([l, h]) => <Link key={h} href={h} className={active(h) ? "active" : ""} aria-current={active(h) ? "page" : undefined} onMouseEnter={(e) => place(e.currentTarget)}>{l}</Link>)}
        </div>
      </div>
      <div ref={bar} className="progress" />
    </nav>
  );
}
