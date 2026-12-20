import { useEffect, useRef, useState } from "react";
import {
  siPython,
  siTypescript,
  siGo,
  siFastapi,
  siNodedotjs,
  siReact,
  siPostgresql,
  siDocker,
} from "simple-icons";
import {
  person,
  contact,
  atAGlance,
  heroFacts,
  roles,
  projects,
  moreProjects,
  coreSkills,
  skillGroups,
  education,
} from "./content";

const ICONS = {
  Python: siPython,
  TypeScript: siTypescript,
  Go: siGo,
  FastAPI: siFastapi,
  "Node.js": siNodedotjs,
  React: siReact,
  PostgreSQL: siPostgresql,
  Docker: siDocker,
};

/* Fades children in once they scroll into view. Off under reduced motion. */
function Reveal({ children, className = "", delay = 0 }) {
  const ref = useRef(null);
  const [seen, setSeen] = useState(
    () =>
      typeof IntersectionObserver === "undefined" ||
      window.matchMedia("(prefers-reduced-motion: reduce)").matches
  );

  useEffect(() => {
    const el = ref.current;
    if (!el || seen) return;
    const io = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setSeen(true);
          io.unobserve(el);
        }
      },
      { threshold: 0.08, rootMargin: "0px 0px -40px 0px" }
    );
    io.observe(el);
    return () => io.disconnect();
  }, [seen]);

  return (
    <div
      ref={ref}
      className={`reveal ${seen ? "in" : ""} ${className}`}
      style={delay ? { transitionDelay: `${delay}ms` } : undefined}
    >
      {children}
    </div>
  );
}

