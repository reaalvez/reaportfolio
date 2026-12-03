import Icon from "./Icon";
import SectionLabel from "./SectionLabel";
import { card } from "./styles";

const principles = [
  {
    number: "01",
    icon: "spark" as const,
    title: "Stay curious",
    text: "Ask questions, test ideas, and keep learning.",
  },
  {
    number: "02",
    icon: "layers" as const,
    title: "Build with purpose",
    text: "Choose practical solutions for real needs.",
  },
  {
    number: "03",
    icon: "code" as const,
    title: "Refine details",
    text: "Make each decision feel intentional.",
  },
];

export default function PrinciplesSection() {
  return (
    <section
      className={`${card} relative col-span-full p-[30px] max-[620px]:px-5 max-[620px]:py-6`}
    >
      <SectionLabel>How I work</SectionLabel>
      <div className="grid grid-cols-3 max-[620px]:grid-cols-1">
        {principles.map((principle) => (
          <article
            className="border-l border-[color:var(--line)] px-[30px] pt-[6px] pb-[10px] first:border-0 first:pl-[5px] max-[620px]:border-t max-[620px]:border-l-0 max-[620px]:px-0 max-[620px]:py-6 max-[620px]:first:border-t"
            key={principle.number}
          >
            <span className="mb-[30px] block text-[7px] font-extrabold text-gold max-[620px]:mb-[18px]">
              {principle.number}
            </span>
            <div className="text-blue">
              <Icon name={principle.icon} size={23} />
            </div>
            <h3 className="mt-[14px] mb-[7px] font-display text-[21px] font-normal">
              {principle.title}
            </h3>
            <p className="text-[9px] leading-[1.6] text-muted">{principle.text}</p>
          </article>
        ))}
      </div>
    </section>
  );
}
