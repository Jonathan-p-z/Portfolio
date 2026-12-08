import { useTranslations } from 'next-intl';

export default function Footer() {
  const t = useTranslations('footer');
  return (
    <footer className="flex flex-wrap justify-between gap-2 border-t-2 border-fg px-5 py-4 text-[13px] text-muted sm:px-10">
      <span>{t('copy')}</span>
      <span>{t('ret')}</span>
    </footer>
  );
}
