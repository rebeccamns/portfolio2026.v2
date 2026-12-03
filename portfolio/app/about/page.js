import { profile as p } from "@/data/profile";
import Reveal from "@/components/Reveal";
export const metadata = { title: "About — Rebecca Mansjhur" };
export default function About() {
  return (
    <div className="container-editorial about-page">
      <header className="about-hero">
        <p className="cs-eyebrow"><span>01</span> / About</p>
        <h1>About</h1>
      </header>

      <section className="about-section">
        <Reveal className="about-section-label"><p className="cs-section-index">02 <span>/</span> Introduction</p></Reveal>
        <div className="about-section-content prose">
          <Reveal>
            <p className="about-hook">I’m a software engineering student and <strong>product designer</strong>. I overthink, so <strong>users don't have to</strong>.</p>
          </Reveal>
          <Reveal delay={80}>
            <p className="about-support">All my experience in <strong>design thinking</strong> leads me not just to <strong>solve problems</strong>, but to think through every possible way to make <strong>users comfortable</strong>.</p>
          </Reveal>
        </div>
      </section>

      <div className="about-evidence stats">{[["3","OPPO products designed"],["2","Of them built in frontend"],["2","Internships"],["2","Research papers"]].map(([n,l])=>(<Reveal key={l} className="stat"><b>{n}</b><span>{l}</span></Reveal>))}</div>

      <section className="about-section about-skills-section">
        <Reveal className="about-section-label"><p className="cs-section-index">03 <span>/</span> Skills</p></Reveal>
        <div className="about-section-content skills">
          {Object.entries(p.skills).map(([g, list], idx) => (
            <Reveal key={g} delay={idx * 60} className="skill-group">
              <h4>{g}</h4>
              <div className="tags">{list.map((s) => <span key={s}>{s}</span>)}</div>
            </Reveal>
          ))}
        </div>
      </section>
    </div>
  );
}
