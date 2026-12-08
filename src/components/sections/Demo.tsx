import { useTranslations } from 'next-intl';
import WasmConsole from './WasmConsole';

export default function Demo() {
  const t = useTranslations('demo');
  const labels = {
    tools: t('tools'),
    inputLabel: t('inputLabel'),
    analyze: t('analyze'),
    loading: t('loading'),
    loadError: t('loadError'),
    noInput: t('noInput'),
    errorPrefix: t('errorPrefix'),
    result: t('result'),
  };
  return (
    <section id="demo" aria-labelledby="demo-title" className="on-light bg-fg px-5 py-[72px] text-bg sm:px-10">
      <div className="mx-auto grid max-w-narrow items-center gap-14 lg:grid-cols-2">
        <div className="flex flex-col gap-5">
          <span className="text-[13px] font-semibold">{t('kicker')}</span>
          <h2
            id="demo-title"
            className="m-0 font-display text-[clamp(44px,9vw,64px)] font-normal uppercase leading-none"
          >
            {t('title')}
          </h2>
          <p className="text-pretty m-0 max-w-[30em] text-ink">{t('body')}</p>
        </div>
        {/* Right and bottom margin leave room for the offset shadow */}
        <div className="min-w-0 pb-2.5 pr-2.5">
          <WasmConsole labels={labels} />
        </div>
      </div>
    </section>
  );
}
