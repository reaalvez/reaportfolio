import SectionLabel from "./SectionLabel";
import { card, displayHeading } from "./styles";

export default function AboutSection() {
  return (
    <section
      className={`${card} relative min-h-[345px] p-[30px] max-[620px]:px-5 max-[620px]:py-6`}
      id="about"
    >
      <SectionLabel>About</SectionLabel>
      <div className="relative py-[3px] pr-[7%] pb-[15px] pl-[11%] max-[620px]:py-0 max-[620px]:pr-0 max-[620px]:pl-[34px]">
        <span className="absolute top-[-13px] left-0 font-display text-[76px] leading-none text-gold max-[620px]:text-[58px]">
          “
        </span>
        <h2
          className={`${displayHeading} m-0 mb-[25px] text-[clamp(37px,4.4vw,55px)] leading-[1.03] max-[620px]:text-4xl`}
        >
          Curious by nature.
          <br />
          <em className="font-normal text-blue">Driven by craft.</em>
        </h2>
        <p className="max-w-[660px] text-[12px] leading-[1.9] text-muted">
          I learn best by building. My work moves across the stack—from responsive React interfaces
          to Python APIs and structured databases. I care about clear thinking, practical outcomes,
          and the details that make software feel considered.
        </p>
      </div>
    </section>
  );
}
