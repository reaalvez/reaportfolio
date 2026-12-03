import { useState } from "react"
import jennylynPortrait from "./assets/jennylyn-portrait.jpg"

type IconName =
  | "arrow"
  | "code"
  | "github"
  | "layers"
  | "mail"
  | "map"
  | "menu"
  | "spark"
  | "x"

const iconPaths: Record<IconName, React.ReactNode> = {
  arrow: (
    <>
      <path d="M7 17 17 7" />
      <path d="M7 7h10v10" />
    </>
  ),
  code: (
    <>
      <path d="m8 9-3 3 3 3" />
      <path d="m16 9 3 3-3 3" />
      <path d="m14 5-4 14" />
    </>
  ),
  github: (
    <path d="M15 22v-4a4.8 4.8 0 0 0-1-3.5c3.3-.4 6.8-1.6 6.8-7A5.4 5.4 0 0 0 19.3 4 5 5 0 0 0 19.2.5S18 0 15 2a13.4 13.4 0 0 0-7 0C5 .1 3.8.5 3.8.5A5 5 0 0 0 3.7 4a5.4 5.4 0 0 0-1.5 3.7c0 5.4 3.5 6.6 6.8 7A4.8 4.8 0 0 0 8 18v4m-5-4c3 0 3 2 5 2" />
  ),
  layers: (
    <>
      <path d="m12 2 9 5-9 5-9-5 9-5Z" />
      <path d="m3 12 9 5 9-5" />
      <path d="m3 17 9 5 9-5" />
    </>
  ),
  mail: (
    <>
      <rect width="20" height="16" x="2" y="4" rx="2" />
      <path d="m22 7-8.9 5.7a2 2 0 0 1-2.2 0L2 7" />
    </>
  ),
  map: (
    <>
      <path d="M20 10c0 5-5.5 10.2-7.4 11.8a1 1 0 0 1-1.2 0C9.5 20.2 4 15 4 10a8 8 0 0 1 16 0Z" />
      <circle cx="12" cy="10" r="2.5" />
    </>
  ),
  menu: (
    <>
      <path d="M4 7h16" />
      <path d="M4 12h16" />
      <path d="M4 17h16" />
    </>
  ),
  spark: (
    <path d="m12 3-1.2 4.1a5.2 5.2 0 0 1-3.7 3.7L3 12l4.1 1.2a5.2 5.2 0 0 1 3.7 3.7L12 21l1.2-4.1a5.2 5.2 0 0 1 3.7-3.7L21 12l-4.1-1.2a5.2 5.2 0 0 1-3.7-3.7L12 3Z" />
  ),
  x: (
    <>
      <path d="m6 6 12 12" />
      <path d="M18 6 6 18" />
    </>
  ),
}

function Icon({ name, size = 18 }: { name: IconName; size?: number }) {
  return (
    <svg aria-hidden="true" fill="none" height={size} viewBox="0 0 24 24" width={size}>
      <g stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.8">
        {iconPaths[name]}
      </g>
    </svg>
  )
}

const stack = [
  { group: "Frontend", items: ["HTML5", "CSS3", "JavaScript", "React", "TypeScript", "Tailwind CSS"] },
  { group: "Backend", items: ["Python", "FastAPI"] },
  { group: "Databases", items: ["MySQL", "PostgreSQL"] },
  { group: "Tools", items: ["Git", "GitHub", "Docker"] },
]

function SectionLabel({ children }: { children: React.ReactNode }) {
  return <div className="section-label">{children}</div>
}

