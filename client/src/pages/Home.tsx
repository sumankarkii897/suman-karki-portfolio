import { FormEvent, useEffect, useState } from "react";
import {
  ArrowRight,
  ArrowUpRight,
  BookOpen,
  BrainCircuit,
  CheckCircle2,
  Database,
  Download,
  Globe,
  Github,
  Layers3,
  Linkedin,
  Loader2,
  Mail,
  Send,
  Server,
  Sparkles,
} from "lucide-react";
import { Link } from "wouter";
import { SiteFooter, SiteHeader } from "@/components/SiteChrome";
import {
  buildFocus,
  education,
  experience,
  personal,
  projects,
  skills,
  social,
} from "@/data/portfolio";
import { trpc } from "@/lib/trpc";

const focusIcons = [Server, Layers3, BrainCircuit];

export default function Home() {
  const [submitStatus, setSubmitStatus] = useState<
    "idle" | "loading" | "success" | "error"
  >("idle");

  const [formError, setFormError] = useState("");

  const contactMutation = trpc.contact.send.useMutation({
    onSuccess: () => {
      setSubmitStatus("success");
      setFormError("");
    },
    onError: (error) => {
      setSubmitStatus("error");
      setFormError(
        error.message ||
          "Could not send the message right now. Please try again later."
      );
    },
  });

  useEffect(() => {
    document.title = "Suman Karki — Full-Stack Developer & AI/ML Enthusiast";
  }, []);

  const handleContactSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();

    const form = event.currentTarget;
    const data = new FormData(form);

    const name = String(data.get("name") || "").trim();
    const email = String(data.get("email") || "").trim();
    const subject = String(data.get("subject") || "").trim();
    const message = String(data.get("message") || "").trim();

    if (
      !name ||
      !email ||
      !subject ||
      !message ||
      !/^\S+@\S+\.\S+$/.test(email)
    ) {
      setFormError("Please complete every field with a valid email address.");
      setSubmitStatus("error");
      return;
    }

    setFormError("");
    setSubmitStatus("loading");

    contactMutation.mutate(
      { name, email, subject, message },
      {
        onSuccess: () => {
          form.reset();
          setSubmitStatus("success");
          setFormError("");
        },
        onError: (error) => {
          setSubmitStatus("error");
          setFormError(
            error.message ||
              "Could not send the message right now. Please try again later."
          );
        },
      }
    );
  };

  const featuredProjects = projects.filter((project) => project.featured);

  const finflow = projects.find((project) => project.slug === "finflow");

  return (
    <div className="portfolio-shell">
      <SiteHeader />

      <main>
        <section className="hero" aria-labelledby="hero-title">
          <div className="hero-grid" aria-hidden="true" />

          <div className="hero__copy reveal reveal--one">
            <p className="eyebrow">
              <span className="signal-dot" />
              {personal.heroLabel}
            </p>

            <h1 id="hero-title">{personal.heroStatement}</h1>

            <p className="hero__intro">{personal.intro}</p>

            <p className="hero__technologies">
              Java <span>·</span> Spring Boot <span>·</span> React{" "}
              <span>·</span> Node.js <span>·</span> Python
            </p>

            <div className="hero__actions">
              <a className="button button--primary" href="#work">
                View my work <ArrowDownMarker />
              </a>

              <a className="button button--ghost" href="#contact">
                Let’s talk <ArrowUpRight size={16} />
              </a>
            </div>

            <div className="social-row" aria-label="Social links">
              <a
                href={social.github}
                target="_blank"
                rel="noreferrer"
              >
                <Github size={16} /> GitHub
              </a>

              <a
                href={social.linkedin}
                target="_blank"
                rel="noreferrer"
              >
                <Linkedin size={16} /> LinkedIn
              </a>

              <a href={`mailto:${social.email}`}>
                <Mail size={16} /> Email
              </a>
            </div>
          </div>

          <div className="hero-visual reveal reveal--two">
            <div
              className="hero-orbit hero-orbit--outer"
              aria-hidden="true"
            />

            <div
              className="hero-orbit hero-orbit--inner"
              aria-hidden="true"
            />

            <div className="hero-visual__frame">
              <img
                src={personal.profileImage}
                alt="Professional placeholder portrait for Suman Karki"
              />
              <div className="portrait-shade" />
            </div>

            <span className="corner-label corner-label--one">
              API / SECURITY / DATA
            </span>

            <span className="corner-label corner-label--two">
              ML / VISION / NLP
            </span>
          </div>
        </section>

        {finflow && (
          <section
            className="section section--current"
            id="current"
            aria-labelledby="current-title"
          >
            <div className="section-marker">
              <span>01</span>
              <i />
            </div>

            <div className="section-heading">
              <p className="eyebrow">FEATURED PROJECT</p>
              <h2 id="current-title">FinFlow — Banking Platform</h2>
            </div>

            <article className="current-project">
              <div className="current-project__visual">
                <img
                  src={finflow.image}
                  alt="Abstract backend systems visual for FinFlow"
                />
                <span className="visual-label">
                  SPRING / REACT / FINTECH
                </span>
              </div>

              <div className="current-project__details">
                <p className="project-eyebrow">{finflow.eyebrow}</p>

                <h3>{finflow.title}</h3>

                <p>{finflow.description}</p>

                <div className="tag-list">
                  {finflow.technologies
                    .slice(0, 6)
                    .map((item) => (
                      <span key={item}>{item}</span>
                    ))}
                </div>

                <div className="project-actions">
                  <Link
                    className="text-link"
                    href={`/projects/${finflow.slug}`}
                  >
                    Explore project <ArrowRight size={17} />
                  </Link>

                  <a
  href={finflow.liveDemo ?? undefined}
  target="_blank"
  rel="noreferrer"
  className="text-link"
>
  <Globe size={17} /> Live Demo
</a>
                </div>
              </div>

              <div className="current-project__features">
                <span>SECURE APPLICATION CONCERNS</span>

                <ul>
                  {finflow.features
                    ?.slice(0, 5)
                    .map((feature) => (
                      <li key={feature}>
                        <CheckCircle2 size={15} />
                        {feature}
                      </li>
                    ))}
                </ul>

                <div className="project-actions">
                  <a
                    href={finflow.github}
                    target="_blank"
                    rel="noreferrer"
                    className="repo-link"
                  >
                    <Github size={16} /> Open repository
                  </a>

                 <a
  href={finflow.liveDemo ?? undefined}
  target="_blank"
  rel="noreferrer"
  className="repo-link"
>
  <Globe size={16} /> Live Demo
</a>
                </div>
              </div>
            </article>
          </section>
        )}

        <section
          className="section build-section"
          aria-labelledby="build-title"
        >
          <div className="section-marker">
            <span>02</span>
            <i />
          </div>

          <div className="section-heading section-heading--split">
            <div>
              <p className="eyebrow">A CLEAR SCOPE</p>
              <h2 id="build-title">What I build</h2>
            </div>

            <p>
              I work across the stack while giving backend architecture a
              clear center of gravity.
            </p>
          </div>

          <div className="build-grid">
            {buildFocus.map((focus, index) => {
              const Icon = focusIcons[index];

              return (
                <article className="build-card" key={focus.title}>
                  <div className="build-card__header">
                    <span>{focus.index}</span>
                    <Icon size={22} />
                  </div>

                  <p className="build-card__verb">{focus.title}</p>

                  <h3>{focus.label}</h3>

                  <p>{focus.description}</p>

                  <div className="tag-list tag-list--muted">
                    {focus.technologies.map((item) => (
                      <span key={item}>{item}</span>
                    ))}
                  </div>
                </article>
              );
            })}
          </div>
        </section>

        <section
          className="section work-section"
          id="work"
          aria-labelledby="work-title"
        >
          <div className="section-marker">
            <span>03</span>
            <i />
          </div>

          <div className="section-heading section-heading--split">
            <div>
              <p className="eyebrow">SELECTED WORK</p>
              <h2 id="work-title">
                Projects built to be inspected.
              </h2>
            </div>

            <Link href="/projects" className="text-link">
              View all projects <ArrowRight size={17} />
            </Link>
          </div>

          <div className="project-stack">
            {featuredProjects.map((project, index) => (
              <article
                className={`featured-project featured-project--${index + 1}`}
                key={project.slug}
              >
                <div className="featured-project__number">
                  0{index + 1}
                </div>

                <div className="featured-project__copy">
                  <p className="project-eyebrow">
                    {project.eyebrow}
                  </p>

                  <h3>{project.title}</h3>

                  <p>{project.description}</p>

                  <div className="tag-list">
                    {project.technologies
                      .slice(0, 5)
                      .map((item) => (
                        <span key={item}>{item}</span>
                      ))}
                  </div>

                  <div className="project-actions">
                    <Link
                      href={`/projects/${project.slug}`}
                      className="text-link"
                    >
                      Inspect case file <ArrowRight size={17} />
                    </Link>

                    {project.liveDemo ? (
                      <a
                        href={project.liveDemo}
                        target="_blank"
                        rel="noreferrer"
                        className="text-link"
                      >
                        <Globe size={17} /> Live Demo
                      </a>
                    ) : null}

                    <a
                      href={project.github}
                      target="_blank"
                      rel="noreferrer"
                      className="icon-link"
                      aria-label={`Open ${project.title} on GitHub`}
                    >
                      <Github size={18} />
                    </a>
                  </div>
                </div>

                <ProjectVisual
                  project={project}
                  index={index}
                />
              </article>
            ))}
          </div>

          <div className="project-category-note">
            <div>
              <span>FEATURED ENGINEERING</span>
              <p>Backend and full-stack applications.</p>
            </div>

            <div>
              <span>AI / MACHINE LEARNING</span>
              <p>
                Machine learning, deep learning, NLP, and computer
                vision projects.
              </p>
            </div>

            <div>
              <span>OTHER EXPERIMENTS</span>
              <p>
                Smaller applications and learning projects, available
                in the full archive.
              </p>
            </div>
          </div>
        </section>

        <section
          className="section skills-section"
          id="skills"
          aria-labelledby="skills-title"
        >
          <div className="section-marker">
            <span>04</span>
            <i />
          </div>

          <div className="section-heading section-heading--split">
            <div>
              <p className="eyebrow">TECHNICAL TOOLKIT</p>
              <h2 id="skills-title">
                Tools, shown through the work.
              </h2>
            </div>

            <p>
              Technology groups show the areas I’ve used—not arbitrary
              proficiency scores.
            </p>
          </div>

          <div className="skills-list">
            {skills.map((skill) => (
              <article className="skill-row" key={skill.name}>
                <span className="skill-row__number">
                  {skill.index}
                </span>

                <h3>{skill.name}</h3>

                <div>
                  {skill.items.map((item) => (
                    <span className="tech-word" key={item}>
                      {item}
                    </span>
                  ))}
                </div>
              </article>
            ))}
          </div>
        </section>

        <section
          className="section timeline-section"
          id="about"
          aria-labelledby="about-title"
        >
          <div className="section-marker">
            <span>05</span>
            <i />
          </div>

          <div className="about-grid">
            <div className="about-copy">
              <p className="eyebrow">ABOUT</p>

              <h2 id="about-title">
                A developer with range—and a direction.
              </h2>

              {personal.about.map((paragraph) => (
                <p key={paragraph}>{paragraph}</p>
              ))}

              <a
                href="/resume.pdf"
                download
                className="button button--ghost button--compact"
              >
                <Download size={16} /> Download resume
              </a>

              <p className="replace-note">
                <Sparkles size={15} /> {personal.profileImageNote}
              </p>
            </div>

            <div className="timeline-cards">
              <div className="timeline-cards__label">
                EXPERIENCE
              </div>

              {experience.map((item, index) => (
                <article
                  className="timeline-card"
                  key={item.title}
                >
                  <span className="timeline-card__index">
                    0{index + 1}
                  </span>

                  <div>
                    <h3>{item.title}</h3>

                    <p>
                      {item.company} · {item.duration}
                    </p>

                    <p className="timeline-card__dates">
                      {item.dates}
                    </p>

                    <div className="tag-list">
                      {item.focus.map((focus) => (
                        <span key={focus}>{focus}</span>
                      ))}
                    </div>

                    <ul className="timeline-card__responsibilities">
                      {item.responsibilities.map(
                        (responsibility) => (
                          <li key={responsibility}>
                            {responsibility}
                          </li>
                        )
                      )}
                    </ul>
                  </div>
                </article>
              ))}

              <div className="timeline-cards__label timeline-cards__label--education">
                EDUCATION
              </div>

              <article className="education-card">
                <BookOpen size={23} />

                <div>
                  <h3>{education.degree}</h3>
                  <p>{education.school}</p>
                  <span>{education.period}</span>
                </div>
              </article>
            </div>
          </div>
        </section>

        <section
          className="github-section"
          aria-labelledby="github-title"
        >
          <div
            className="github-section__glow"
            aria-hidden="true"
          />

          <div className="github-section__copy">
            <p className="eyebrow">THE PUBLIC WORKBENCH</p>

            <h2 id="github-title">Explore my code.</h2>

            <p>
              I learn by building. Explore my repositories across
              backend engineering, full-stack development, and
              AI/ML.
            </p>

            <a
              className="button button--primary"
              href={social.github}
              target="_blank"
              rel="noreferrer"
            >
              <Github size={17} /> Visit GitHub{" "}
              <ArrowUpRight size={16} />
            </a>
          </div>

          <div className="repo-console">
            <div className="repo-console__bar">
              <span />
              <span />
              <span />
              <b>selected_repositories</b>
            </div>

            {projects.slice(0, 5).map((project) => (
              <a
                href={project.github}
                target="_blank"
                rel="noreferrer"
                key={project.slug}
              >
                <span className="repo-console__dot" />
                <strong>{project.title}</strong>
                <em>{project.category}</em>
                <ArrowUpRight size={15} />
              </a>
            ))}
          </div>
        </section>

        <section
          className="contact-section"
          id="contact"
          aria-labelledby="contact-title"
        >
          <div className="contact-section__heading">
            <p className="eyebrow">CONTACT</p>

            <h2 id="contact-title">Let’s build something.</h2>

            <p>
              Whether it’s a backend system, full-stack application,
              or an interesting AI/ML project, I’m always interested
              in building and learning.
            </p>

            <div className="contact-direct">
              <a
                href={social.github}
                target="_blank"
                rel="noreferrer"
              >
                <Github size={16} /> GitHub
              </a>

              <a
                href={social.linkedin}
                target="_blank"
                rel="noreferrer"
              >
                <Linkedin size={16} /> LinkedIn
              </a>

              <a href={`mailto:${social.email}`}>
                <Mail size={16} /> Email
              </a>
            </div>
          </div>

          <form
            className="contact-form"
            onSubmit={handleContactSubmit}
            noValidate
          >
            <div className="form-row">
              <label>
                Name
                <input
                  name="name"
                  autoComplete="name"
                  placeholder="Your name"
                />
              </label>

              <label>
                Email
                <input
                  name="email"
                  type="email"
                  autoComplete="email"
                  placeholder="you@example.com"
                />
              </label>
            </div>

            <label>
              Subject
              <input
                name="subject"
                placeholder="What would you like to build?"
              />
            </label>

            <label>
              Message
              <textarea
                name="message"
                rows={5}
                placeholder="Tell me a little about the project."
              />
            </label>

            <div className="form-submit-row">
              <button
                className="button button--primary"
                type="submit"
                disabled={
                  submitStatus === "loading" ||
                  contactMutation.isPending
                }
              >
                {submitStatus === "loading" ||
                contactMutation.isPending ? (
                  <>
                    <Loader2 className="spin" size={16} />
                    Sending…
                  </>
                ) : (
                  <>
                    <Send size={16} />
                    Send inquiry
                  </>
                )}
              </button>

              <p
                aria-live="polite"
                className={`form-status form-status--${submitStatus}`}
              >
                {submitStatus === "success" &&
                  "Your message was sent successfully."}

                {submitStatus === "error" && formError}
              </p>
            </div>
          </form>
        </section>
      </main>

      <SiteFooter />
    </div>
  );
}

