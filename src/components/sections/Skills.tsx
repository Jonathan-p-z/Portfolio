import { useTranslations } from 'next-intl';
import Panel from '@/components/ui/Panel';
import SectionHeading from '@/components/ui/SectionHeading';
import ExternalLink from '@/components/ui/ExternalLink';
import { skillGroups } from '@/data/skills';
import { ctfProfiles } from '@/data/links';

export default function Skills() {
  const t = useTranslations('skills');
  return (
    <section id="competences" aria-labelledby="competences-title" className="mx-auto max-w-page px-5 py-[72px] sm:px-10">
      <SectionHeading id="competences-title" title={t('title')} meta={t('meta')} />

      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
        {skillGroups.map((group, i) => (
          <Panel key={group.id} title={t(`groups.${group.id}`)} titleAs="h3" tone={i === 0 ? 'accent' : 'light'}>
            <ul className="flex flex-wrap gap-2 px-4 py-5">
              {group.items.map((item) => {
                const label = typeof item === 'string' ? item : t(`items.${item.key}`);
                return (
                  <li key={label} className="border border-muted px-2.5 py-0.5">
                    {label}
                  </li>
                );
              })}
            </ul>
          </Panel>
        ))}
      </div>

      <div className="mt-7 flex flex-wrap items-center gap-x-8 gap-y-4">
        <span className="text-muted">{t('ctf')}</span>
        {ctfProfiles.map((profile) => (
          <ExternalLink
            key={profile.href}
            href={profile.href}
            className="border border-fg px-4 py-1.5 hover:bg-fg hover:text-bg"
          >
            {profile.label}
          </ExternalLink>
        ))}
      </div>
    </section>
  );
}
