import Icon from "./Icon";
import SectionLabel from "./SectionLabel";
import { card, displayHeading } from "./styles";

export default function FeaturedProject() {
  return (
    <section
      className={`${card} relative col-span-full p-[30px] pb-0 max-[620px]:px-5 max-[620px]:py-6 max-[620px]:pb-0`}
      id="work"
    >
      <SectionLabel>Featured project</SectionLabel>
      <div className="grid grid-cols-[0.8fr_1.2fr] max-[850px]:grid-cols-1">
        <div className="px-[14px] pt-[10px] pr-10 pb-[38px] max-[850px]:pr-[10%] max-[620px]:px-0 max-[620px]:pt-[3px] max-[620px]:pb-[30px]">
          <div className="text-[7px] font-extrabold tracking-[0.15em] text-gold">
            01 / FULL-STACK
          </div>
          <h2 className={`${displayHeading} mt-3 mb-3 text-[45px]`}>SchedWeave</h2>
          <p className="text-[11px] leading-[1.8] text-muted">
            A self-hosted workspace for keeping schedules organized and structured, combining a
            React frontend, FastAPI services, PostgreSQL, and a dedicated solver worker.
          </p>
          <div className="my-[22px] flex flex-wrap gap-[6px]">
            <span className="border border-[rgba(7,28,61,0.07)] bg-cream px-[9px] py-[7px] text-[8px] font-bold">
              React 19
            </span>
            <span className="border border-[rgba(7,28,61,0.07)] bg-cream px-[9px] py-[7px] text-[8px] font-bold">
              FastAPI
            </span>
            <span className="border border-[rgba(7,28,61,0.07)] bg-cream px-[9px] py-[7px] text-[8px] font-bold">
              PostgreSQL
            </span>
            <span className="border border-[rgba(7,28,61,0.07)] bg-cream px-[9px] py-[7px] text-[8px] font-bold">
              Docker
            </span>
          </div>
          <a
            className="inline-flex items-center gap-[7px] border-b border-navy pb-1 text-[8px] font-extrabold uppercase"
            href="https://github.com/reaalvez/SchedWeave"
            target="_blank"
            rel="noreferrer"
          >
            View repository <Icon name="arrow" size={15} />
          </a>
        </div>
        <div className="relative flex min-h-[345px] items-end overflow-hidden bg-blue px-12 pt-12 after:absolute after:top-[-130px] after:right-[-30px] after:h-[350px] after:w-[170px] after:rotate-[32deg] after:border after:border-white/20 after:content-[''] max-[850px]:min-h-[310px] max-[620px]:mx-[-20px] max-[620px]:min-h-[260px] max-[620px]:px-[22px] max-[620px]:pt-[35px]">
          <div className="relative z-[2] mx-auto mb-0 h-[250px] w-full max-w-[530px] rotate-[-1.5deg] bg-[#f9fafc] shadow-[0_18px_45px_rgba(7,28,61,0.35)] max-[620px]:h-[210px]">
            <div className="flex h-[38px] items-center gap-[5px] border-b border-[#e5e9f0] bg-white px-[14px]">
              <i className="h-[5px] w-[5px] rounded-full bg-gold" />
              <i className="h-[5px] w-[5px] rounded-full bg-[#d8deea]" />
              <i className="h-[5px] w-[5px] rounded-full bg-[#d8deea]" />
              <span className="ml-2 text-[7px] font-extrabold">SchedWeave</span>
            </div>
            <div className="flex h-[calc(100%-38px)]">
              <div className="w-[58px] bg-navy px-3 py-6">
                <b className="mb-[17px] block h-1 w-[27px] bg-white/20" />
                <b className="mb-[17px] block h-1 w-[27px] bg-white/20" />
                <b className="mb-[17px] block h-1 w-[27px] bg-white/20" />
                <b className="mb-[17px] block h-1 w-[27px] bg-white/20" />
              </div>
              <div className="relative grid flex-1 grid-cols-3 grid-rows-2">
                {Array.from({ length: 6 }, (_, index) => (
                  <i className="border-r border-b border-[#e3e7ee]" key={index} />
                ))}
                <span className="absolute top-1/4 left-[12%] w-[43%] bg-blue px-[9px] py-[7px] text-[6px] font-extrabold text-white">
                  Focus block
                </span>
                <span className="absolute right-[8%] bottom-[21%] w-[36%] bg-gold px-[9px] py-[7px] text-[6px] font-extrabold text-white">
                  Build API
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