function ProjectVisual({
  project,
  index,
}: {
  project: (typeof projects)[number];
  index: number;
}) {
  if (project.image) {
    return (
      <div className="featured-project__visual">
        <img
          src={project.image}
          alt={`Abstract visual for ${project.title}`}
        />

        <span>
          {index === 0
            ? "SYSTEMS / FINFLOW"
            : "VISION / YOLOV8"}
        </span>
      </div>
    );
  }

  if (index === 1) {
    return (
      <div
        className="architecture-visual"
        aria-label="Abstract microservices systems diagram"
      >
        <span className="architecture-visual__origin">
          client
        </span>
        <i />
        <b>gateway</b>
        <i />
        <b>service_a</b>
        <i />
        <b>service_b</b>
        <i />

        <span className="architecture-visual__db">
          <Database size={17} /> data
        </span>
      </div>
    );
  }

  if (project.category === "NLP") {
    return (
      <div
        className="sentiment-visual"
        aria-label="Abstract natural language processing signal visual"
      >
        <div className="sentiment-visual__bar">
          <span />
          <span />
          <span />
          <b>sentiment_model</b>
        </div>

        <div className="sentiment-visual__lines">
          <i />
          <i />
          <i />
          <i />
          <i />
          <i />
        </div>

        <div className="sentiment-visual__labels">
          <span>POSITIVE</span>
          <b>·</b>
          <span>NEGATIVE</span>
        </div>
      </div>
    );
  }

  return (
    <div
      className="commerce-visual"
      aria-label="Abstract application interface"
    >
      <div className="commerce-visual__top">
        <span />
        <span />
        <span />
      </div>

      <div className="commerce-visual__body">
        <b>catalog</b>
        <i />
        <i />
        <i />
        <i />
      </div>

      <span>FULL-STACK / APPLICATION</span>
    </div>
  );
}

function ArrowDownMarker() {
  return (
    <span
      aria-hidden="true"
      className="arrow-down-marker"
    >
      ↓
    </span>
  );
}