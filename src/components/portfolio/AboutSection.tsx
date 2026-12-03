import SectionLabel from "./SectionLabel"

export default function AboutSection() {
  return (
    <section className="card about-card" id="about">
      <SectionLabel>About</SectionLabel>
      <div className="about-inner">
        <span className="quote-mark">“</span>
        <h2>
          Curious by nature.<br />
          <em>Driven by craft.</em>
        </h2>
        <p>
          I learn best by building. My work moves across the stack—from responsive
          React interfaces to Python APIs and structured databases. I care about
          clear thinking, practical outcomes, and the details that make software
          feel considered.
        </p>
      </div>
    </section>
  )
}
