import { useEffect, useRef, useState } from "react";
import {
  person,
  contact,
  proof,
  atAGlance,
  roles,
  projects,
  moreProjects,
  skills,
  education,
} from "./content";
import heroShot from "./assets/tracepilot.webp";

/* Fades children in once they scroll into view. Disabled for reduced motion. */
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

function Hero() {
  return (
    <section className="hero" id="top" aria-labelledby="hero-title">
      <div className="wrap">
        <Reveal>
          <p className="hero-availability">
            <span className="dot" aria-hidden="true" />
            Open to backend and full-stack roles
          </p>
        </Reveal>
        <Reveal delay={60}>
          <h1 className="display" id="hero-title">
            I build backend services and the products that run on them.
          </h1>
        </Reveal>
        <Reveal delay={120}>
          <p className="lead">
            I&rsquo;m {person.name}, a software engineer in Bengaluru working in Python, TypeScript
            and Go. At Kwality Transport Owners Club I replaced manual fuel reporting with Python and
            PostgreSQL pipelines and FastAPI jobs. On my own projects I design, test and measure
            systems end to end.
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
            <a className="btn btn-plain" href={`mailto:${contact.email}`}>
              Email me
            </a>
          </div>
        </Reveal>
        <Reveal delay={220}>
          <ul className="proof" aria-label="Results">
            {proof.map((p) => (
              <li key={p.label}>
                <span className="proof-stat">{p.stat}</span>
                <span className="proof-label">{p.label}</span>
              </li>
            ))}
          </ul>
        </Reveal>
      </div>

      <Reveal delay={260}>
        <figure className="hero-shot">
          <div className="hero-shot-frame">
            <div className="hero-shot-bar" aria-hidden="true">
              <i style={{ background: "#ff5f57" }} />
              <i style={{ background: "#febc2e" }} />
              <i style={{ background: "#28c840" }} />
            </div>
            <img
              src={heroShot}
              alt="TracePilot dashboard showing service health, recent deployments and open incidents"
              width="1920"
              height="1052"
              fetchPriority="high"
            />
          </div>
        </figure>
      </Reveal>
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

function Experience() {
  return (
    <section className="section section-tint" id="experience" aria-labelledby="experience-title">
      <div className="wrap">
        <SectionHead
          id="experience-title"
          eyebrow="Experience"
          title="Where I've worked."
        />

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
                  <div>
                    <h3 className="h3">{role.org}</h3>
                    {role.stints.map((s) => (
                      <p className="role-title" key={s.title}>
                        {s.title}
                        <span className="role-when-inline"> · {s.when}</span>
                      </p>
                    ))}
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
  if (links.private) {
    return <span className="link-muted">Private repository</span>;
  }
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

function Project({ project }) {
  const { name, kind, summary, highlights, metrics, stack, links } = project;
  return (
    <article className="project project-featured">
      <div className="project-main">
        <p className="project-eyebrow">{kind}</p>
        <h3 className="h3">{name}</h3>
        <p className="body project-summary">{summary}</p>
        <ul className="highlights">
          {highlights.map((h) => (
            <li key={h}>{h}</li>
          ))}
        </ul>
      </div>

      <div className="project-aside">
        {metrics.length > 0 && (
          <dl className="metrics">
            {metrics.map((m) => (
              <div key={m.label}>
                <dt>{m.label}</dt>
                <dd>{m.stat}</dd>
              </div>
            ))}
          </dl>
        )}
        <ul className="project-meta" aria-label={`${name} tech stack`}>
          {stack.map((s) => (
            <li className="chip" key={s}>
              {s}
            </li>
          ))}
        </ul>
        <div className="project-links">
          <ProjectLinks links={links} />
        </div>
      </div>
    </article>
  );
}

function SmallProject({ project }) {
  const { name, kind, summary, stack, links } = project;
  return (
    <article className="project project-small">
      <p className="project-eyebrow">{kind}</p>
      <h3 className="h4">{name}</h3>
      <p className="body project-summary">{summary}</p>
      <ul className="project-meta" aria-label={`${name} tech stack`}>
        {stack.map((s) => (
          <li className="chip" key={s}>
            {s}
          </li>
        ))}
      </ul>
      {(links.demo || links.source || links.private) && (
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
          title="Things I've built and measured."
          lead="Personal projects where I owned the design, the code and the tests. Numbers come from each project's own benchmarks and test reports."
        />

        <div className="projects">
          {projects.map((p) => (
            <Reveal key={p.name}>
              <Project project={p} />
            </Reveal>
          ))}
        </div>

        <h3 className="subhead">More work</h3>
        <div className="projects">
          {moreProjects.map((p) => (
            <Reveal key={p.name}>
              <SmallProject project={p} />
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

function Skills() {
  return (
    <section className="section section-tint" id="skills" aria-labelledby="skills-title">
      <div className="wrap">
        <SectionHead id="skills-title" eyebrow="Skills" title="What I work with." />

        <Reveal>
          <div className="skill-groups">
            {skills.map((s) => (
              <div className="skill-group" key={s.group}>
                <h3>{s.group}</h3>
                <ul>
                  {s.items.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </Reveal>

        <Reveal>
          <div className="education" aria-labelledby="education-title">
            <h3 className="subhead" id="education-title">
              Education
            </h3>
            <ul className="edu-list">
              {education.map((e) => (
                <li key={e.school}>
                  <div>
                    <p className="edu-degree">{e.degree}</p>
                    <p className="edu-school">{e.school}</p>
                  </div>
                  <p className="edu-when">{e.when}</p>
                </li>
              ))}
            </ul>
          </div>
        </Reveal>
      </div>
    </section>
  );
}

function Contact() {
  return (
    <section className="section" id="contact" aria-labelledby="contact-title">
      <div className="wrap contact">
        <Reveal>
          <h2 className="display" id="contact-title">
            Hiring? Let&rsquo;s talk.
          </h2>
        </Reveal>
        <Reveal delay={60}>
          <p className="lead">
            I&rsquo;m looking for a backend or full-stack engineering role where I can own features
            from the schema to the screen. Email is the fastest way to reach me.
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
        <Contact />
      </main>
      <Footer />
    </>
  );
}
