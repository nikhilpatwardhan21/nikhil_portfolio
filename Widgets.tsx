import { useRef, useState } from "react";
import { ArrowUpRight, Copy, Mail, Terminal } from "lucide-react";
import { profile as p, projects, jobs, skills } from "./data";

export function Social() {
  return (
    <div className="flex items-center gap-5 social">
      <a href={p.github} aria-label="GitHub">
        <svg viewBox="0 0 24 24" fill="currentColor">
          <path d="M12 1a11 11 0 0 0-3.48 21.44c.55.1.75-.24.75-.53v-2.1c-3.06.67-3.7-1.3-3.7-1.3-.5-1.27-1.22-1.61-1.22-1.61-1-.69.08-.67.08-.67 1.1.08 1.69 1.13 1.69 1.13.98 1.68 2.58 1.2 3.2.92.1-.71.39-1.2.7-1.47-2.44-.28-5.01-1.22-5.01-5.43 0-1.2.43-2.18 1.13-2.95-.12-.28-.49-1.4.11-2.91 0 0 .93-.3 3.03 1.13a10.5 10.5 0 0 1 5.5 0c2.1-1.43 3.03-1.13 3.03-1.13.6 1.51.23 2.63.11 2.91.7.77 1.13 1.75 1.13 2.95 0 4.22-2.57 5.15-5.02 5.42.4.34.75 1.01.75 2.04v3.07c0 .29.2.64.76.53A11 11 0 0 0 12 1" />
        </svg>
      </a>
      <a href={p.linkedin} aria-label="LinkedIn">
        <svg viewBox="0 0 24 24" fill="currentColor">
          <path
            fillRule="evenodd"
            d="M2 2h20v20H2zM5 9h3v10H5zm1.5-5a1.8 1.8 0 1 0 .01 3.6A1.8 1.8 0 0 0 6.5 4M10 9h3v1.4c2-3 6-2 6 2.3V19h-3v-5.4c0-2.6-3-2.5-3 0V19h-3z"
          />
        </svg>
      </a>
      <a href={"mailto:" + p.email} aria-label="Email">
        <Mail />
      </a>
    </div>
  );
}

const answers: Record<string, string> = {
  whoami: p.name + " — " + p.titles[0],
  skills: skills.map((a) => a.join(" • ")).join("\n"),
  projects: projects.map((a) => a.title).join("\n"),
  experience: jobs.map((j) => j.slice(0, 3).join(" • ")).join("\n"),
  education: p.education + "\n" + p.details,
  contact: p.email + "\n" + p.github + "\n" + p.linkedin,
  resume: "",
  help: "",
  clear: "",
};
answers.help = Object.keys(answers).join("  ");
export function Console() {
  const [history, set] = useState<string[]>([]);
  const input = useRef<HTMLInputElement>(null);
  function run(command: string) {
    const c = command.trim().toLowerCase();
    if (c) set(c === "clear" ? [] : [...history, c]);
    input.current?.focus();
    requestAnimationFrame(() => {
      const el = input.current?.parentElement?.parentElement;
      if (el) el.scrollTop = el.scrollHeight;
    });
  }
  return (
    <div className="console">
      <div className="flex gap-3 items-center">
        <i className="lights" /> <Terminal /> nikhil@portfolio
      </div>
      <div className="screen">
        <p>Choose a command or type below.</p>
        {Object.keys(answers).map((a) => (
          <button key={a} onClick={() => run(a)}>
            {a}
          </button>
        ))}
        <div aria-live="polite">
          {history.map((c, i) => (
            <div key={i}>
              <b>❯ {c}</b>
              <div>
                {c === "resume" ? (
                  <a href="/resume.pdf" download>
                    Download résumé ↓
                  </a>
                ) : Object.hasOwn(answers, c) ? (
                  answers[c]
                ) : (
                  "Unknown command. Try help."
                )}
              </div>
            </div>
          ))}
        </div>
        <form
          onSubmit={(e) => {
            e.preventDefault();
            run(input.current!.value);
            input.current!.value = "";
          }}
        >
          <b>❯</b>
          <input
            ref={input}
            aria-label="Terminal command"
            autoComplete="off"
            spellCheck={false}
          />
        </form>
      </div>
    </div>
  );
}

export function Contact() {
  const [copy, set] = useState("");
  return (
    <section id="contact" className="split">
      <div>
        <small>06 / Contact</small>
        <h2>Let’s talk.</h2>
        <p>
          Have a project in mind or a role to discuss? I’d love to hear from
          you.
        </p>
        <div className="flex gap-2 items-center my-5">
          <a href={"mailto:" + p.email}>{p.email}</a>
          <button
            aria-label="Copy email"
            onClick={async () => {
              try {
                await navigator.clipboard.writeText(p.email);
                set("Copied!");
              } catch {
                set("Select the email to copy it.");
              }
              setTimeout(() => set(""), 2400);
            }}
          >
            <Copy />
          </button>
        </div>
        <span role="status">{copy}</span>
        <Social />
      </div>
      <form
        className="contactForm"
        onSubmit={(e) => {
          e.preventDefault();
          const d = new FormData(e.currentTarget);
          location.href =
            "mailto:" +
            p.email +
            "?subject=" +
            encodeURIComponent("Portfolio inquiry from " + d.get("name")) +
            "&body=" +
            encodeURIComponent(
              d.get("message") + "\n\n" + d.get("name") + "\n" + d.get("email"),
            );
        }}
      >
        <label>
          Name
          <input required pattern=".*\S.*" name="name" />
        </label>
        <label>
          Email
          <input type="email" required name="email" />
        </label>
        <label>
          Message
          <textarea name="message" required maxLength={1200} rows={4} />
        </label>
        <button className="btn primary">
          Open email draft <ArrowUpRight />
        </button>
        <p>Review and send in your email app.</p>
      </form>
    </section>
  );
}
