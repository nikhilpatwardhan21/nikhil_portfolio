import { NeuralNetwork } from "./NeuralNetwork";
import { lazy, Suspense, useEffect, useState, useRef } from "react";
import { createRoot } from "react-dom/client";
import { motion, MotionConfig } from "framer-motion";
import {
  Flag,
  Workflow,
  FileSearch,
  ArrowDown,
  ArrowUpRight,
  Download,
  Menu,
  Moon,
  Sun,
  X,
  ArrowUp,
  CodeXml,
  BrainCircuit,
  ChartSpline,
  Database,
  PanelsTopLeft,
  Cloud,
  ChevronDown,
} from "lucide-react";
import {
  profile as p,
  projects,
  stats,
  jobs,
  skills,
  certificates,
} from "./data";
import { Social, Console, Contact } from "./Widgets";
import "@fontsource-variable/inter";
import "@fontsource-variable/space-grotesk";
import "./style.css";
import { Stack, WorkflowDemo, PublishingDemo } from "./Details";

const Orb = lazy(() => import("./Orb"));
const sections = [
  "Home",
  "About",
  "Experience",
  "Projects",
  "Skills",
  "Education",
  "Contact",
];
const categories = [
  "All",
  "Generative AI",
  "Machine Learning",
  "Backend",
  "Full Stack",
];
function App() {
  const [light, theme] = useState(localStorage.theme === "light");
  const [open, menu] = useState(false),
    [active, activate] = useState("Home");
  const [role, rotate] = useState(0),
    [filter, choose] = useState("All");
  const [selected, select] = useState(-1),
    dialog = useRef<HTMLDialogElement>(null);
  const project = projects[selected];
  function show(id: number) {
    select(id);
    menu(false);
    dialog.current?.showModal();
    if (dialog.current) dialog.current.scrollTop = 0;
  }
  useEffect(() => {
    function scroll() {
      const atBottom = innerHeight + scrollY >= document.body.scrollHeight - 3;
      activate(
        atBottom
          ? "Contact"
          : sections
              .filter(
                (s) =>
                  document
                    .getElementById(s.toLowerCase())!
                    .getBoundingClientRect().top < 160,
              )
              .pop() || "Home",
      );
      document.documentElement.style.setProperty(
        "--progress",
        (100 * scrollY) / (document.body.scrollHeight - innerHeight) + "%",
      );
    }
    function key(e: KeyboardEvent) {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        show(-1);
      }
      if (e.key === "Escape") menu(false);
    }
    scroll();
    window.addEventListener("scroll", scroll);
    window.addEventListener("keydown", key);
    const timer = matchMedia("(prefers-reduced-motion: reduce)").matches
      ? 0
      : setInterval(() => rotate((v) => (v + 1) % p.titles.length), 5200);
    return () => {
      clearInterval(timer);
      window.removeEventListener("scroll", scroll);
      window.removeEventListener("keydown", key);
    };
  }, []);
  function links() {
    return sections.map((s) => (
      <a
        key={s}
        className={active === s ? "active" : ""}
        href={"#" + s.toLowerCase()}
        onClick={() => {
          menu(false);
          dialog.current?.close();
        }}
      >
        {s}
      </a>
    ));
  }
  return (
    <MotionConfig reducedMotion="user">
      <div className={light ? "site light" : "site"}>
        <header>
          <div className="wrap flex items-center justify-between">
            <a
              className="logo"
              href="#home"
              aria-label="Nikhil Patwardhan home"
            >
              <img src="/np.svg" alt="" /> <span>Nikhil Patwardhan</span>
            </a>
            <nav className={open ? "open" : ""}>{links()}</nav>
            <div className="flex items-center gap-4">
              <button
                aria-label="Toggle theme"
                onClick={() => {
                  theme(!light);
                  localStorage.theme = light ? "dark" : "light";
                }}
              >
                {light ? <Moon /> : <Sun />}
              </button>
              <a
                className="btn resume"
                href="/resume.pdf"
                download="Nikhil_Patwardhan_Resume.pdf"
              >
                <Download /> Resume
              </a>
              <button
                className="hamb"
                aria-expanded={open}
                aria-label="Menu"
                onClick={() => menu(!open)}
              >
                {open ? <X /> : <Menu />}
              </button>
            </div>
          </div>
        </header>
        <main className="wrap">
          <section id="home">
            <div className="intro">
              <small>Python & Generative AI Developer</small>
              <h1>
                {p.name.split(" ")[0]}
                <br />
                {p.name.split(" ")[1]}
                <em>.</em>
              </h1>

              <p>{p.intro}</p>
              <div className="flex gap-3 flex-wrap actions">
                <a className="btn primary" href="#projects">
                  View projects <ArrowDown />
                </a>
                <a className="btn" href="#contact">
                  Let’s connect <ArrowUpRight />
                </a>
              </div>
              <div className="flex gap-6 items-center">
                <Social />
                <i className="line" />
                <button className="shortcut" onClick={() => show(-1)}>
                  Ctrl + K
                </button>
              </div>
            </div>
            <NeuralNetwork light={light} />
          </section>
          <Stack />
          <section id="about">
            <div className="bio">
              <div className="portrait">
                <img loading="lazy" src="/nikhil.jpg" alt={p.name} />
              </div>
              <div>
                <small>01 / About</small>
                <h2>About me</h2>
                <p>{p.about}</p>
                <a className="btn mt-6" href="/resume.pdf" target="_blank">
                  View résumé <ArrowUpRight />
                </a>
                <details className="terminalDrawer">
                  <summary>
                    Interactive terminal <ChevronDown />
                  </summary>
                  <Console />
                </details>
                <motion.div
                  className="role"
                  key={role}
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                >
                  {p.titles[role]}
                </motion.div>
              </div>
            </div>
            <div className="stats">
              {stats.map(([n, d]) => (
                <div key={n}>
                  <motion.strong
                    initial={{ opacity: 0, y: 8 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                  >
                    {n}
                  </motion.strong>
                  {d}
                </div>
              ))}
            </div>
          </section>
          <section id="experience">
            <small>02 / Experience</small>
            <h2>Work experience</h2>
            {jobs.map(([title, org, date, text], i) => (
              <div className="job" key={org}>
                <span>{date}</span>
                <div className="employer">
                  {i === 0 ? (
                    <a
                      className="brand"
                      href="https://bestowalsystems.com/"
                      target="_blank"
                      rel="noreferrer"
                    >
                      <img
                        src="/bestowal.png"
                        alt="Bestowal Systems and Services"
                      />
                    </a>
                  ) : (
                    <div className="brand initial" aria-hidden="true">
                      E
                    </div>
                  )}
                  <div>
                    <h3>{title}</h3>
                    <b>{org}</b>
                    <p>{text}</p>
                  </div>
                </div>
              </div>
            ))}
          </section>
          <section id="projects">
            <small>03 / Projects</small>
            <div className="heading">
              <h2>Selected work</h2>
              <div className="filters">
                {categories.map((c) => (
                  <button
                    key={c}
                    aria-pressed={filter === c}
                    onClick={() => choose(c)}
                  >
                    {c}
                  </button>
                ))}
              </div>
            </div>
            <div className="cards">
              {projects.map((pr, i) =>
                filter === "All" || pr.categories.includes(filter) ? (
                  <motion.article
                    className={pr.featured ? "feature" : "projectCard"}
                    key={i}
                    initial={{ opacity: 0, y: 12 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                  >
                    {pr.visual === "crm" ? <PublishingDemo /> : pr.featured ? (
                      <a
                        className="productShot"
                        target="_blank"
                        rel="noreferrer"
                        href={pr.url}
                      >
                        <span>
                          <i /> {new URL(pr.url).hostname}
                          <ArrowUpRight />
                        </span>
                        <img
                          src={pr.screenshot}
                          width="1360"
                          height="820"
                          loading="lazy"
                          alt={pr.title + " public homepage"}
                        />
                      </a>
                    ) : (
                      <div className="cardIcon">
                        {pr.visual === "race" ? (
                          <Flag />
                        ) : pr.visual === "workflow" ? (
                          <Workflow />
                        ) : (
                          <FileSearch />
                        )}
                      </div>
                    )}
                    <div className="copy">
                      <div className="description">
                        <div className="category">
                          {pr.categories.join(" / ")}
                        </div>
                        <h3>{pr.title}</h3>
                        <p>{pr.summary}</p>
                      </div>
                      <div className="tags">
                        {pr.stack.split(",").map((s) => (
                          <span key={s}>{s}</span>
                        ))}
                      </div>
                      <div className="projectActions">
                        <button
                          onClick={() => show(i)}
                          aria-label={"View details of " + pr.title}
                        >
                          <span>Case study</span> <ArrowUpRight />
                        </button>
                        {pr.url && <a href={pr.url} target="_blank" rel="noreferrer">
                          {pr.featured ? "Visit site" : "GitHub"}
                          <ArrowUpRight />
                        </a>}
                      </div>
                    </div>
                  </motion.article>
                ) : null,
              )}
            </div>
          </section>
          <section id="skills">
            <div className="skillIntro">
              <small>04 / Skills</small>
              <h2>Technical stack</h2>
              <div className="mesh">
                <Suspense fallback={null}>
                  <Orb light={light} />
                </Suspense>
              </div>
            </div>
            <div className="tools">
              {skills.map(([name, list], i) => {
                const Icon = [
                  CodeXml,
                  BrainCircuit,
                  ChartSpline,
                  Database,
                  PanelsTopLeft,
                  Cloud,
                ][i];
                return (
                  <div key={name}>
                    <Icon />
                    <h3>{name}</h3>
                    <div className="tags">
                      {list.split(", ").map((tech) => (
                        <span key={tech}>{tech}</span>
                      ))}
                    </div>
                  </div>
                );
              })}
            </div>
          </section>
          <section id="education">
            <small>05 / Education</small>
            <h2>Education</h2>
            <h3>{p.education.split(" · ")[0]}</h3>
            <b>{p.education.split(" · ")[1]}</b>
            <p>{p.details}</p>
            <details>
              <summary>
                Certifications & activities <ChevronDown />
              </summary>
              {certificates.map((s) => (
                <p key={s}>{s}</p>
              ))}
            </details>
          </section>
          <Contact />
        </main>
        <footer className="wrap flex justify-between">
          © {new Date().getFullYear()} {p.name}
          <a href="#home">
            Back to top <ArrowUp />
          </a>
        </footer>
        <dialog
          ref={dialog}
          aria-label={project?.title || "Quick navigation"}
          onClick={(e) => {
            if (e.target === dialog.current) dialog.current.close();
          }}
        >
          <div className="modal">
            <button
              aria-label="Close"
              className="close"
              onClick={() => dialog.current?.close()}
            >
              <X />
            </button>
            {project ? (
              <>
                <small>Project 0{selected + 1}</small>
                <h3>{project.title}</h3>
                {project.visual === "race" && (
                  <div className="race mb-5">
                    <img
                      alt="Illustration of a Formula One car"
                      src="/race.png"
                    />
                  </div>
                )}
                {project.visual === "workflow" && (
                  <div className="mb-5">
                    <WorkflowDemo />
                  </div>
                )}
                <section className="outcome">
                  <small>Result</small>
                  <p>{project.result}</p>
                </section>
                <h4>System architecture</h4>
                <ol className="architecture">
                  {project.steps.map((step, i) => (
                    <li key={step}>
                      <span>0{i + 1}</span>
                      {step}
                    </li>
                  ))}
                </ol>
                <h4>My contribution</h4>
                {project.details.map((s) => (
                  <p key={s}>{s}</p>
                ))}
                <b>{project.stack.split(",").join(" · ")}</b>
                {project.url && <a
                  className="external"
                  href={project.url}
                  target="_blank"
                  rel="noreferrer"
                >
                  {project.featured
                    ? "Visit product website"
                    : "View source on GitHub"}{" "}
                  <ArrowUpRight />
                </a>}
              </>
            ) : (
              <>
                <small>Jump to</small>
                {links()}
                <a href="/resume.pdf" download>
                  Download résumé
                </a>
              </>
            )}
          </div>
        </dialog>
      </div>
    </MotionConfig>
  );
}
createRoot(document.getElementById("root")!).render(<App />);
import "./editorial.css";
