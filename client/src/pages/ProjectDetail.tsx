/** Signal & Structure design reminder: a case study is a readable technical record—only evidence supplied in the portfolio data is shown. */
import { ArrowLeft, ArrowUpRight, CheckCircle2, Globe, Github, Layers3 } from "lucide-react";
import { useEffect } from "react";
import { Link, useParams } from "wouter";
import { SiteFooter, SiteHeader } from "@/components/SiteChrome";
import { projects } from "@/data/portfolio";
import NotFound from "@/pages/NotFound";

export default function ProjectDetail() {
  const params = useParams<{ slug: string }>();
  const project = projects.find((item) => item.slug === params.slug);
  useEffect(() => { if (project) document.title = `${project.title} — Suman Karki`; }, [project]);
  if (!project) return <NotFound />;

  return (
    <div className="portfolio-shell">
      <SiteHeader page="detail" />
      <main className="case-study">
        <div className="case-study__back"><Link href="/projects"><ArrowLeft size={16} /> All projects</Link></div>
        <section className="case-study__hero">
          <div><p className="eyebrow"><span className="signal-dot" /> {project.eyebrow.toUpperCase()}</p><h1>{project.title}</h1><p>{project.description}</p><div className="tag-list">{project.technologies.map((tech) => <span key={tech}>{tech}</span>)}</div><div className="project-actions">{project.liveDemo ? <a className="button button--ghost" href={project.liveDemo} target="_blank" rel="noreferrer"><Globe size={16} /> Live Demo</a> : null}<a className="button button--primary" href={project.github} target="_blank" rel="noreferrer"><Github size={17} /> View on GitHub <ArrowUpRight size={16} /></a></div></div>
          <ProjectHeroVisual project={project} />
        </section>
        <section className="case-study__content">
          <aside className="case-study__rail" aria-label="Case study sections"><span>CASE STUDY</span><a href="#overview">Overview</a>{project.goal && <a href="#goal">Problem / Goal</a>}{project.solution && <a href="#solution">Solution</a>}{project.evidence?.length ? <a href="#evidence">Repository context</a> : null}{project.features?.length ? <a href="#features">Key features</a> : null}<a href="#stack">Technology stack</a>{project.approach && <a href="#approach">Architecture / approach</a>}{project.learned && <a href="#learned">What I learned</a>}</aside>
          <div className="case-study__sections">
            <StudySection id="overview" index="01" title="Overview"><p>{project.description}</p></StudySection>
            {project.goal && <StudySection id="goal" index="02" title="Problem / Goal"><p>{project.goal}</p></StudySection>}
            {project.solution && <StudySection id="solution" index="03" title="Solution"><p>{project.solution}</p></StudySection>}
            {project.evidence?.length ? <StudySection id="evidence" index="04" title="Repository context"><div className="evidence-grid">{project.evidence.map((item) => <article key={item.label}><span>{item.label}</span><p>{item.detail}</p></article>)}</div></StudySection> : null}
            {project.features?.length ? <StudySection id="features" index="04" title="Key features"><ul className="study-feature-list">{project.features.map((item) => <li key={item}><CheckCircle2 size={17} />{item}</li>)}</ul></StudySection> : null}
            <StudySection id="stack" index="05" title="Technology stack"><div className="case-stack">{project.technologies.map((item) => <span key={item}>{item}</span>)}</div></StudySection>
            {project.approach && <StudySection id="approach" index="06" title="Architecture / approach"><div className="approach-card"><Layers3 size={21} /><p>{project.approach}</p></div></StudySection>}
            {project.learned && <StudySection id="learned" index="07" title="What I learned"><p>{project.learned}</p></StudySection>}
            <div className="case-study__github"><div><span>PROJECT LINKS</span><h2>Inspect the work directly.</h2></div><div className="project-actions">{project.liveDemo ? <a href={project.liveDemo} target="_blank" rel="noreferrer" className="button button--ghost"><Globe size={16} /> Live Demo</a> : null}<a href={project.github} target="_blank" rel="noreferrer" className="button button--primary"><Github size={17} /> GitHub <ArrowUpRight size={16} /></a></div></div>
          </div>
        </section>
      </main>
      <SiteFooter />
    </div>
  );
}

function StudySection({ id, index, title, children }: { id: string; index: string; title: string; children: React.ReactNode }) {
  return <section className="study-section" id={id}><span>{index}</span><div><h2>{title}</h2>{children}</div></section>;
}

function ProjectHeroVisual({ project }: { project: (typeof projects)[number] }) {
  if (project.image) return <div className="case-study__visual"><img src={project.image} alt={`Abstract project visual for ${project.title}`} /><div className="case-visual-schematic" aria-hidden="true"><span>INPUT</span><i /><b>PROCESS</b><i /><span>OUTPUT</span></div></div>;
  const artifact = project.category === "NLP"
    ? ["REVIEW TEXT", "NLP PIPELINE", "POLARITY"]
    : project.category === "AI / ML" || project.category === "Computer Vision"
      ? ["DATA", "MODEL", "PREDICTION"]
      : ["CLIENT", "API", "DATA"];
  return <div className="case-study__fallback"><span>{project.category}</span><b>{project.title.split(" ").map((word) => word[0]).join("")}</b><i /><div className="case-fallback-artifact" aria-hidden="true"><span>{artifact[0]}</span><i /><strong>{artifact[1]}</strong><i /><span>{artifact[2]}</span></div></div>;
}
