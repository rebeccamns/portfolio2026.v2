import { profile as p } from "@/data/profile";
import Reveal from "@/components/Reveal";
export const metadata = { title: "About — Rebecca Mansjhur" };
export default function About() {
  return (
    <div className="container page">
      <h1>About</h1>
      <div className="prose">{p.intro.slice(0, 2).map((t, i) => <Reveal key={i} delay={i * 80}><p>{t}</p></Reveal>)}</div>
      <div className="stats">{[["3","OPPO products designed"],["2","Of them built in frontend"],["2","Internships"],["2","Research papers"]].map(([n,l])=>(<Reveal key={l} className="stat"><b>{n}</b><span>{l}</span></Reveal>))}</div>
      <h3 className="section-label">Skills</h3>
      <div className="skills">{Object.entries(p.skills).map(([g, list]) => (
        <Reveal key={g} className="skill-group"><h4>{g}</h4><div className="tags">{list.map((s) => <span key={s}>{s}</span>)}</div></Reveal>))}</div>
    </div>
  );
}
