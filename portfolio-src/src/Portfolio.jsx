import { useState, useEffect } from "react";

const AVATAR = "data:image/png;base64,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"; // pixel sword profile image

const PROFILE = {
  name: "Niranjan Bhoi",
  initials: "NB",
  role: "Java Backend Developer",
  email: "niranjanbhoi.cp@gmail.com",
  domain: "niranjanbhoi.github.io",
  socials: [
    { label: "GitHub", icon: "github", href: "https://github.com/niranjanbhoi" },
    { label: "LinkedIn", icon: "linkedin", href: "https://linkedin.com/in/niranjanbhoi" },
    { label: "Email", icon: "mail", href: "mailto:niranjanbhoi.cp@gmail.com" },
  ],
};

const ICONS = {
  github: (
    <path d="M9 19c-5 1.5-5-2.5-7-3m14 6v-3.87a3.37 3.37 0 0 0-.94-2.61c3.14-.35 6.44-1.54 6.44-7A5.44 5.44 0 0 0 20 4.77 5.07 5.07 0 0 0 19.91 1S18.73.65 16 2.48a13.38 13.38 0 0 0-7 0C6.27.65 5.09 1 5.09 1A5.07 5.07 0 0 0 5 4.77a5.44 5.44 0 0 0-1.5 3.78c0 5.42 3.3 6.61 6.44 7A3.37 3.37 0 0 0 9 18.13V22" />
  ),
  linkedin: (
    <>
      <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z" />
      <rect x="2" y="9" width="4" height="12" />
      <circle cx="4" cy="4" r="2" />
    </>
  ),
  mail: (
    <>
      <path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z" />
      <polyline points="22,6 12,13 2,6" />
    </>
  ),
};

const EXPERIENCE = [
  {
    title: "Packaged App Development Analyst",
    company: "Accenture, Pune",
    dates: "May 2026 – Present",
    note: "Java Backend Developer. Stack: Java, Spring Boot, PostgreSQL, Snowflake, Docker, AWS Lambda, Jenkins.",
    points: [
      "Delivered 5+ production REST API services, containerized with Docker and shipped through Jenkins CI/CD in an Agile/Scrum team.",
      "Built a Master Data Management sync service as a single source of truth between PostgreSQL and Snowflake, tested with JUnit and Mockito. It removed duplicate manual updates and cut data inconsistencies by 90%.",
      "Built a centralized Notification Engine for configurable portal and email notifications, reducing development effort for new notification features by 70%.",
      "Tuned PostgreSQL with index rebuilds, indexing strategy and query tuning, then added Java caching and asynchronous, parallel processing to speed up legacy portal APIs by 60%.",
      "Migrated the project’s source control platform from GitLab to GitHub.",
    ],
  },
  {
    title: "Associate Software Engineer",
    company: "Accenture, Pune",
    dates: "Apr 2024 – Apr 2026",
    points: [
      "Automated internal workflows with Python and Google Apps Script, cutting manual effort by 85% and saving 5+ hours a week.",
      "Streamlined Google Sheets reporting, removing 90% of repetitive manual updates.",
      "Created utilities that convert XML analytical data into formatted Word documents, cutting report generation time by 60%.",
    ],
  },
];

const PROJECTS = [
  {
    title: "DriveEase",
    dates: "Jan 2025 – Present",
    stack: "Java, Spring Boot, PostgreSQL, React, Docker",
    points: [
      "Full-stack driving school management system that cut manual paperwork by 90%.",
      "RESTful APIs with Spring Boot and JPA/Hibernate for student records, license applications (LL/DL) and instructor schedules, serving about 300 students.",
      "Automated license expiry notifications with Spring Boot scheduling, cutting missed renewals by about 40%.",
      "Dockerized, with JWT authentication and role-based access control.",
    ],
  },
];

