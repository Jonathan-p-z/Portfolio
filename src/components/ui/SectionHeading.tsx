import type { ReactNode } from 'react';

export default function SectionHeading({ id, title, meta }: { id: string; title: string; meta: ReactNode }) {
  return (
    <div className="mb-7 flex flex-wrap items-baseline justify-between gap-3">
      <h2 id={id} className="m-0 font-display text-[clamp(44px,9vw,64px)] font-normal uppercase leading-none">
        {title}
      </h2>
      <span className="text-muted">{meta}</span>
    </div>
  );
}
