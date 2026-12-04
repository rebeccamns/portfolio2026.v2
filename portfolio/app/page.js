import { projects } from "@/data/projects";
import { profile } from "@/data/profile";
import ProjectCard from "@/components/ProjectCard";
import Clock from "@/components/Clock";
export default function Home() {
  return (
    <div className="container">
      <header className="hero">
        <div>
          <h1><span className="line"><span>Hi, I’m</span></span><span className="line"><span style={{ animationDelay: ".05s" }}>{profile.name.split(" ")[0]}</span></span></h1>
          <p className="fade-late">{profile.tagline}</p>
          <div className="hero-line-wrap fade-late">
            <div className="hero-company-logos" aria-label="Companies">
              <img className="hero-company-logo" src="/images/oppo-logo.png" alt="OPPO" />
              <img className="hero-company-logo" src="/images/sau-logo.png" alt="PT Siaga Abdi Utama" />
            </div>
            <p className="hero-line">{profile.heroLine}</p>
          </div>
        </div>
        <div className="hero-meta fade-late"><div><b className="dot" />Open to opportunities</div><div>{profile.location}</div><div><Clock /></div></div>
      </header>
      <h3 className="section-label">My Work <span>{String(projects.length).padStart(2, "0")}</span></h3>
      <div className="work-list">{projects.map((p, i) => <ProjectCard key={p.slug} p={p} i={i} />)}</div>
    </div>
  );
}
