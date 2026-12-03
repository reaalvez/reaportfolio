import SectionLabel from "./SectionLabel";
import { card } from "./styles";

const stack = [
  {
    group: "Frontend",
    items: ["Next.js", "React", "TypeScript", "Tailwind CSS", "HTML5", "CSS3", "JavaScript"],
  },
  { group: "Backend", items: ["Python", "FastAPI"] },
  { group: "Databases", items: ["MySQL", "PostgreSQL"] },
  { group: "Tools", items: ["Git", "GitHub", "Docker"] },
];

export default function StackSection() {
  return (
    <section
      className={`${card} relative p-[30px] pb-[18px] max-[620px]:px-5 max-[620px]:py-6`}
      id="stack"
    >
      <SectionLabel>Tech stack</SectionLabel>
      {stack.map((category) => (
        <div
          className="grid grid-cols-[120px_1fr] items-start gap-5 border-t border-[color:var(--line)] py-[19px] max-[620px]:grid-cols-1"
          key={category.group}
        >
          <h3 className="m-0 font-display text-[18px] font-normal">{category.group}</h3>
          <div className="flex flex-wrap gap-[6px]">
            {category.items.map((item) => (
              <span
                className="border border-[rgba(7,28,61,0.07)] bg-cream px-[9px] py-[7px] text-[8px] font-bold"
                key={item}
              >
                {item}
              </span>
            ))}
          </div>
        </div>
      ))}
    </section>
  );
}
