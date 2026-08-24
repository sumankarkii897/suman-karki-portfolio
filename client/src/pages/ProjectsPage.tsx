/** Signal & Structure design reminder: filtering is a calm project index, with cards behaving like inspectable technical files. */
import { ArrowRight, ArrowUpRight, Globe, Github, Search } from "lucide-react";
import { useEffect, useMemo, useState } from "react";
import { Link } from "wouter";
import { SiteFooter, SiteHeader } from "@/components/SiteChrome";
import { archiveProjects, projects, type ProjectCategory, social } from "@/data/portfolio";

const filters: Array<"All" | ProjectCategory> = ["All", "Backend", "Full-Stack", "AI / ML", "Computer Vision", "NLP", "Frontend"];

export default function ProjectsPage() {
  const [activeFilter, setActiveFilter] = useState<(typeof filters)[number]>("All");
  useEffect(() => { document.title = "Project Archive — Suman Karki"; }, []);
  const visibleProjects = useMemo(() => projects.filter((project) => activeFilter === "All" || project.category === activeFilter), [activeFilter]);

  return (
    <div className="portfolio-shell">
      <SiteHeader page="projects" />
      <main className="archive-page">
        <section className="archive-hero">
          <p className="eyebrow"><span className="signal-dot" /> PROJECT ARCHIVE</p>
          <h1>Work across the stack,<br /><em>organized by intent.</em></h1>
          <p>From Java and Spring Boot systems to full-stack applications and AI/ML explorations. Each project remains linked to its public repository.</p>
          <a href={social.github} target="_blank" rel="noreferrer" className="text-link">Open GitHub profile <ArrowUpRight size={17} /></a>
        </section>

        <section className="archive-controls" aria-label="Project filters">
          <div className="filter-label"><Search size={15} /> Filter by focus</div>
          <div className="filter-list" role="tablist" aria-label="Filter project archive">
            {filters.map((filter) => <button role="tab" aria-selected={activeFilter === filter} className={activeFilter === filter ? "is-active" : ""} onClick={() => setActiveFilter(filter)} key={filter}>{filter}</button>)}
          </div>
        </section>

        <section className="archive-workspace" aria-live="polite">
          <aside className="archive-rail" aria-label="Project archive context"><span>INDEX</span><i /><b>{String(visibleProjects.length).padStart(2, "0")}</b><small>REPOS</small><i /><span>2026</span></aside>
          <div className="archive-grid">
            {visibleProjects.map((project, index) => (
              <article className={`archive-card archive-card--${project.slug} ${index === 0 ? "archive-card--lead" : ""}`} key={project.slug}>
                <div className="archive-card__schematic" aria-hidden="true"><span /><span /><span /><i /></div>
                <div className="archive-card__top"><span>0{index + 1}</span><span>{project.category}</span></div>
                <p className="project-eyebrow">{project.eyebrow}</p>
                <h2>{project.title}</h2>
                <p>{project.description}</p>
                <div className="tag-list">{project.technologies.map((item) => <span key={item}>{item}</span>)}</div>
                <div className="archive-card__actions"><Link href={`/projects/${project.slug}`}>Inspect case file <ArrowRight size={16} /></Link>{project.liveDemo ? <a href={project.liveDemo} target="_blank" rel="noreferrer" aria-label={`Open live demo for ${project.title}`}><Globe size={18} /></a> : null}<a href={project.github} target="_blank" rel="noreferrer" aria-label={`Open ${project.title} on GitHub`}><Github size={18} /></a></div>
              </article>
            ))}
          </div>
        </section>

        <section className="archive-extra">
          <p className="eyebrow">OTHER EXPERIMENTS</p>
          <h2>More work in the GitHub archive.</h2>
          <p>These repository links document additional applications and learning projects. Their descriptions can be expanded after a repository-by-repository review.</p>
          <div className="archive-extra__links">{archiveProjects.map((project) => <a key={project.title} href={project.github} target="_blank" rel="noreferrer">{project.title}<ArrowUpRight size={14} /></a>)}</div>
        </section>
      </main>
      <SiteFooter />
    </div>
  );
}
