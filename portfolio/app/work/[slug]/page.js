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

  return (
    <article className="case-study">
      <div className="cs-topbar container-editorial">
        <Link href="/" className="cs-back">
          <span className="cs-back-arrow" aria-hidden="true">←</span> Index
        </Link>
        <span className="cs-topbar-note">Rebecca Mansjhur&nbsp; / &nbsp;Selected work</span>
      </div>

      <header className="cs-hero container-editorial">
        <div className="cs-hero-head">
          <Reveal className="cs-hero-copy">
            <p className="cs-eyebrow"><span>{String(i + 1).padStart(2, "0")}</span> / Project study · {p.year}</p>
            <h1 className="cs-title">{p.title}</h1>
            <p className="cs-overview">{p.overview}</p>
          </Reveal>

          <Reveal delay={100} className="cs-hero-aside">
            <dl className="cs-meta-strip">
              <div><dt>Client</dt><dd>{p.company}</dd></div>
              <div><dt>Contribution</dt><dd>{p.role}</dd></div>
              {p.duration && <div><dt>Duration</dt><dd>{p.duration}</dd></div>}
            </dl>
            <div className="cs-tags" aria-label="Project disciplines">
              {p.tags.map((t) => <span key={t} className="cs-tag">{t}</span>)}
            </div>
          </Reveal>
        </div>

        <Reveal delay={150} className="cs-cover-wrap">
          <figure className="cs-cover-figure">
            {p.video ? (
              <video className="cs-cover" src={p.video} poster={p.image} controls playsInline preload="metadata" aria-label={`${p.title} project video`} />
            ) : (
              <img className="cs-cover" src={p.image} alt={`${p.title} project presentation`} />
            )}
            <figcaption><span>Project archive</span><span>{String(i + 1).padStart(2, "0")} — {p.year}</span></figcaption>
          </figure>
        </Reveal>
      </header>

      <section className="cs-section cs-story container-editorial" aria-label="Project story">
        <p className="cs-section-index">01 <span>/</span> The brief</p>
        <div className="cs-story-grid">
          <Reveal className="cs-story-item">
            <h2 className="cs-story-heading">The tension</h2>
            <p className="cs-story-body">{p.problem}</p>
          </Reveal>
          <Reveal className="cs-story-item" delay={90}>
            <h2 className="cs-story-heading">The response</h2>
            <p className="cs-story-body">{p.approach}</p>
          </Reveal>
          <Reveal className="cs-story-item cs-story-item--outcome" delay={160}>
            <span className="cs-outcome-mark" aria-hidden="true">↗</span>
            <div>
              <h2 className="cs-story-heading">In practice</h2>
              <p className="cs-story-body">{p.outcome}</p>
            </div>
          </Reveal>
        </div>
      </section>

      {p.designThinking && (
        <section className="cs-dt-section">
          <div className="container-editorial">
            <Reveal>
              <p className="cs-section-index">02 <span>/</span> Method</p>
              <h2 className="cs-section-title">An iterative<br /><em>practice.</em></h2>
              <p className="cs-section-sub">Not a straight line: each design decision shifted with what I learned about people, workflows, and implementation.</p>
            </Reveal>

            <div className="cs-dt-steps">
              {p.designThinking.map((step, idx) => (
                <Reveal key={step.stage} delay={idx * 80}>
                  <div className="cs-dt-step">
                    <div className="cs-dt-step-index">
                      <span className="cs-dt-stage">{step.stage}</span>
                    </div>
                    <div className="cs-dt-step-content">
                      <h3 className="cs-dt-title">{step.title}</h3>
                      <p className="cs-dt-body">{step.body}</p>
                    </div>
                  </div>
                </Reveal>
              ))}
            </div>
          </div>
        </section>
      )}

      {p.keyDecisions && p.keyDecisions.length > 0 && (
        <section className="cs-section cs-decisions-section container-editorial">
          <Reveal>
            <p className="cs-section-index">03 <span>/</span> Selected decisions</p>
            <h2 className="cs-section-title">Small choices,<br /><em>lasting shape.</em></h2>
          </Reveal>
          <div className="cs-decisions">
            {p.keyDecisions.map((d, idx) => (
              <Reveal key={idx} delay={idx * 80}>
                <div className="cs-decision">
                  <span className="cs-decision-num">{String(idx + 1).padStart(2, "0")}</span>
                  <div>
                    <h4 className="cs-decision-label">{d.label}</h4>
                    <p className="cs-decision-desc">{d.description}</p>
                  </div>
                </div>
              </Reveal>
            ))}
          </div>
        </section>
      )}

      {p.reflection && (
        <section className="cs-section cs-reflection-section container-editorial">
          <Reveal>
            <div className="cs-reflection">
              <div>
                <p className="cs-section-index">04 <span>/</span> Afterthought</p>
                <h2 className="cs-reflection-heading">What stayed<br /><em>with me.</em></h2>
                <p className="cs-reflection-body">{p.reflection}</p>
              </div>
              <span className="cs-reflection-number" aria-hidden="true">04</span>
            </div>
          </Reveal>
        </section>
      )}

      <div className="container-editorial">
        <Reveal>
          <Link href={`/work/${next.slug}`} className="cs-next">
            <span className="cs-next-label">Continue reading <span aria-hidden="true">↗</span></span>
            <span className="cs-next-title">{next.title}</span>
            <span className="cs-next-meta">{next.company} · {next.year}</span>
          </Link>
        </Reveal>
      </div>
    </article>
  );
}
