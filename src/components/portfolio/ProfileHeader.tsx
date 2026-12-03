"use client";

import { useState } from "react";
import Image from "next/image";
import jennylynPortrait from "../../assets/jennylyn-portrait.jpg";
import Icon from "./Icon";
import { buttonBase, card, displayHeading } from "./styles";

export default function ProfileHeader() {
  const [menuOpen, setMenuOpen] = useState(false);
  const navClass = menuOpen
    ? "pointer-events-auto translate-y-0 opacity-100"
    : "pointer-events-none -translate-y-[5px] opacity-0";

  return (
    <header
      className={`${card} relative grid min-h-[280px] grid-cols-[260px_minmax(0,1fr)] max-[850px]:grid-cols-[210px_minmax(0,1fr)] max-[620px]:grid-cols-1`}
    >
      <button
        className="absolute right-[18px] top-[18px] z-10 flex h-[38px] w-[38px] cursor-pointer items-center justify-center border border-[color:var(--line)] bg-white"
        onClick={() => setMenuOpen((open) => !open)}
        aria-expanded={menuOpen}
        aria-label={menuOpen ? "Close menu" : "Open menu"}
      >
        <Icon name={menuOpen ? "x" : "menu"} />
      </button>
      <nav
        className={`absolute right-[18px] top-[60px] z-[9] flex w-[145px] flex-col border border-[color:var(--line)] bg-white p-2 transition duration-200 ${navClass}`}
        aria-label="Main navigation"
      >
        <a
          className="border-b border-[color:var(--line)] p-[10px] text-[9px] font-bold last:border-0 hover:text-blue"
          href="#about"
          onClick={() => setMenuOpen(false)}
        >
          About
        </a>
        <a
          className="border-b border-[color:var(--line)] p-[10px] text-[9px] font-bold last:border-0 hover:text-blue"
          href="#work"
          onClick={() => setMenuOpen(false)}
        >
          Work
        </a>
        <a
          className="border-b border-[color:var(--line)] p-[10px] text-[9px] font-bold last:border-0 hover:text-blue"
          href="#stack"
          onClick={() => setMenuOpen(false)}
        >
          Stack
        </a>
        <a
          className="border-b border-[color:var(--line)] p-[10px] text-[9px] font-bold last:border-0 hover:text-blue"
          href="#contact"
          onClick={() => setMenuOpen(false)}
        >
          Contact
        </a>
      </nav>
      <div className="relative flex items-center justify-center overflow-hidden border-r border-[color:var(--line)] bg-[#e8ecf3] p-7 after:absolute after:bottom-[-90px] after:right-[-60px] after:h-[170px] after:w-[170px] after:rotate-[-35deg] after:bg-blue after:content-[''] max-[850px]:p-[22px] max-[620px]:min-h-[260px] max-[620px]:border-b max-[620px]:border-r-0">
        <div className="relative z-[1] h-[205px] w-[205px] overflow-hidden border border-[rgba(7,28,61,0.2)] bg-blue shadow-[9px_9px_0_#cda260] max-[850px]:h-[160px] max-[850px]:w-[160px] max-[620px]:h-[205px] max-[620px]:w-[205px]">
          <Image
            className="h-full w-full object-cover [object-position:center_24%]"
            src={jennylynPortrait}
            alt="Jennylyn Rea Alvez"
            preload
          />
        </div>
      </div>
      <div className="flex flex-col justify-between px-[42px] pt-[38px] pb-[30px] max-[850px]:px-7 max-[850px]:pt-8 max-[850px]:pb-[26px] max-[620px]:px-[22px] max-[620px]:pt-7 max-[620px]:pb-6">
        <div>
          <div className="flex items-center gap-3 max-[620px]:pr-[35px]">
            <h1 className={`${displayHeading} m-0 text-[clamp(31px,4vw,44px)] tracking-[-0.035em]`}>
              Jennylyn Rea Alvez
            </h1>
            <span
              className="flex h-[25px] w-[25px] items-center justify-center rounded-full bg-blue text-[6px] font-extrabold tracking-[-0.03em] text-white"
              aria-label="Profile"
            >
              JRA
            </span>
          </div>
          <div className="mt-[11px] mb-4 flex flex-wrap items-center gap-[10px] text-[10px] max-[620px]:flex-col max-[620px]:items-start">
            <strong className="font-extrabold">Aspiring Full-Stack Developer</strong>
            <i className="h-[3px] w-[3px] rounded-full bg-[#c5cad3] max-[620px]:hidden" />
            <span className="inline-flex items-center gap-[5px] text-muted">
              <Icon name="map" size={14} /> Zambales, Philippines
            </span>
            <i className="h-[3px] w-[3px] rounded-full bg-[#c5cad3] max-[620px]:hidden" />
            <span className="inline-flex items-center gap-[5px] border border-[rgba(22,72,158,0.12)] bg-[#f1f5fb] px-2 py-[5px] text-blue">
              <b className="h-[6px] w-[6px] rounded-full bg-gold" /> Open to opportunities
            </span>
          </div>
          <p className="m-0 max-w-[660px] text-[12px] leading-[1.75] text-muted">
            I explore technologies, build software, and turn ideas into practical solutions—with a
            growing focus on modern web development. My main stack is Next.js for the frontend,
            FastAPI for the backend, and PostgreSQL for the database.
          </p>
        </div>
        <div className="mt-[25px] flex items-end justify-between border-t border-[color:var(--line)] pt-[22px] max-[850px]:flex-col max-[850px]:items-start max-[850px]:gap-5 max-[620px]:mt-[22px]">
          <div className="flex max-w-full">
            <div className="flex min-w-[95px] flex-col border-r border-[color:var(--line)] pr-5 pl-0 max-[620px]:min-w-0 max-[620px]:flex-1 max-[620px]:px-[10px]">
              <strong className="text-[17px]">03</strong>
              <span className="mt-[3px] text-[7px] font-bold uppercase tracking-[0.08em] text-muted">
                Public repos
              </span>
            </div>
            <div className="flex min-w-[95px] flex-col border-r border-[color:var(--line)] px-5 max-[620px]:min-w-0 max-[620px]:flex-1 max-[620px]:px-[10px]">
              <strong className="text-[17px]">14</strong>
              <span className="mt-[3px] text-[7px] font-bold uppercase tracking-[0.08em] text-muted">
                Technologies
              </span>
            </div>
            <div className="flex min-w-[95px] flex-col px-5 max-[620px]:min-w-0 max-[620px]:flex-1 max-[620px]:px-[10px]">
              <strong className="text-[17px]">01</strong>
              <span className="mt-[3px] text-[7px] font-bold uppercase tracking-[0.08em] text-muted">
                Featured build
              </span>
            </div>
          </div>
          <div className="flex gap-2 max-[620px]:w-full">
            <a
              className={`${buttonBase} bg-navy px-[17px] py-3 text-white max-[620px]:w-full`}
              href="mailto:alvezjennylynrhea@gmail.com"
            >
              <Icon name="mail" size={15} /> Get in touch
            </a>
            <a
              className="flex h-10 w-10 items-center justify-center border border-[color:var(--line)] bg-cream transition duration-200 hover:-translate-y-0.5"
              href="https://github.com/reaalvez"
              target="_blank"
              rel="noreferrer"
              aria-label="GitHub profile"
            >
              <Icon name="github" size={18} />
            </a>
          </div>
        </div>
      </div>
    </header>
  );
}
