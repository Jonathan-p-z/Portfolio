import { useTranslations } from 'next-intl';
import SectionHeading from '@/components/ui/SectionHeading';
import { projects, type Project } from '@/data/projects';

// Four explicit columns on large screens (address, symbol, description, tags),
// a single stacked column below. No column spans.
const row =
  'grid gap-x-6 gap-y-2 px-3 py-5 items-baseline lg:grid-cols-[minmax(0,1fr)_minmax(0,1fr)_minmax(0,2fr)_minmax(0,1fr)]';

function Cells({ project, linked }: { project: Project; linked: boolean }) {
  const t = useTranslations('projects');
  const a11y = useTranslations('a11y');
  // On hover the whole row turns yellow, so every cell switches to dark text
  const dark = linked ? 'group-hover:text-bg' : '';
  return (
    <>
      <span className={`text-muted ${dark}`}>{project.address}</span>
      <span className={`text-lg font-semibold text-accent ${dark}`}>
        &lt;{project.id}&gt;
        {linked && (
          <span className="sr-only">
            {' '}
            {t('repo')} {a11y('newTab')}
          </span>
        )}
      </span>
      <span className={`text-pretty text-soft ${dark}`}>{t(`items.${project.id}.desc`)}</span>
      <span className={`text-muted ${dark}`}>{t(`items.${project.id}.tags`)}</span>
    </>
  );
}

export default function Projects() {
  const t = useTranslations('projects');
  return (
    <section id="projets" aria-labelledby="projets-title" className="mx-auto max-w-page px-5 py-[72px] sm:px-10">
      <SectionHeading id="projets-title" title={t('title')} meta={t('meta')} />
      <ul className="border-y-2 border-fg">
        {projects.map((project) => (
          <li key={project.id} className="border-b border-line last:border-b-0">
            {project.repo ? (
              <a
                href={project.repo}
                target="_blank"
                rel="noopener noreferrer"
                className={`${row} group hover:bg-hover hover:text-bg`}
              >
                <Cells project={project} linked />
              </a>
            ) : (
              <div className={row}>
                <Cells project={project} linked={false} />
              </div>
            )}
          </li>
        ))}
      </ul>
    </section>
  );
}