const SKILLS = [
  ["Languages", "Java, Python, SQL, JavaScript, HTML/CSS"],
  ["Backend", "Spring Boot, REST APIs, JPA/Hibernate, Maven, Microservices"],
  ["Cloud & DevOps", "AWS Lambda, Docker, Git, Google Cloud Platform"],
  ["CI/CD", "Jenkins, GitHub Actions"],
  ["Testing", "JUnit, Mockito"],
  ["Databases", "PostgreSQL, Snowflake, MongoDB, Firebase"],
  ["Frontend", "React, Material-UI"],
  ["Tools", "IntelliJ IDEA, VS Code, PyCharm"],
];

const ACHIEVEMENTS = [
  "Accenture Expert Award for excellence across multiple technical domains.",
  "Winner of DevFest 2022 – Crack the Code, a coding challenge by Google Developers Group.",
  "Solved 350+ problems on Coding Ninjas and LeetCode.",
];

const INTERESTS = [
  { title: "Photography", text: "I like noticing small things and framing them well. It’s the same eye I use for interface details." },
  { title: "Reading", text: "Books are how I slow down and think about something other than code." },
  { title: "Anime drawing and gaming", text: "I draw anime-style sketches and play games when I want to switch off." },
  { title: "Meeting people", text: "I enjoy talking to new people and making friends, online or in person." },
];

const TERMS = ["REST API services", "REST APIs", "RESTful APIs", "Master Data Management", "Notification Engine", "Google Apps Script", "JPA/Hibernate", "Spring Boot", "PostgreSQL", "AWS Lambda", "Snowflake", "Expert Award", "DevFest 2022", "Jenkins", "CI/CD", "JUnit", "Mockito", "Python", "Docker", "GitHub", "GitLab", "Java", "JWT"];
const esc = t => t.replace(/[.*+?^${}()|[\]\\\/]/g, "\\$&");
const HL_RE = new RegExp("(?<!\\w)(\\d+(?:\\.\\d+)?\\+?%?|" + TERMS.map(esc).join("|") + ")(?![\\w])", "g");
function Hl({ text }) {
  return text.split(HL_RE).map((p, i) => (i % 2 ? <strong className="hl" key={i}>{p}</strong> : p));
}

