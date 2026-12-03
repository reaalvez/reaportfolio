import Icon from "./Icon"
import SectionLabel from "./SectionLabel"

const principles = [
  { number: "01", icon: "spark" as const, title: "Stay curious", text: "Ask questions, test ideas, and keep learning." },
  { number: "02", icon: "layers" as const, title: "Build with purpose", text: "Choose practical solutions for real needs." },
  { number: "03", icon: "code" as const, title: "Refine details", text: "Make each decision feel intentional." },
]

export default function PrinciplesSection() {
  return (
    <section className="card principles-card">
      <SectionLabel>How I work</SectionLabel>
      <div className="principles">
        {principles.map((principle) => (
          <article key={principle.number}>
            <span>{principle.number}</span>
            <Icon name={principle.icon} size={23} />
            <h3>{principle.title}</h3>
            <p>{principle.text}</p>
          </article>
        ))}
      </div>
    </section>
  )
}
