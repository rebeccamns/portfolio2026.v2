import Link from "next/link";
import { notFound } from "next/navigation";
import { projects } from "@/data/projects";
import Reveal from "@/components/Reveal";
import ProjectVideo from "@/components/ProjectVideo";

const highlight = (text, type) => text.split("**").map((part, index) => index % 2
  ? type === "pain"
    ? <mark className="cs-hl cs-hl--pain" key={index}>{part}</mark>
    : <strong className={`cs-hl cs-hl--${type}`} key={index}>{part}</strong>
  : part);

const solvesLabel = (numbers) => {
  if (!numbers?.length) return null;
  const formatted = numbers.map((number) => String(number).padStart(2, "0"));
  const list = formatted.length > 1 ? `${formatted.slice(0, -1).join(", ")} and ${formatted.at(-1)}` : formatted[0];
  return `Solves pain point${formatted.length > 1 ? "s" : ""} ${list}`;
};

export const generateStaticParams = () => projects.map((p) => ({ slug: p.slug }));
export async function generateMetadata({ params }) {
  const { slug } = await params;
  const p = projects.find((x) => x.slug === slug);
  return { title: p ? `${p.title} — Rebecca Mansjhur` : "Work" };
}

export default async function Case({ params }) {
  const { slug } = await params;
  const i = projects.findIndex((x) => x.slug === slug);
  if (i < 0) notFound();
  const p = projects[i];
  const next = projects[(i + 1) % projects.length];
  let section = 0;
  const nextSection = () => String(++section).padStart(2, "0");
  const isNewCaseStudy = Boolean(p.painPoints);

  return (
    <article className="case-study">
      <div className="cs-topbar container-editorial">
        <Link href="/" className="cs-back"><span className="cs-back-arrow" aria-hidden="true">←</span> Index</Link>
        <span className="cs-topbar-note">Rebecca Mansjhur&nbsp; / &nbsp;Selected work</span>
      </div>
      <header className="cs-hero container-editorial">
        <div className="cs-hero-head">
          <Reveal className="cs-hero-copy">
            <p className="cs-eyebrow"><span>{String(i + 1).padStart(2, "0")}</span> / Case study · {p.year}</p>
            <h1 className="cs-title">{p.title}</h1>
            <p className="cs-overview">{p.overview}</p>
            {isNewCaseStudy && p.owned && <p className="cs-owned"><span>What I owned</span>{p.owned}</p>}
          </Reveal>
          <Reveal delay={100} className="cs-hero-aside">
            <dl className="cs-meta-strip">
              <div><dt>Client</dt><dd>{p.company}</dd></div>
              <div><dt>Role</dt><dd>{p.role}</dd></div>
              {p.team && <div><dt>Team</dt><dd>{p.team}</dd></div>}
              {p.duration && <div><dt>Duration</dt><dd>{p.duration}</dd></div>}
              {p.status && <div><dt>Status</dt><dd>{p.status}</dd></div>}
            </dl>
            <div className="cs-tags" aria-label="Project disciplines">{p.tags.map((t) => <span key={t} className="cs-tag">{t}</span>)}</div>
          </Reveal>
        </div>
        <Reveal delay={150} className="cs-cover-wrap">
          <figure className="cs-cover-figure">
            {p.video ? <ProjectVideo className="cs-cover" src={p.video} poster={p.image} autoPlay controls muted loop playsInline preload="metadata" aria-label={`${p.title} project video`} /> : <img className="cs-cover" src={p.image} alt={`${p.title} project presentation`} />}
            <figcaption><span>Cover</span><span>{String(i + 1).padStart(2, "0")} — {p.year}</span></figcaption>
          </figure>
        </Reveal>
      </header>

      {isNewCaseStudy && p.evidence && <div className="container-editorial cs-evidence-wrap"><div className="stats cs-evidence">{p.evidence.map((item) => <Reveal key={item.label} className="stat"><b>{item.value}</b><span className="cs-support">{item.label}</span></Reveal>)}</div></div>}

      {isNewCaseStudy ? <>
        <section className="cs-section cs-content-section container-editorial">
          <Reveal className="cs-content-header"><p className="cs-section-index">{nextSection()} <span>/</span> Problem and solution</p></Reveal>
          <div className="cs-case-content">
            <div className="cs-lead-grid">
              <Reveal><h2 className="cs-section-heading">Problem</h2><p className="cs-section-lead">{p.problem}</p></Reveal>
              <Reveal delay={60}><h2 className="cs-section-heading">Solution</h2><p className="cs-section-lead">{p.solution}</p></Reveal>
            </div>
            {p.painPoints && <div className="cs-pair-list">
              <div className="cs-pair-head" aria-hidden="true"><span>Pain point</span><span>Solution</span></div>
              {p.painPoints.map((point, idx) => <Reveal key={point.title} delay={idx * 60}>
                <div className="cs-pair">
                  <article className="cs-pair-cell cs-pair-cell--left">
                    <span className="cs-pair-number">{String(idx + 1).padStart(2, "0")}</span>
                    <h3 className="cs-hook cs-hook--sm">{point.title}</h3>
                    <p className="cs-support">{highlight(point.body, "pain")}</p>
                  </article>
                  <span className="cs-pair-arrow" aria-hidden="true"></span>
                  <article className="cs-pair-cell cs-pair-cell--right">
                    <span className="cs-pair-number">{String(idx + 1).padStart(2, "0")}</span>
                    <p className="cs-hook cs-hook--sm">{highlight(point.fix, "fix")}</p>
                  </article>
                </div>
              </Reveal>)}
            </div>}
          </div>
        </section>

        {p.features && <section className="cs-section cs-content-section container-editorial">
          <Reveal className="cs-content-header"><p className="cs-section-index">{nextSection()} <span>/</span> Features</p></Reveal>
          <div className="cs-case-content">
            <Reveal><h2 className="cs-section-heading">Features</h2></Reveal>
            <div className="cs-feature-grid">
              {p.features.map((feature, idx) => <Reveal key={feature.title} delay={idx * 50}><article className="cs-feature">{solvesLabel(feature.solves) && <span className="cs-feature-solves">{solvesLabel(feature.solves)}</span>}<h3 className="cs-hook cs-hook--sm">{feature.title}</h3><p className="cs-support">{feature.body}</p></article></Reveal>)}
            </div>
          </div>
        </section>}

        {p.screens && <section className="cs-section cs-content-section container-editorial">
          <Reveal className="cs-content-header"><p className="cs-section-index">{nextSection()} <span>/</span> Screens</p></Reveal>
          <div className="cs-case-content"><Reveal><h2 className="cs-section-heading">Screens</h2></Reveal><div className="cs-screen-grid">{p.screens.map((screen, idx) => <Reveal key={screen.src} delay={idx * 60}><figure className="cs-screen"><img src={screen.src} alt={screen.alt} loading="lazy" /><figcaption>{screen.caption}</figcaption></figure></Reveal>)}</div></div>
        </section>}

        {p.decisions && <section className="cs-section cs-content-section container-editorial">
          <Reveal className="cs-content-header"><p className="cs-section-index">{nextSection()} <span>/</span> Design decisions</p></Reveal>
          <div className="cs-case-content"><Reveal><h2 className="cs-section-heading">Design decisions</h2></Reveal><div className="cs-decisions">{p.decisions.map((decision, idx) => <Reveal key={decision.label} delay={idx * 60}><div className="cs-decision"><span className="cs-decision-num">{String(idx + 1).padStart(2, "0")}</span><div><h3 className="cs-decision-label cs-hook cs-hook--sm">{decision.label}</h3><p className="cs-decision-desc cs-support">{decision.description}</p>{decision.tradeoff && <p className="cs-tradeoff cs-support"><span>What I gave up</span>{decision.tradeoff}</p>}</div></div></Reveal>)}</div></div>
        </section>}

        {p.iteration && <section className="cs-section cs-content-section container-editorial">
          <Reveal className="cs-content-header"><p className="cs-section-index">{nextSection()} <span>/</span> Iteration</p></Reveal>
          <div className="cs-case-content">
            <Reveal>
              <h2 className="cs-section-heading">Iteration</h2>
              <p className="cs-hook">{p.iteration.hook}</p>
            </Reveal>

            <div className="cs-pair-list">
              <Reveal>
                <div className="cs-pair">
                  <article className="cs-pair-cell cs-pair-cell--left">
                    <span className="cs-pair-cell-label">Before</span>
                    <p className="cs-hook cs-hook--sm">{p.iteration.beforeShort}</p>
                  </article>
                  <span className="cs-pair-arrow" aria-hidden="true"></span>
                  <article className="cs-pair-cell cs-pair-cell--right">
                    <span className="cs-pair-cell-label">After</span>
                    <p className="cs-hook cs-hook--sm">{p.iteration.afterShort}</p>
                  </article>
                </div>
              </Reveal>
            </div>

            <div className="cs-pair-list">
              <Reveal>
                <div className="cs-pair">
                  <article className="cs-pair-cell cs-pair-cell--left">
                    <span className="cs-pair-cell-label">The risk</span>
                    <p className="cs-hook cs-hook--sm">{p.iteration.riskShort}</p>
                  </article>
                  <span className="cs-pair-arrow" aria-hidden="true"></span>
                  <article className="cs-pair-cell cs-pair-cell--right">
                    <span className="cs-pair-cell-label">The safeguard</span>
                    <p className="cs-hook cs-hook--sm">{p.iteration.safeguardShort}</p>
                  </article>
                </div>
              </Reveal>
            </div>

            <div className="cs-screen-grid cs-screen-grid--iteration">
              {p.iteration.screens.slice(0, 2).map((screen, idx) => <Reveal key={screen.src} delay={idx * 60}>
                <figure className={`cs-screen cs-iteration-screen cs-iteration-screen--${idx === 0 ? "before" : "after"}`}>
                  <span className="cs-iteration-screen-label">{idx === 0 ? "Before" : "After"}</span>
                  <div className="cs-iteration-screen-frame"><img src={screen.src} alt={screen.alt} loading="lazy" /></div>
                  <figcaption className="cs-support">{screen.caption}</figcaption>
                </figure>
              </Reveal>)}
              <Reveal className="cs-iteration-safeguard">
                <figure className="cs-screen cs-iteration-screen cs-iteration-screen--safeguard">
                  <span className="cs-iteration-screen-label">The safeguard</span>
                  <div className="cs-iteration-screen-frame"><img src={p.iteration.screens[2].src} alt={p.iteration.screens[2].alt} loading="lazy" /></div>
                  <figcaption className="cs-support">{p.iteration.screens[2].caption}</figcaption>
                </figure>
              </Reveal>
              <div className="cs-iteration-button-column">
                <h3 className="cs-iteration-screen-label">Why the buttons look this way</h3>
                <div className="cs-iteration-buttons">
                  {p.iteration.buttons.map((button, idx) => <Reveal key={button.label}>
                    <article className={`cs-iteration-button cs-iteration-button--${idx === 0 ? "safe" : "change"}`}>
                      <span className="cs-iteration-button-dot" aria-hidden="true"></span>
                      <h3 className="cs-hook cs-hook--sm">{button.label}</h3>
                      <p className="cs-support">{button.reason}</p>
                    </article>
                  </Reveal>)}
                </div>
              </div>
            </div>


            <div className="cs-iteration-support">
              <div className="cs-iteration-feedback-divider" />
              <div><h3>Feedback</h3><p className="cs-support">{p.iteration.feedback}</p></div>
              <div><h3>The problem</h3><p className="cs-support">{p.iteration.problem}</p></div>
              <div><h3>What I proposed</h3><p className="cs-support">{p.iteration.change}</p></div>
              <div><h3>The risk</h3><p className="cs-support">{p.iteration.risk}</p></div>
              <div><h3>Safeguard in detail</h3><p className="cs-support">{p.iteration.safeguard}</p></div>
              <div><h3>Tradeoff</h3><p className="cs-support">{p.iteration.tradeoff}</p></div>
            </div>
          </div>
        </section>}
        {p.feedbackLoops && <section className="cs-section cs-content-section container-editorial">
          <Reveal className="cs-content-header"><p className="cs-section-index">{nextSection()} <span>/</span> {p.iteration ? "More feedback that changed the design" : "Feedback that changed the design"}</p></Reveal>
          <div className="cs-case-content">
            <Reveal><h2 className="cs-section-heading">{p.iteration ? "More feedback that changed the design" : "Feedback that changed the design"}</h2></Reveal>
            {p.feedbackLoops.map((item, idx) => <div className="cs-feedback-loop" key={item.source}>
              <Reveal><h3 className="cs-hook cs-feedback-hook">{item.hook}</h3></Reveal>
              <Reveal delay={idx * 60}>
                <div className="cs-pair cs-pair--soft">
                  <article className="cs-pair-cell cs-pair-cell--left">
                    <span className="cs-feature-solves">Feedback</span>
                    <span className="cs-feedback-source">{item.source}</span>
                    <p className="cs-support">{item.feedback}</p>
                  </article>
                  <span className="cs-pair-arrow" aria-hidden="true"></span>
                  <article className="cs-pair-cell cs-pair-cell--right">
                    <span className="cs-feature-solves">What I changed</span>
                    <p className="cs-support">{item.change}</p>
                  </article>
                </div>
              </Reveal>
              {item.doubt && <p className="cs-tradeoff cs-support"><span>My doubt</span>{item.doubt}</p>}
              {item.tradeoff && <p className="cs-tradeoff cs-support"><span>What I gave up</span>{item.tradeoff}</p>}
              {item.screen && <figure className="cs-screen cs-feedback-screen"><img src={item.screen.src} alt={item.screen.alt} loading="lazy" /><figcaption>{item.screen.caption}</figcaption></figure>}
            </div>)}
          </div>
        </section>}

        {p.challenges && <section className="cs-section cs-content-section container-editorial">
          <Reveal className="cs-content-header"><p className="cs-section-index">{nextSection()} <span>/</span> Challenges</p></Reveal>
          <div className="cs-case-content">
            <Reveal><h2 className="cs-section-heading">Challenges</h2></Reveal>
            <div className="cs-pair-list">
              <div className="cs-pair-head" aria-hidden="true"><span>Challenge</span><span>How I handled it</span></div>
              {p.challenges.map((item, idx) => <Reveal key={item.challenge} delay={idx * 60}>
                <div className="cs-pair cs-pair--soft">
                  <article className="cs-pair-cell cs-pair-cell--left"><span className="cs-pair-number">{String(idx + 1).padStart(2, "0")}</span><p className="cs-hook cs-hook--sm">{item.challenge}</p></article>
                  <span className="cs-pair-arrow" aria-hidden="true"></span>
                  <article className="cs-pair-cell cs-pair-cell--right"><span className="cs-pair-number">{String(idx + 1).padStart(2, "0")}</span><p className="cs-support">{item.response}</p></article>
                </div>
              </Reveal>)}
            </div>
          </div>
        </section>}

        <section className="cs-section cs-content-section container-editorial">
          <Reveal className="cs-content-header"><p className="cs-section-index">{nextSection()} <span>/</span> My role</p></Reveal>
          <div className="cs-case-content">
            <Reveal><h2 className="cs-section-heading">My role</h2><ol className="cs-role-list">{p.myRole?.map((item) => <li key={item}>{item}</li>)}</ol></Reveal>
            {p.collaboration && <div className="cs-subsection"><h3 className="cs-subsection-heading">How we worked</h3><div className="cs-collaboration-grid">{p.collaboration.map((item, idx) => <Reveal key={item.title} delay={idx * 60}><div className="cs-collaboration-item"><h4>{item.title}</h4><p>{item.body}</p></div></Reveal>)}</div></div>}
          </div>
        </section>

        <section className="cs-section cs-content-section container-editorial">
          <Reveal className="cs-content-header"><p className="cs-section-index">{nextSection()} <span>/</span> Outcome</p></Reveal>
          <div className="cs-case-content"><Reveal><h2 className="cs-section-heading">Outcome</h2><p className="cs-section-lead">{p.outcome}</p></Reveal>{p.reflection && <div className="cs-subsection"><Reveal><h2 className="cs-section-heading">Reflection</h2><p className="cs-reflection-body">{p.reflection}</p></Reveal></div>}</div>
        </section>      </> : <>
        <section className="cs-section cs-story container-editorial" aria-label="Project story">
          <p className="cs-section-index">{nextSection()} <span>/</span> Project story</p>
          <div className="cs-story-grid"><Reveal className="cs-story-item"><h2 className="cs-story-heading">Problem</h2><p className="cs-story-body">{p.problem}</p></Reveal><Reveal className="cs-story-item" delay={90}><h2 className="cs-story-heading">Approach</h2><p className="cs-story-body">{p.approach}</p></Reveal><Reveal className="cs-story-item cs-story-item--outcome" delay={160}><span className="cs-outcome-mark" aria-hidden="true">↗</span><div><h2 className="cs-story-heading">Outcome</h2><p className="cs-story-body">{p.outcome}</p></div></Reveal></div>
        </section>
        {p.designThinking && <section className="cs-dt-section"><div className="container-editorial"><Reveal><p className="cs-section-index">{nextSection()} <span>/</span> Process</p><h2 className="cs-section-title">My process</h2></Reveal><div className="cs-dt-steps">{p.designThinking.map((step, idx) => <Reveal key={step.stage} delay={idx * 80}><div className="cs-dt-step"><div className="cs-dt-step-index"><span className="cs-dt-stage">{step.stage}</span></div><div className="cs-dt-step-content"><h3 className="cs-dt-title">{step.title}</h3><p className="cs-dt-body">{step.body}</p></div></div></Reveal>)}</div></div></section>}
        {p.keyDecisions && p.keyDecisions.length > 0 && <section className="cs-section cs-decisions-section container-editorial"><Reveal><p className="cs-section-index">{nextSection()} <span>/</span> Design decisions</p><h2 className="cs-section-title">Design decisions</h2></Reveal><div className="cs-decisions">{p.keyDecisions.map((decision, idx) => <Reveal key={idx} delay={idx * 80}><div className="cs-decision"><span className="cs-decision-num">{String(idx + 1).padStart(2, "0")}</span><div><h3 className="cs-decision-label cs-hook cs-hook--sm">{decision.label}</h3><p className="cs-decision-desc cs-support">{decision.description}</p></div></div></Reveal>)}</div></section>}
        {p.reflection && <section className="cs-section cs-reflection-section container-editorial"><Reveal><div className="cs-reflection"><div><p className="cs-section-index">{nextSection()} <span>/</span> Reflection</p><h2 className="cs-reflection-heading">Reflection</h2><p className="cs-reflection-body">{p.reflection}</p></div><span className="cs-reflection-number" aria-hidden="true">{String(section).padStart(2, "0")}</span></div></Reveal></section>}
      </>}

      <div className="container-editorial"><Reveal><Link href={`/work/${next.slug}`} className="cs-next"><span className="cs-next-label">Next project <span aria-hidden="true">↗</span></span><span className="cs-next-title">{next.title}</span><span className="cs-next-meta">{next.company} · {next.year}</span></Link></Reveal></div>
    </article>
  );
}
