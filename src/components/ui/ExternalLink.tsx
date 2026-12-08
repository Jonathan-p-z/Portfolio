import type { ReactNode } from 'react';
import { useTranslations } from 'next-intl';

type Props = { href: string; className?: string; children: ReactNode };

export default function ExternalLink({ href, className, children }: Props) {
  const t = useTranslations('a11y');
  return (
    <a href={href} target="_blank" rel="noopener noreferrer" className={className}>
      {children} <span aria-hidden="true">↗</span>
      <span className="sr-only"> {t('newTab')}</span>
    </a>
  );
}
