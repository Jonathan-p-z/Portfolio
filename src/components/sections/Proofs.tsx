import { useTranslations } from 'next-intl';
import { proofs } from '@/data/proofs';

export default function Proofs() {
  const t = useTranslations('proofs');
  return (
    <section id="preuves" aria-labelledby="preuves-title" className="border-y-2 border-fg bg-surface">
      <h2 id="preuves-title" className="sr-only">
        {t('title')}
      </h2>
      {/* gap-px over a grey background draws the separators at any column count */}
      <ul className="mx-auto grid max-w-page gap-px bg-line sm:grid-cols-2 xl:grid-cols-4">
        {proofs.map((proof) => (
          <li key={proof.id} className="flex flex-col gap-2.5 bg-surface p-6 sm:p-10">
            <span className="font-display text-[72px] leading-none text-accent">{proof.value}</span>
            <span className="text-pretty text-soft">{t(`items.${proof.id}`)}</span>
          </li>
        ))}
      </ul>
    </section>
  );
}
