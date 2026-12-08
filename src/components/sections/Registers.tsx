import { useTranslations } from 'next-intl';
import Panel from '@/components/ui/Panel';
import MaskedText from '@/components/MaskedText';

// Lengths of the masked fields, fixed so nothing leaks through the size
const MASK = { name: 12, school: 20, zone: 18 };

export default function Registers() {
  const t = useTranslations('registers');
  const masked = useTranslations('a11y')('masked');
  return (
    <Panel title={t('title')} aside={t('hint')}>
      <dl className="m-0 grid grid-cols-[auto_minmax(0,1fr)] gap-x-5 gap-y-1.5 px-4 py-[18px] text-[13px]">
        <dt className="text-muted">{t('name')}</dt>
        <dd className="m-0 grid">
          <MaskedText length={MASK.name} label={masked} />
        </dd>
        <dt className="text-muted">{t('lang')}</dt>
        <dd className="m-0">{t('langValue')}</dd>
        <dt className="text-muted">{t('focus')}</dt>
        <dd className="m-0">{t('focusValue')}</dd>
        <dt className="text-muted">{t('school')}</dt>
        <dd className="m-0 grid">
          <MaskedText length={MASK.school} label={masked} />
        </dd>
        <dt className="text-muted">{t('zone')}</dt>
        <dd className="m-0 grid">
          <MaskedText length={MASK.zone} label={masked} />
        </dd>
      </dl>
    </Panel>
  );
}
