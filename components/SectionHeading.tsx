import { Reveal } from "@/components/Reveal";

type Props = {
  eyebrow: string;
  title: string;
  /** Portion of the title rendered with the creative gradient. */
  highlight?: string;
  description?: string;
  align?: "left" | "center";
};

/** Consistent, premium section header with eyebrow, headline and lead text. */
export function SectionHeading({
  eyebrow,
  title,
  highlight,
  description,
  align = "center",
}: Props) {
  const alignment =
    align === "center" ? "mx-auto text-center items-center" : "items-start text-left";

  return (
    <Reveal className={`flex max-w-2xl flex-col ${alignment}`}>
      <span className="eyebrow">{eyebrow}</span>
      <h2 className="heading mt-5 text-balance text-3xl sm:text-4xl lg:text-[2.75rem] lg:leading-[1.1]">
        {title}
        {highlight ? <span className="text-creative"> {highlight}</span> : null}
      </h2>
      {description ? (
        <p className="mt-4 text-pretty text-base leading-relaxed text-slate-400">
          {description}
        </p>
      ) : null}
    </Reveal>
  );
}
