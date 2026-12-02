import Link from "next/link";
import { notFound } from "next/navigation";
import { projects } from "@/data/projects";
import Reveal from "@/components/Reveal";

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
            {p.video ? <video className="cs-cover" src={p.video} poster={p.image} controls playsInline preload="metadata" aria-label={`${p.title} project video`} /> : <img className="cs-cover" src={p.image} alt={`${p.title} project presentation`} />}
            <figcaption><span>Cover</span><span>{String(i + 1).padStart(2, "0")} — {p.year}</span></figcaption>
          </figure>
        </Reveal>
      </header>

      {isNewCaseStudy ? <>
        <section className="cs-section cs-content-section container-editorial">
          <Reveal className="cs-content-header"><p className="cs-section-index">{nextSection()} <span>/</span> Problem</p></Reveal>
          <div className="cs-content">
            <Reveal><h2 className="cs-section-heading">Problem</h2><p className="cs-section-lead">{p.problem}</p></Reveal>
            {p.painPoints && <div className="cs-subsection">
              <h3 className="cs-subsection-heading">Pain points</h3>
              <div className="cs-dt-steps" role="list">{p.painPoints.map((point, idx) => <Reveal key={point.title} delay={idx * 60}><div className="cs-dt-step" role="listitem"><div className="cs-dt-step-index"><span className="cs-dt-stage">{String(idx + 1).padStart(2, "0")}</span></div><div className="cs-dt-step-content"><h4 className="cs-dt-title">{point.title}</h4><p className="cs-dt-body">{point.body}</p></div></div></Reveal>)}</div>
            </div>}
          </div>
        </section>

        <section className="cs-section cs-content-section container-editorial">
          <Reveal className="cs-content-header"><p className="cs-section-index">{nextSection()} <span>/</span> Solution</p></Reveal>
          <div className="cs-content">
            <Reveal><h2 className="cs-section-heading">Solution</h2><p className="cs-section-lead">{p.solution}</p></Reveal>
            {p.features && <div className="cs-subsection">
              <h3 className="cs-subsection-heading">Features</h3>
              <div className="cs-feature-grid">{p.features.map((feature, idx) => <Reveal key={feature.title} delay={idx * 50}><article className="cs-feature"><h4>{feature.title}</h4><p>{feature.body}</p></article></Reveal>)}</div>
            </div>}
          </div>
        </section>

        {p.screens && <section className="cs-section cs-content-section container-editorial">
          <Reveal className="cs-content-header"><p className="cs-section-index">{nextSection()} <span>/</span> Screens</p></Reveal>
          <div className="cs-content"><Reveal><h2 className="cs-section-heading">Screens</h2></Reveal><div className="cs-screen-grid">{p.screens.map((screen, idx) => <Reveal key={screen.src} delay={idx * 60}><figure className="cs-screen"><img src={screen.src} alt={screen.alt} loading="lazy" /><figcaption>{screen.caption}</figcaption></figure></Reveal>)}</div></div>
        </section>}

        <section className="cs-section cs-content-section container-editorial">
          <Reveal className="cs-content-header"><p className="cs-section-index">{nextSection()} <span>/</span> My role</p></Reveal>
          <div className="cs-content">
            <Reveal><h2 className="cs-section-heading">My role</h2><ol className="cs-role-list">{p.myRole?.map((item) => <li key={item}>{item}</li>)}</ol></Reveal>
            {p.collaboration && <div className="cs-subsection"><h3 className="cs-subsection-heading">How we worked</h3><div className="cs-collaboration-grid">{p.collaboration.map((item, idx) => <Reveal key={item.title} delay={idx * 60}><div className="cs-collaboration-item"><h4>{item.title}</h4><p>{item.body}</p></div></Reveal>)}</div></div>}
          </div>
        </section>

        {p.decisions && <section className="cs-section cs-content-section container-editorial">
          <Reveal className="cs-content-header"><p className="cs-section-index">{nextSection()} <span>/</span> Design decisions</p></Reveal>
          <div className="cs-content"><Reveal><h2 className="cs-section-heading">Design decisions</h2></Reveal><div className="cs-decisions">{p.decisions.map((decision, idx) => <Reveal key={decision.label} delay={idx * 60}><div className="cs-decision"><span className="cs-decision-num">{String(idx + 1).padStart(2, "0")}</span><div><h3 className="cs-decision-label">{decision.label}</h3><p className="cs-decision-desc">{decision.description}</p></div></div></Reveal>)}</div></div>
        </section>}

        <section className="cs-section cs-content-section container-editorial">
          <Reveal className="cs-content-header"><p className="cs-section-index">{nextSection()} <span>/</span> Outcome</p></Reveal>
          <div className="cs-content"><Reveal><h2 className="cs-section-heading">Outcome</h2><p className="cs-section-lead">{p.outcome}</p></Reveal>{p.reflection && <div className="cs-subsection"><Reveal><h2 className="cs-section-heading">Reflection</h2><p className="cs-reflection-body">{p.reflection}</p></Reveal></div>}</div>
        </section>
      </> : <>
        <section className="cs-section cs-story container-editorial" aria-label="Project story">
          <p className="cs-section-index">{nextSection()} <span>/</span> Project story</p>
          <div className="cs-story-grid"><Reveal className="cs-story-item"><h2 className="cs-story-heading">Problem</h2><p className="cs-story-body">{p.problem}</p></Reveal><Reveal className="cs-story-item" delay={90}><h2 className="cs-story-heading">Approach</h2><p className="cs-story-body">{p.approach}</p></Reveal><Reveal className="cs-story-item cs-story-item--outcome" delay={160}><span className="cs-outcome-mark" aria-hidden="true">↗</span><div><h2 className="cs-story-heading">Outcome</h2><p className="cs-story-body">{p.outcome}</p></div></Reveal></div>
        </section>
        {p.designThinking && <section className="cs-dt-section"><div className="container-editorial"><Reveal><p className="cs-section-index">{nextSection()} <span>/</span> Process</p><h2 className="cs-section-title">My process</h2></Reveal><div className="cs-dt-steps">{p.designThinking.map((step, idx) => <Reveal key={step.stage} delay={idx * 80}><div className="cs-dt-step"><div className="cs-dt-step-index"><span className="cs-dt-stage">{step.stage}</span></div><div className="cs-dt-step-content"><h3 className="cs-dt-title">{step.title}</h3><p className="cs-dt-body">{step.body}</p></div></div></Reveal>)}</div></div></section>}
        {p.keyDecisions && p.keyDecisions.length > 0 && <section className="cs-section cs-decisions-section container-editorial"><Reveal><p className="cs-section-index">{nextSection()} <span>/</span> Design decisions</p><h2 className="cs-section-title">Design decisions</h2></Reveal><div className="cs-decisions">{p.keyDecisions.map((decision, idx) => <Reveal key={idx} delay={idx * 80}><div className="cs-decision"><span className="cs-decision-num">{String(idx + 1).padStart(2, "0")}</span><div><h3 className="cs-decision-label">{decision.label}</h3><p className="cs-decision-desc">{decision.description}</p></div></div></Reveal>)}</div></section>}
        {p.reflection && <section className="cs-section cs-reflection-section container-editorial"><Reveal><div className="cs-reflection"><div><p className="cs-section-index">{nextSection()} <span>/</span> Reflection</p><h2 className="cs-reflection-heading">Reflection</h2><p className="cs-reflection-body">{p.reflection}</p></div><span className="cs-reflection-number" aria-hidden="true">{String(section).padStart(2, "0")}</span></div></Reveal></section>}
      </>}

      <div className="container-editorial"><Reveal><Link href={`/work/${next.slug}`} className="cs-next"><span className="cs-next-label">Next project <span aria-hidden="true">↗</span></span><span className="cs-next-title">{next.title}</span><span className="cs-next-meta">{next.company} · {next.year}</span></Link></Reveal></div>
    </article>
  );
}
