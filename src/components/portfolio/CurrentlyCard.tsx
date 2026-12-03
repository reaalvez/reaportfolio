import Icon from "./Icon";
import SectionLabel from "./SectionLabel";
import { cardBase } from "./styles";

export default function CurrentlyCard() {
  return (
    <aside
      className={`${cardBase} relative flex min-h-[345px] flex-col overflow-hidden bg-navy p-[30px] text-white max-[620px]:min-h-[330px] max-[620px]:px-5 max-[620px]:py-6`}
    >
      <SectionLabel className="relative z-[2]" tone="gold">
        Currently
      </SectionLabel>
      <div className="relative min-h-[130px] flex-1">
        <div className="absolute top-[42%] left-1/2 h-[135px] w-[135px] -translate-x-1/2 -translate-y-1/2 rounded-full border border-white/15" />
        <div className="absolute top-[42%] left-1/2 h-[205px] w-[205px] -translate-x-1/2 -translate-y-1/2 rounded-full border border-white/15" />
        <span className="absolute top-[42%] left-1/2 flex h-[76px] w-[76px] -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full border-[8px] border-white/[0.08] bg-blue">
          <Icon name="code" size={26} />
        </span>
      </div>
      <div>
        <span className="flex items-center gap-[7px] text-[7px] font-extrabold uppercase tracking-[0.13em] text-gold">
          <i className="h-[6px] w-[6px] rounded-full bg-gold" /> Learning &amp; building
        </span>
        <h3 className="mt-[9px] mb-[5px] font-display text-[23px] font-normal">
          Growing through hands-on work
        </h3>
        <p className="m-0 text-[9px] leading-[1.6] text-[#b9c4d7]">
          Exploring full-stack patterns, better interfaces, and useful software.
        </p>
      </div>
    </aside>
  );
}
