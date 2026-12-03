import SectionLabel from "./SectionLabel"

const stack = [
  { group: "Frontend", items: ["HTML5", "CSS3", "JavaScript", "React", "TypeScript", "Tailwind CSS"] },
  { group: "Backend", items: ["Python", "FastAPI"] },
  { group: "Databases", items: ["MySQL", "PostgreSQL"] },
  { group: "Tools", items: ["Git", "GitHub", "Docker"] },
]

export default function StackSection() {
  return (
    <section className="card stack-card" id="stack">
      <SectionLabel>Tech stack</SectionLabel>
      <div className="stack-list">
        {stack.map((category) => (
          <div className="stack-row" key={category.group}>
            <h3>{category.group}</h3>
            <div>
              {category.items.map((item) => (
                <span key={item}>{item}</span>
              ))}
            </div>
          </div>
        ))}
      </div>
    </section>
  )
}
