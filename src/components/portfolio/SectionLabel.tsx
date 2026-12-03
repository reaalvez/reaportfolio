import type { ReactNode } from "react";
import { sectionLabel } from "./styles";

export default function SectionLabel({
  children,
  className = "",
  tone = "blue",
}: {
  children: ReactNode;
  className?: string;
  tone?: "blue" | "gold";
}) {
  const toneClass = tone === "gold" ? "text-gold" : "text-blue";

  return <div className={`${sectionLabel} ${toneClass} ${className}`}>{children}</div>;
}
