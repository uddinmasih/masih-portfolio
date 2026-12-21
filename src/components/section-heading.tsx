import type { ReactNode } from "react";

type SectionHeadingProps = {
  index: string;
  kicker: string;
  title: ReactNode;
  description?: ReactNode;
  id?: string;
};

export function SectionHeading({ index, kicker, title, description, id }: SectionHeadingProps) {
  return (
    <div className={`section-heading${description ? " section-heading--split" : ""}`}>
      <div className="section-heading__main">
        <p className="eyebrow">
          <span className="eyebrow__index">{index}</span>
          <span className="eyebrow__line" aria-hidden="true" />
          {kicker}
        </p>
        <h2 id={id}>{title}</h2>
      </div>
      {description ? <p className="section-heading__description">{description}</p> : null}
    </div>
  );
}