const CSS = `
@import url("https://fonts.googleapis.com/css2?family=Instrument+Sans:wght@400;500;600&family=Instrument+Serif:ital@1&display=swap");
.pf .hl{font-weight:600;color:var(--fg);background:linear-gradient(transparent 60%,color-mix(in srgb,var(--accent) 26%,transparent) 0)}
.pf{--bg:#fcfcfc;--fg:#1a1a1a;--muted:#6b6b6b;--line:#e8e8e8;--card:#f3f3f2;--accent:#2f5bea;--accent-fg:#fff;--ph:#dfe6f5;
  min-height:100vh;background:var(--bg);color:var(--fg);font:400 16px/1.6 "Instrument Sans",system-ui,-apple-system,"Segoe UI",sans-serif;-webkit-font-smoothing:antialiased}
.pf[data-theme="dark"]{--bg:#121212;--fg:#ececec;--muted:#9a9a9a;--line:#2a2a2a;--card:#1c1c1c;--accent:#7f9cff;--accent-fg:#101010;--ph:#222a3d}
.pf *{box-sizing:border-box}
.pf a{color:inherit;text-decoration-color:var(--line);text-underline-offset:3px;transition:text-decoration-color .2s}
.pf a:hover{text-decoration-color:currentColor}
.pf :focus-visible{outline:2px solid var(--accent);outline-offset:3px;border-radius:4px}
.pf main{max-width:640px;margin:0 auto;padding:72px 24px 48px}
.pf .intro{display:flex;align-items:center;gap:20px;margin-bottom:24px}
.pf .avatar{flex:none;width:88px;height:88px;border-radius:50%;background:var(--ph);display:grid;place-items:center;font-weight:600;font-size:28px;color:var(--accent)}
.pf .avatar img{width:100%;height:100%;border-radius:50%;object-fit:cover;image-rendering:pixelated}
.pf h1{font-size:18px;line-height:1.3;margin:0;font-weight:600;letter-spacing:-.01em;color:var(--fg)}
.pf .role{color:var(--muted);font-size:18px;font-weight:500;line-height:1.3;margin:2px 0 0}
.pf .bio{font-size:17px;line-height:1.75;color:var(--muted);max-width:none}
.pf .bio a{color:var(--fg);font-weight:500;text-decoration:none;border-bottom:1px solid var(--line);transition:border-color .2s}
.pf .bio a:hover{border-bottom-color:var(--fg)}
.pf .bio em{font-family:"Instrument Serif",Georgia,"Times New Roman",serif;font-style:italic;font-size:1.08em;color:var(--fg)}
.pf p{margin:0 0 16px;max-width:60ch}
.pf .social{display:flex;gap:10px;list-style:none;padding:0;margin:28px 0 0}
.pf .social a{color:var(--muted);display:inline-flex;width:44px;height:44px;align-items:center;justify-content:center;border-radius:50%;background:var(--card);transition:color .2s,transform .35s cubic-bezier(.34,1.56,.64,1)}
.pf .social a:hover{color:var(--fg);transform:translateY(-3px)}
.pf .social svg{width:20px;height:20px;fill:none;stroke:currentColor;stroke-width:2;stroke-linecap:round;stroke-linejoin:round}
.pf .mail-inline{display:inline-flex;align-items:center;gap:6px;font-weight:500}
.pf .mi{width:22px;height:22px;border-radius:50%;background:var(--card);display:inline-grid;place-items:center;color:var(--fg)}
.pf .mi svg{width:12px;height:12px;fill:none;stroke:currentColor;stroke-width:2.2;stroke-linecap:round;stroke-linejoin:round}
.pf h2{font-size:15px;font-weight:600;margin:64px 0 12px}
.pf .item{padding:18px 0;border-top:1px solid var(--line)}
.pf .item:last-child{border-bottom:1px solid var(--line)}
.pf .head{display:flex;justify-content:space-between;gap:16px;flex-wrap:wrap}
.pf .head b{font-weight:500}
.pf .meta{color:var(--muted);font-size:14px}
.pf .note{color:var(--muted);font-size:14px;margin:6px 0 0}
.pf ul.pts{margin:10px 0 0;padding-left:18px;font-size:15px}
.pf ul.pts li{margin:0 0 6px;max-width:62ch}
.pf dl{margin:0;border-top:1px solid var(--line)}
.pf .sk{display:grid;grid-template-columns:130px 1fr;gap:12px;padding:10px 0;border-bottom:1px solid var(--line);font-size:15px}
.pf .sk dt{color:var(--muted)}
.pf .sk dd{margin:0}
.pf .sub{color:var(--muted);margin:-6px 0 16px;font-size:15px}
.pf .igrid{display:grid;grid-template-columns:repeat(2,1fr);gap:12px}
.pf .icard{background:var(--card);border-radius:14px;padding:16px;transition:transform .4s cubic-bezier(.34,1.56,.64,1)}
.pf .icard:hover{transform:rotate(-1deg) scale(1.02)}
.pf .icard b{display:block;font-weight:500;margin-bottom:4px}
.pf .icard span{color:var(--muted);font-size:14px;line-height:1.5;display:block}
.pf footer{margin-top:64px;padding-top:20px;border-top:1px solid var(--line);color:var(--muted);font-size:14px;display:flex;justify-content:space-between;align-items:center}
.pf .theme{background:none;border:1px solid var(--line);color:var(--muted);border-radius:999px;padding:0 14px;height:44px;font:inherit;cursor:pointer}
.pf .theme:hover{color:var(--fg)}
@media (max-width:520px){.pf .sk{grid-template-columns:1fr;gap:0}.pf .igrid{grid-template-columns:1fr}}
@media (prefers-reduced-motion:reduce){.pf *{transition:none!important}}
`;

