import { useTranslations } from 'next-intl';
import CopyEmail from '@/components/CopyEmail';
import ExternalLink from '@/components/ui/ExternalLink';
import { GITHUB_URL, LINKEDIN_URL } from '@/data/links';

const outline = 'border-2 border-bg px-6 py-3.5 hover:bg-bg hover:text-fg';

export default function Contact() {
  const t = useTranslations('contact');
  return (
    <section
      id="contact"
      aria-labelledby="contact-title"
      className="on-light border-t-2 border-fg bg-accent px-5 py-[88px] text-bg sm:px-10"
    >
      <div className="mx-auto flex max-w-narrow flex-col gap-7">
        <span className="flex items-center gap-2.5 font-semibold">
          <span aria-hidden="true" className="block h-3 w-3 rounded-full bg-bg" />
          {t('kicker')}
        </span>
        <h2
          id="contact-title"
          className="m-0 font-display text-[clamp(48px,11vw,168px)] font-normal uppercase leading-[0.9]"
        >
          {t('titleLine1')}
          <br />
          {t('titleLine2')}
        </h2>
        <p className="text-pretty m-0 max-w-[34em] text-[17px] font-medium">{t('body')}</p>
        <div className="flex flex-wrap gap-4 font-semibold">
          <CopyEmail
            labels={{ copy: t('copy'), copied: t('copied'), unavailable: t('unavailable'), manual: t('manual') }}
          />
          <ExternalLink href={GITHUB_URL} className={outline}>
            GitHub
          </ExternalLink>
          <ExternalLink href={LINKEDIN_URL} className={outline}>
            LinkedIn
          </ExternalLink>
        </div>
      </div>
    </section>
  );
}
