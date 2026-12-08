import { useTranslations } from 'next-intl';
import Panel from '@/components/ui/Panel';
import MaskedText from '@/components/MaskedText';
import { frames } from '@/data/backtrace';

export default function Backtrace() {
  const t = useTranslations('backtrace');
  const masked = useTranslations('a11y')('masked');
  return (
    <section id="backtrace" aria-labelledby="backtrace-title" className="border-t-2 border-fg bg-surface px-5 py-[72px] sm:px-10">
      <div className="mx-auto grid max-w-narrow items-start gap-14 lg:grid-cols-2">
        <div className="flex flex-col gap-5">
          <span className="text-muted">{t('kicker')}</span>
          <h2
            id="backtrace-title"
            className="m-0 font-display text-[clamp(44px,9vw,64px)] font-normal uppercase leading-none"
          >
            {t('title')}
          </h2>
          <p className="text-pretty m-0 max-w-[28em] text-soft">{t('body')}</p>
        </div>

        <Panel title={t('panel')} className="bg-bg">
          <ol className="flex flex-col gap-3 px-4 py-5">
            {frames.map((frame, i) => (
              // Fixed left column for the frame number, text wraps on the right
              <li key={frame.id} className="grid grid-cols-[2.5rem_minmax(0,1fr)] gap-x-4">
                <span className="text-accent">#{i}</span>
                <span>
                  {/* Masked fields are space separated; the text itself starts with ", " */}
                  {frame.masked?.map((length, j) => (
                    <span key={j}>
                      {j > 0 && ' '}
                      <MaskedText length={length} label={masked} />
                    </span>
                  ))}
                  {t(`items.${frame.id}`)}
                </span>
              </li>
            ))}
          </ol>
        </Panel>
      </div>
    </section>
  );
}
