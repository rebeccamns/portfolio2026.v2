import { profile as p } from "@/data/profile";
import Reveal from "@/components/Reveal";
export const metadata = { title: "Resume — Rebecca Mansjhur" };
export default function Resume() {
  return (
    <div className="container page">
      <div className="page-head"><h1>Resume</h1><a className="pill-btn" href={p.resumeUrl} target="_blank" rel="noopener noreferrer">Download PDF ↗</a></div>
      <h3 className="section-label">Experience</h3>
      {p.experience.map((e) => (
        <Reveal key={e.org} className="row"><div className="when">{e.period}</div>
          <div><h4>{e.role}</h4><div className="org">{e.org}</div><ul>{e.points.map((x) => <li key={x}>{x}</li>)}</ul></div></Reveal>))}
      <h3 className="section-label">Education</h3>
      <Reveal className="row"><div className="when">{p.education.period}</div><div><h4>{p.education.school}</h4><div className="org">{p.education.degree}</div>
        <ul>{p.extras.map((x) => <li key={x}>{x}</li>)}</ul></div></Reveal>
    </div>
  );
}
