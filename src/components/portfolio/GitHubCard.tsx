import Icon from "./Icon";
import SectionLabel from "./SectionLabel";
import { cardBase, displayHeading } from "./styles";

export default function GitHubCard() {
  return (
    <aside
      className={`${cardBase} relative overflow-hidden bg-blue p-[30px] text-white max-[620px]:px-5 max-[620px]:py-6 after:absolute after:top-[-100px] after:right-[-100px] after:h-[240px] after:w-[240px] after:rounded-full after:border after:border-white/15 after:content-['']`}
    >
      <SectionLabel tone="gold">GitHub</SectionLabel>
      <div className="relative z-[1] text-gold">
        <Icon name="github" size={38} />
      </div>
      <h2
        className={`${displayHeading} relative z-[1] mt-7 mb-3 max-w-[230px] text-[32px] leading-[1.05]`}
      >
        See what I&apos;m building.
      </h2>
      <p className="relative z-[1] text-[10px] leading-[1.7] text-[#cad5e8]">
        Browse my public experiments, source code, and works in progress.
      </p>
      <a
        className="relative z-[1] mt-6 inline-flex items-center gap-[7px] border-b border-white pb-1 text-[8px] font-extrabold uppercase"
        href="https://github.com/reaalvez?tab=repositories"
        target="_blank"
        rel="noreferrer"
      >
        All repositories <Icon name="arrow" size={15} />
      </a>
    </aside>
  );
}