export default function Portfolio() {
  const [theme, setTheme] = useState(null); // null = follow system
  const [system, setSystem] = useState("light");

  useEffect(() => {
    const mq = window.matchMedia("(prefers-color-scheme: dark)");
    const apply = () => setSystem(mq.matches ? "dark" : "light");
    apply();
    mq.addEventListener("change", apply);
    return () => mq.removeEventListener("change", apply);
  }, []);

  const current = theme || system;

  return (
    <div className="pf" data-theme={current}>
      <style>{CSS}</style>
      <main>
        <header className="intro">
          <div className="avatar"><img src={AVATAR} alt={PROFILE.name} /></div>
          <div>
            <h1>{PROFILE.name}</h1>
            <p className="role">{PROFILE.role}</p>
          </div>
        </header>
        <p className="bio">
          I’m a Java backend developer in Pune with 2+ years of experience building scalable REST APIs, microservices
          and data synchronization systems with Java, Spring Boot and PostgreSQL. I <em>care deeply</em> about
          automating manual work and making backend systems faster.
        </p>
        <p className="bio">
          I currently work at Accenture. You can reach me via{" "}
          <a className="mail-inline" href={`mailto:${PROFILE.email}`}>
            <span className="mi" aria-hidden="true">
              <svg viewBox="0 0 24 24">{ICONS.mail}</svg>
            </span>
            email
          </a>.
        </p>
        <ul className="social">
          {PROFILE.socials.map(s => (
            <li key={s.label}>
              <a href={s.href} aria-label={s.label} title={s.label}>
                <svg viewBox="0 0 24 24" aria-hidden="true">{ICONS[s.icon]}</svg>
              </a>
            </li>
          ))}
        </ul>

        <h2>Experience</h2>
        <div>
          {EXPERIENCE.map(j => (
            <article className="item" key={j.title + j.dates}>
              <div className="head"><b>{j.title}</b><span className="meta">{j.dates}</span></div>
              <div className="meta">{j.company}</div>
              {j.note && <p className="note">{j.note}</p>}
              <ul className="pts">{j.points.map(p => <li key={p}><Hl text={p} /></li>)}</ul>
            </article>
          ))}
        </div>

        <h2>Projects</h2>
        <div>
          {PROJECTS.map(pr => (
            <article className="item" key={pr.title}>
              <div className="head"><b>{pr.title}</b><span className="meta">{pr.dates}</span></div>
              <div className="meta">{pr.stack}</div>
              <ul className="pts">{pr.points.map(p => <li key={p}><Hl text={p} /></li>)}</ul>
            </article>
          ))}
        </div>

        <h2>Skills</h2>
        <dl>
          {SKILLS.map(([k, v]) => (
            <div className="sk" key={k}><dt>{k}</dt><dd>{v}</dd></div>
          ))}
        </dl>

        <h2>Achievements</h2>
        <div className="item"><ul className="pts" style={{ marginTop: 0 }}>
          {ACHIEVEMENTS.map(a => <li key={a}><Hl text={a} /></li>)}
        </ul></div>

        <h2>Education</h2>
        <div className="item">
          <div className="head"><b>Savitribai Phule Pune University</b><span className="meta">Aug 2020 – May 2023</span></div>
          <div className="meta">Bachelor of Engineering in Computer Engineering, Pune</div>
        </div>

        <h2>Off the screen</h2>
        <p className="sub">A few glimpses from life beyond the keyboard.</p>
        <div className="igrid">
          {INTERESTS.map(i => (
            <div className="icard" key={i.title}><b>{i.title}</b><span>{i.text}</span></div>
          ))}
        </div>

        <footer>
          <span>{PROFILE.domain}</span>
          <button className="theme" type="button" onClick={() => setTheme(current === "dark" ? "light" : "dark")}>
            Toggle theme
          </button>
        </footer>
      </main>
    </div>
  );
}
