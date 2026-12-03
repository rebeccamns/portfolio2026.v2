import Link from "next/link";
import { profile as p } from "@/data/profile";
import Reveal from "@/components/Reveal";

export const metadata = { title: "About — Rebecca Mansjhur" };

const principles = [
  { line: "I confirm the flow before I design.", proof: "On Return China I spent about 40% of the project on requirements. I drew each flow in plain language, so users could check it without technical knowledge.", slug: "return-china" },
  { line: "I design for where the work happens.", proof: "Return China packing and scanning happen on the floor, so I designed those forms for mobile and gave everyone else a desktop view.", slug: "return-china" },
  { line: "I protect people from their own clicks.", proof: "In the Daily Management System, switching a flowchart type deletes the old one. I added a confirmation modal and chose the button colors on purpose.", slug: "daily-management-system" },
  { line: "I listen, then decide.", proof: "The HOD asked for one focus and no scrolling on the leader dashboard. I followed it and made the chart larger to fill the space.", slug: "daily-management-system" }
];

export default function About() {
  return (
    <div className="container-editorial about-page">
      <header className="about-hero">
        <p className="cs-eyebrow"><span>01</span> / About</p>
        <Reveal>
          <h1>I overthink, so users don't have to.</h1>
          <p className="about-support">Junior product designer with a software engineering background. I design the screens, and I build the frontend in Next.js when a project needs it.</p>
          <div className="about-internship">
            <img className="about-oppo-logo about-oppo-logo--hero" src="/images/oppo-logo.png" alt="OPPO" />
            <p className="about-support">UI/UX Developer Intern, 1 July to 4 December 2026</p>
          </div>
          <p className="about-location">Based in Banten, Indonesia.</p>
          <div className="about-actions">
            <Link href="/work" className="pill-btn">See my work</Link>
            <a className="pill-btn pill-btn--outline" href={p.resumeUrl} target="_blank" rel="noopener noreferrer">Resume</a>
          </div>
        </Reveal>
      </header>

      <div className="about-oppo-label">
        <img className="about-oppo-logo about-oppo-logo--label" src="/images/oppo-logo.png" alt="OPPO" />
        <span>What I did there</span>
      </div>
      <div className="about-evidence stats">{[["2", "products in use at OPPO"], ["80+", "people use the Daily Management System"], ["2", "internships as a UI/UX developer"]].map(([n,l]) => <Reveal key={l} className="stat"><b>{n}</b><span>{l}</span></Reveal>)}</div>

      <section className="about-section about-principles-section">
        <Reveal className="about-section-label"><p className="cs-section-index">02 <span>/</span> How I work</p></Reveal>
        <div className="about-section-content">
          <Reveal><h2>How I work</h2></Reveal>
          <div className="about-principles">
            {principles.map((item, idx) => <Reveal key={item.line} delay={idx * 60}>
              <article className="about-principle">
                <h3 className="cs-hook cs-hook--sm">{item.line}</h3>
                <div>
                  <p className="cs-support">{item.proof}</p>
                  <Link href={`/work/${item.slug}`} className="about-case-link">Read the case study</Link>
                </div>
              </article>
            </Reveal>)}
          </div>
        </div>
      </section>

      <section className="about-section about-skills-section">
        <Reveal className="about-section-label"><p className="cs-section-index">03 <span>/</span> Skills</p></Reveal>
        <div className="about-section-content">
          <Reveal><h2 className="cs-hook">{p.skillGroups.headline}</h2><p className="cs-support">{p.skillGroups.support}</p></Reveal>
          <div className="about-skill-groups">
            {p.skillGroups.groups.map((group, idx) => <Reveal key={group.key} className={`about-skill-block-wrap${group.key === "design" ? " about-skill-block-wrap--wide" : ""}`} delay={idx * 60}>
              <article className={`about-skill-block about-skill-block--${group.key}`}>
                <span className="about-skill-tag">{group.tag}</span>
                <h3 className="cs-hook cs-hook--sm">{group.label}</h3>
                <p className="cs-support">{group.proof}</p>
                <div className="tags">{group.skills.map((skill) => <span key={skill}>{skill}</span>)}</div>
                {group.work && <div className="about-skill-work">
                  <h4>Where I used it</h4>
                  <ul>{group.work.map((item) => <li className="cs-support" key={item}>{item}</li>)}</ul>
                </div>}
              </article>
            </Reveal>)}
          </div>
        </div>
      </section>

      <section className="about-closing">
        <Reveal><h2 className="cs-hook">Let's talk.</h2></Reveal>
        <Reveal delay={60} className="about-contact-links">
          <a href={`mailto:${p.email}`}>{p.email}</a>
          <a href={p.links.LinkedIn} target="_blank" rel="noopener noreferrer">LinkedIn</a>
          <a href={p.resumeUrl} target="_blank" rel="noopener noreferrer">Resume</a>
        </Reveal>
      </section>
    </div>
  );
}
