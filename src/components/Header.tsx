import { useLocale, useTranslations } from 'next-intl';
import { routing } from '@/i18n/routing';

// F1 to F5 are labels only, on purpose: no key handlers, since F1, F3 and F5
// belong to the browser. Each entry is a plain anchor link.
const KEYS = [
  { key: 'F1', href: '#projets', label: 'projects' },
  { key: 'F2', href: '#preuves', label: 'proofs' },
  { key: 'F3', href: '#competences', label: 'skills' },
  { key: 'F4', href: '#backtrace', label: 'backtrace' },
] as const;

// On small screens the bar wraps; growing cells keep every row full width
const cell = 'flex grow items-center border-b border-line lg:grow-0 lg:border-b-0';

export default function Header() {
  const t = useTranslations('nav');
  const a11y = useTranslations('a11y');
  const locale = useLocale();

  return (
    <header className="flex flex-wrap items-stretch justify-between border-b-2 border-fg bg-bg">
      <nav aria-label={a11y('mainNav')} className="flex grow flex-wrap items-stretch lg:grow-0">
        <a href="#top" className={`${cell} gap-2.5 border-r-2 border-r-fg px-6 py-3.5 font-semibold`}>
          <span aria-hidden="true" className="block h-3 w-3 rounded-full bg-accent" />
          yaiito.exe
        </a>
        {KEYS.map(({ key, href, label }) => (
          <a
            key={key}
            href={href}
            className={`${cell} group gap-[1ch] border-r border-r-line px-5 py-3.5 hover:bg-fg hover:text-bg`}
          >
            <span className="text-muted group-hover:text-bg">{key}</span>
            {t(label)}
          </a>
        ))}
      </nav>

      <div className="flex grow flex-wrap items-stretch lg:grow-0">
        <nav aria-label={a11y('langNav')} className={`${cell} gap-[1ch] border-l border-l-line px-5 py-3.5 text-muted`}>
          {routing.locales.map((lng, i) => (
            <span key={lng} className="flex gap-[1ch]">
              {i > 0 && <span aria-hidden="true">/</span>}
              {/* Single page site: the same page in another language is /fr or /en */}
              <a
                href={`/${lng}`}
                hrefLang={lng}
                lang={lng}
                aria-current={lng === locale ? 'page' : undefined}
                className={lng === locale ? 'text-fg' : 'hover:text-fg hover:underline'}
              >
                {lng.toUpperCase()}
                <span className="sr-only"> ({t(lng)})</span>
              </a>
            </span>
          ))}
        </nav>
        <a href="#contact" className="flex grow items-center bg-accent px-6 py-3.5 font-semibold text-bg hover:bg-hover">
          F5 {t('contact')}
        </a>
      </div>
    </header>
  );
}
