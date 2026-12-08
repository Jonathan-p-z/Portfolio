import type { ReactNode } from 'react';

type Props = {
  title: ReactNode;
  aside?: ReactNode;
  tone?: 'light' | 'accent';
  titleAs?: 'div' | 'h3';
  className?: string;
  children: ReactNode;
};

export default function Panel({
  title,
  aside,
  tone = 'light',
  titleAs: Title = 'div',
  className = 'bg-surface',
  children,
}: Props) {
  return (
    <div className={`min-w-0 border-2 border-fg ${className}`}>
      <div
        className={`flex flex-wrap justify-between gap-x-4 border-b-2 border-fg px-4 py-2 text-xs font-semibold text-bg ${
          tone === 'accent' ? 'bg-accent' : 'bg-fg'
        }`}
      >
        <Title className="m-0 text-xs font-semibold">{title}</Title>
        {aside && <span>{aside}</span>}
      </div>
      {children}
    </div>
  );
}