export default function App() {
  const [menuOpen, setMenuOpen] = useState(false)

  return (
    <div className="site-shell" id="top">
      <main className="portfolio-wrap">
        <header className="profile-card">
          <button
            className="menu-button"
            onClick={() => setMenuOpen((open) => !open)}
            aria-expanded={menuOpen}
            aria-label={menuOpen ? "Close menu" : "Open menu"}
          >
            <Icon name={menuOpen ? "x" : "menu"} />
          </button>
          <nav className={menuOpen ? "quick-nav open" : "quick-nav"} aria-label="Main navigation">
            <a href="#about" onClick={() => setMenuOpen(false)}>About</a>
            <a href="#work" onClick={() => setMenuOpen(false)}>Work</a>
            <a href="#stack" onClick={() => setMenuOpen(false)}>Stack</a>
            <a href="#contact" onClick={() => setMenuOpen(false)}>Contact</a>
          </nav>

          <div className="portrait-panel">
            <div className="portrait-box">
              <img
                src={jennylynPortrait}
                alt="Jennylyn Rea Alvez"
              />
            </div>
          </div>

          <div className="profile-main">
            <div>
              <div className="profile-title">
                <h1>Jennylyn Rea Alvez</h1>
                <span className="verified" aria-label="Profile">JRA</span>
              </div>
              <div className="profile-meta">
                <strong>Aspiring Full-Stack Developer</strong>
                <i />
                <span><Icon name="map" size={14} /> Zambales, Philippines</span>
                <i />
                <span className="available"><b /> Open to opportunities</span>
              </div>
              <p className="profile-bio">
                I explore technologies, build software, and turn ideas into practical
                solutions—with a growing focus on modern web development.
              </p>
            </div>

            <div className="profile-footer">
              <div className="stats">
                <div><strong>03</strong><span>Public repos</span></div>
                <div><strong>13</strong><span>Technologies</span></div>
                <div><strong>01</strong><span>Featured build</span></div>
              </div>
              <div className="profile-actions">
                <a className="button primary" href="mailto:alvezjennylynrhea@gmail.com">
                  <Icon name="mail" size={15} /> Get in touch
                </a>
                <a className="icon-button" href="https://github.com/reaalvez" target="_blank" rel="noreferrer" aria-label="GitHub profile">
                  <Icon name="github" size={18} />
                </a>
              </div>
            </div>
          </div>
        </header>

        <div className="bento-grid">
          <section className="card about-card" id="about">
            <SectionLabel>About</SectionLabel>
            <div className="about-inner">
              <span className="quote-mark">“</span>
              <h2>Curious by nature.<br /><em>Driven by craft.</em></h2>
              <p>
                I learn best by building. My work moves across the stack—from
                responsive React interfaces to Python APIs and structured databases.
                I care about clear thinking, practical outcomes, and the details that
                make software feel considered.
              </p>
            </div>
          </section>

          <aside className="card now-card">
            <SectionLabel>Currently</SectionLabel>
            <div className="now-graphic">
              <div className="orbit orbit-one" />
              <div className="orbit orbit-two" />
              <span><Icon name="code" size={26} /></span>
            </div>
            <div>
              <span className="status-line"><i /> Learning & building</span>
              <h3>Growing through hands-on work</h3>
              <p>Exploring full-stack patterns, better interfaces, and useful software.</p>
            </div>
          </aside>

          <section className="card project-card" id="work">
            <SectionLabel>Featured project</SectionLabel>
            <div className="project-layout">
              <div className="project-copy">
                <div className="project-number">01 / FULL-STACK</div>
                <h2>SchedWeave</h2>
                <p>
                  A self-hosted workspace for keeping schedules organized and
                  structured, combining a React frontend, FastAPI services,
                  PostgreSQL, and a dedicated solver worker.
                </p>
                <div className="tag-list">
                  <span>React 19</span><span>FastAPI</span><span>PostgreSQL</span><span>Docker</span>
                </div>
                <a className="text-link" href="https://github.com/reaalvez/SchedWeave" target="_blank" rel="noreferrer">
                  View repository <Icon name="arrow" size={15} />
                </a>
              </div>
              <div className="project-visual">
                <div className="schedule-ui">
                  <div className="ui-top"><i /><i /><i /><span>SchedWeave</span></div>
                  <div className="ui-body">
                    <div className="ui-side"><b /><b /><b /><b /></div>
                    <div className="ui-grid">
                      {[0, 1, 2, 3, 4, 5].map((item) => <i key={item} />)}
                      <span className="event one">Focus block</span>
                      <span className="event two">Build API</span>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </section>

          <section className="card stack-card" id="stack">
            <SectionLabel>Tech stack</SectionLabel>
            <div className="stack-list">
              {stack.map((category) => (
                <div className="stack-row" key={category.group}>
                  <h3>{category.group}</h3>
                  <div>
                    {category.items.map((item) => <span key={item}>{item}</span>)}
                  </div>
                </div>
              ))}
            </div>
          </section>

          <aside className="card github-card">
            <SectionLabel>GitHub</SectionLabel>
            <Icon name="github" size={38} />
            <h2>See what I&apos;m building.</h2>
            <p>Browse my public experiments, source code, and works in progress.</p>
            <a href="https://github.com/reaalvez?tab=repositories" target="_blank" rel="noreferrer">
              All repositories <Icon name="arrow" size={15} />
            </a>
          </aside>

          <section className="card principles-card">
            <SectionLabel>How I work</SectionLabel>
            <div className="principles">
              <article>
                <span>01</span><Icon name="spark" size={23} />
                <h3>Stay curious</h3><p>Ask questions, test ideas, and keep learning.</p>
              </article>
              <article>
                <span>02</span><Icon name="layers" size={23} />
                <h3>Build with purpose</h3><p>Choose practical solutions for real needs.</p>
              </article>
              <article>
                <span>03</span><Icon name="code" size={23} />
                <h3>Refine details</h3><p>Make each decision feel intentional.</p>
              </article>
            </div>
          </section>

          <section className="card contact-card" id="contact">
            <div>
              <SectionLabel>Let&apos;s connect</SectionLabel>
              <h2>Have an idea worth building?</h2>
              <p>I&apos;m open to conversations about software, collaboration, and opportunities to learn by doing.</p>
            </div>
            <a className="button light" href="mailto:alvezjennylynrhea@gmail.com">
              Start a conversation <Icon name="arrow" size={16} />
            </a>
          </section>
        </div>

        <footer>
          <strong>JRA<span>.</span></strong>
          <p>Designed & built with intention.</p>
          <p>© 2025 Jennylyn Rea Alvez</p>
        </footer>
      </main>
    </div>
  )
}
