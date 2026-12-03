import Icon from "./Icon"
import SectionLabel from "./SectionLabel"

export default function ContactSection() {
  return (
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
  )
}
