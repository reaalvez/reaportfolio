import Icon from "./Icon";
import SectionLabel from "./SectionLabel";
import { buttonBase, cardBase, displayHeading } from "./styles";

export default function ContactSection() {
  return (
    <section
      className={`${cardBase} relative col-span-full flex items-end justify-between bg-navy p-[42px] text-white max-[620px]:flex-col max-[620px]:items-start max-[620px]:px-5 max-[620px]:py-6`}
      id="contact"
    >
      <div>
        <SectionLabel className="mb-[18px]" tone="gold">
          Let&apos;s connect
        </SectionLabel>
        <h2 className={`${displayHeading} m-0 mb-[10px] text-[clamp(36px,5vw,55px)]`}>
          Have an idea worth building?
        </h2>
        <p className="max-w-[600px] text-[10px] leading-[1.7] text-[#bdc8dc]">
          I&apos;m open to conversations about software, collaboration, and opportunities to learn
          by doing.
        </p>
      </div>
      <a
        className={`${buttonBase} ml-[30px] shrink-0 bg-white px-[17px] py-3 text-navy max-[620px]:mt-[25px] max-[620px]:ml-0 max-[620px]:w-full`}
        href="mailto:alvezjennylynrhea@gmail.com"
      >
        Start a conversation <Icon name="arrow" size={16} />
      </a>
    </section>
  );
}