function Chevron() {
  return (
    <svg className="chev" width="7" height="11" viewBox="0 0 7 11" fill="none" aria-hidden="true">
      <path
        d="M1 1l4.5 4.5L1 10"
        stroke="currentColor"
        strokeWidth="1.8"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

/* Link that opens in a new tab and says so to screen readers. */
function ExternalLink({ href, className, children }) {
  return (
    <a className={className} href={href} target="_blank" rel="noopener noreferrer">
      {children}
      <span className="sr-only"> (opens in a new tab)</span>
    </a>
  );
}

function Nav() {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header className={`nav ${scrolled ? "scrolled" : ""}`}>
      <nav className="nav-inner" aria-label="Primary">
        <a href="#top" className="nav-brand">
          {person.shortName}
        </a>
        <ul className="nav-links">
          <li>
            <a href="#experience">Experience</a>
          </li>
          <li>
            <a href="#projects">Projects</a>
          </li>
          <li className="hide-xs">
            <a href="#skills">Skills</a>
          </li>
          <li className="hide-xs">
            <a href="#contact">Contact</a>
          </li>
          <li>
            <ExternalLink href={contact.resume} className="nav-cta">
              Resume
            </ExternalLink>
          </li>
        </ul>
      </nav>
    </header>
  );
}

const slug = (name) => `project-${name.toLowerCase().replace(/\s+/g, "-")}`;

function Hero() {
  return (
    <section className="hero" id="top" aria-labelledby="hero-title">
      <div className="wrap">
        <div className="hero-grid">
          <div className="hero-main">
            <Reveal>
              <p className="hero-kicker">
                <span className="dot" aria-hidden="true" />
                Open to backend and full-stack roles
              </p>
            </Reveal>
            <Reveal delay={60}>
              <h1 className="hero-name" id="hero-title">
                {person.name}
              </h1>
            </Reveal>
            <Reveal delay={100}>
              <p className="hero-role">
                Software engineer building backend services, data pipelines and the products on top
                of them.
              </p>
            </Reveal>
            <Reveal delay={140}>
              <p className="hero-intro">
                At work that has meant replacing manual fuel reporting with Python and PostgreSQL
                pipelines. On my own projects I design, test and measure systems end to end, from an
                LLM verification engine to a release tracker at 94% test coverage.
              </p>
            </Reveal>
            <Reveal delay={180}>
              <div className="hero-actions">
                <ExternalLink className="btn btn-primary" href={contact.resume}>
                  View resume
                </ExternalLink>
                <a className="btn btn-ghost" href="#projects">
                  See projects
                </a>
              </div>
            </Reveal>
          </div>

          <Reveal delay={200} className="hero-side">
            <dl className="hero-facts">
              {heroFacts.map((f) => (
                <div key={f.label}>
                  <dt>{f.label}</dt>
                  <dd>{f.value}</dd>
                </div>
              ))}
            </dl>
          </Reveal>
        </div>

        <nav className="hero-work" aria-label="Selected work">
          <div className="hero-work-head">
            <p>Selected work</p>
            <a href="#projects" className="hero-work-all">
              All projects
            </a>
          </div>
          <ul>
            {projects.map((p) => (
              <li key={p.name}>
                <a href={`#${slug(p.name)}`}>
                  <img src={p.image} alt="" width="1600" height="1200" />
                  <span className="hw-name">{p.name}</span>
                  <span className="hw-kind">{p.kind}</span>
                </a>
              </li>
            ))}
          </ul>
        </nav>
      </div>
    </section>
  );
}

function SectionHead({ id, eyebrow, title, lead }) {
  return (
    <Reveal>
      <div className="section-head">
        <p className="eyebrow">{eyebrow}</p>
        <h2 className="h2" id={id}>
          {title}
        </h2>
        {lead && <p className="lead">{lead}</p>}
      </div>
    </Reveal>
  );
}

function Stats({ items, className = "" }) {
  if (!items || items.length === 0) return null;
  return (
    <dl className={`stats ${className}`}>
      {items.map((m) => (
        <div key={m.label}>
          <dt>{m.label}</dt>
          <dd>{m.stat}</dd>
        </div>
      ))}
    </dl>
  );
}

function Experience() {
  return (
    <section className="section section-tint" id="experience" aria-labelledby="experience-title">
      <div className="wrap">
        <SectionHead id="experience-title" eyebrow="Experience" title="Where I've worked." />

        <ol className="roles">
          {roles.map((role) => (
            <li key={role.org}>
              <Reveal>
                <article className="role">
                  <div className="role-side">
                    {role.stints.map((s) => (
                      <p className="role-when" key={s.when}>
                        {s.when}
                      </p>
                    ))}
                    <p className="role-loc">{role.location}</p>
                  </div>
                  <div className="role-main">
                    <h3 className="h3">{role.org}</h3>
                    {role.stints.map((s) => (
                      <p className="role-title" key={s.title}>
                        {s.title}
                        <span className="role-when-inline">{s.when}</span>
                      </p>
                    ))}
                    <Stats items={role.stats} className="role-stats" />
                    <ul className="role-points">
                      {role.points.map((pt) => (
                        <li key={pt}>{pt}</li>
                      ))}
                    </ul>
                    {role.link && (
                      <ExternalLink className="link role-link" href={role.link.href}>
                        {role.link.label} <Chevron />
                      </ExternalLink>
                    )}
                  </div>
                </article>
              </Reveal>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}

function ProjectLinks({ links }) {
  if (links.private) return <span className="link-muted">Private repository</span>;
  if (!links.demo && !links.source) return null;
  return (
    <>
      {links.demo && (
        <ExternalLink className="link" href={links.demo}>
          Live demo <Chevron />
        </ExternalLink>
      )}
      {links.source && (
        <ExternalLink className="link" href={links.source}>
          Source code <Chevron />
        </ExternalLink>
      )}
    </>
  );
}

function Visual({ project }) {
  return (
    <figure className="visual">
      <a href={project.image} target="_blank" rel="noopener noreferrer" className="visual-link">
        <img
          src={project.image}
          alt={project.alt}
          width="1600"
          height="1200"
          loading="lazy"
          decoding="async"
        />
        <span className="sr-only"> (open full-size image in a new tab)</span>
      </a>
      <figcaption>{project.caption}</figcaption>
    </figure>
  );
}

function Showcase({ project, index }) {
  const { name, kind, summary, highlights, metrics, stack, links } = project;
  const hasLinks = links.demo || links.source || links.private;
  return (
    <article
      className={`showcase ${index % 2 ? "flip" : ""}`}
      id={slug(name)}
      aria-labelledby={`p-${index}`}
    >
      <Reveal className="showcase-visual">
        <Visual project={project} />
      </Reveal>
      <Reveal className="showcase-text" delay={60}>
        <p className="project-eyebrow">{kind}</p>
        <h3 className="showcase-title" id={`p-${index}`}>
          {name}
        </h3>
        <p className="body">{summary}</p>
        <Stats items={metrics.slice(0, 3)} className="project-stats" />
        <p className="stack-line">
          <span className="sr-only">Built with: </span>
          {stack.join(" · ")}
        </p>
        <details className="details">
          <summary>Engineering details</summary>
          <ul className="highlights">
            {highlights.map((h) => (
              <li key={h}>{h}</li>
            ))}
          </ul>
          {metrics.length > 3 && <Stats items={metrics.slice(3)} className="project-stats" />}
        </details>
        {hasLinks && (
          <div className="project-links">
            <ProjectLinks links={links} />
          </div>
        )}
      </Reveal>
    </article>
  );
}

function SmallProject({ project, index }) {
  const { name, kind, summary, stack, links } = project;
  const hasLinks = links.demo || links.source || links.private;
  return (
    <article className="mini" aria-labelledby={`m-${index}`}>
      <Visual project={project} />
      <p className="project-eyebrow">{kind}</p>
      <h3 className="h4" id={`m-${index}`}>
        {name}
      </h3>
      <p className="body">{summary}</p>
      <p className="stack-line">
        <span className="sr-only">Built with: </span>
        {stack.join(" · ")}
      </p>
      {hasLinks && (
        <div className="project-links">
          <ProjectLinks links={links} />
        </div>
      )}
    </article>
  );
}

function Projects() {
  return (
    <section className="section" id="projects" aria-labelledby="projects-title">
      <div className="wrap">
        <SectionHead
          id="projects-title"
          eyebrow="Projects"
          title="Things I've built."
          lead="Each one designed, coded and tested end to end. Numbers come from the projects' own benchmarks and test reports."
        />

        <div className="showcases">
          {projects.map((p, i) => (
            <Showcase key={p.name} project={p} index={i} />
          ))}
        </div>

        <h3 className="subhead">More work</h3>
        <div className="minis">
          {moreProjects.map((p, i) => (
            <Reveal key={p.name} delay={i * 60}>
              <SmallProject project={p} index={i} />
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

function Icon({ name }) {
  const icon = ICONS[name];
  if (!icon) return null;
  return (
    <svg viewBox="0 0 24 24" width="28" height="28" aria-hidden="true" focusable="false">
      <path d={icon.path} fill="currentColor" />
    </svg>
  );
}

function Skills() {
  return (
    <section className="section section-tint" id="skills" aria-labelledby="skills-title">
      <div className="wrap">
        <SectionHead id="skills-title" eyebrow="Skills" title="What I work with." />

        <Reveal>
          <h3 className="subhead subhead-tight">Core stack</h3>
          <ul className="core">
            {coreSkills.map((name) => (
              <li key={name}>
                <Icon name={name} />
                <span>{name}</span>
              </li>
            ))}
          </ul>
        </Reveal>

        <Reveal>
          <div className="groups">
            {skillGroups.map((g) => (
              <div className="group" key={g.group}>
                <h3>{g.group}</h3>
                <p>{g.items.join(", ")}</p>
              </div>
            ))}
          </div>
        </Reveal>
      </div>
    </section>
  );
}

function Education() {
  return (
    <section className="education" aria-labelledby="education-title">
      <div className="wrap edu-inner">
        <h2 className="edu-heading" id="education-title">
          Education
        </h2>
        <ul className="edu-list">
          {education.map((e) => (
            <li key={e.school}>
              <p className="edu-degree">{e.degree}</p>
              <p className="edu-school">{e.school}</p>
              <p className="edu-when">{e.when}</p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

function Contact() {
  return (
    <section className="section contact-section" id="contact" aria-labelledby="contact-title">
      <div className="wrap contact">
        <Reveal>
          <h2 className="display" id="contact-title">
            Hiring? Let&rsquo;s talk.
          </h2>
        </Reveal>
        <Reveal delay={60}>
          <p className="lead">
            I&rsquo;m looking for a backend or full-stack role where I can own features from the
            schema to the screen.
          </p>
        </Reveal>
        <Reveal delay={120}>
          <div className="contact-actions">
            <a className="btn btn-primary" href={`mailto:${contact.email}`}>
              {contact.email}
            </a>
            <a className="btn btn-ghost" href={contact.resume} download>
              Download resume
            </a>
            <ExternalLink className="btn btn-plain" href={contact.linkedin}>
              LinkedIn
            </ExternalLink>
          </div>
        </Reveal>
        <Reveal delay={160}>
          <dl className="looking">
            {atAGlance.map((row) => (
              <div key={row.label}>
                <dt>{row.label}</dt>
                <dd>{row.value}</dd>
              </div>
            ))}
          </dl>
        </Reveal>
      </div>
    </section>
  );
}

function Footer() {
  return (
    <footer className="footer">
      <div className="wrap footer-inner">
        <p className="small">
          &copy; {new Date().getFullYear()} {person.name}
        </p>
        <ul className="footer-links">
          <li>
            <ExternalLink href={contact.github}>GitHub</ExternalLink>
          </li>
          <li>
            <ExternalLink href={contact.linkedin}>LinkedIn</ExternalLink>
          </li>
          <li>
            <a href={`mailto:${contact.email}`}>Email</a>
          </li>
        </ul>
      </div>
    </footer>
  );
}

export default function App() {
  return (
    <>
      <a className="skip-link" href="#main">
        Skip to content
      </a>
      <Nav />
      <main id="main">
        <Hero />
        <Experience />
        <Projects />
        <Skills />
        <Education />
        <Contact />
      </main>
      <Footer />
    </>
  );
}
