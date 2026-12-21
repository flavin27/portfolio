import type { ReactNode } from 'react';
import { about, articles, education, experience, profile, projects, skills, ui, type Locale } from '@/content';
import CopyButton from './CopyButton';
import Header from './Header';

const icons = [
  {
    name: 'GitHub',
    url: profile.github,
    path: 'M12 0c-6.626 0-12 5.373-12 12 0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23.957-.266 1.983-.399 3.003-.404 1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576 4.765-1.589 8.199-6.086 8.199-11.386 0-6.627-5.373-12-12-12z',
  },
  {
    name: 'LinkedIn',
    url: profile.linkedin,
    path: 'M0 0v24h24v-24h-24zm8 19h-3v-11h3v11zm-1.5-12.268c-.966 0-1.75-.79-1.75-1.764s.784-1.764 1.75-1.764 1.75.79 1.75 1.764-.783 1.764-1.75 1.764zm13.5 12.268h-3v-5.604c0-3.368-4-3.113-4 0v5.604h-3v-11h3v1.765c1.397-2.586 7-2.777 7 2.476v6.759z',
  },
];

function Section({ id, title, children }: { id: string; title: string; children: ReactNode }) {
  return (
    <section aria-labelledby={id} className="mt-20">
      <h2 id={id} className="mb-8 text-4xl font-bold">{title}</h2>
      {children}
    </section>
  );
}

const Tech = ({ items }: { items: string[] }) =>
  items.length > 0 && <p className="mt-2 text-sm text-muted">{items.join(', ')}</p>;

export default function HomePage({ locale }: { locale: Locale }) {
  const t = ui[locale];
  return (
    <>
      <Header locale={locale} />
      <main className="mx-auto max-w-5xl px-6 pb-24">
        <div className="pt-16 sm:pt-24">
          <div className="flex flex-wrap items-end gap-x-5 gap-y-4">
            <h1 className="text-7xl font-bold sm:text-8xl">Flavio</h1>
            <ul className="flex gap-5 pb-2">
              {icons.map((icon) => (
                <li key={icon.name} className="group relative">
                  <a href={icon.url} aria-label={icon.name} className="block transition-transform duration-300 hover:scale-125 motion-reduce:transition-none">
                    <svg width="48" height="48" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d={icon.path} /></svg>
                  </a>
                  <CopyButton value={icon.url} what={icon.name} labels={t} />
                </li>
              ))}
            </ul>
          </div>
          <p className="mt-3 text-2xl font-medium text-muted sm:text-4xl">{profile.role[locale]}</p>
          <p className="mt-3 text-xl text-muted">PHP / Laravel</p>
        </div>

        <Section id="sobre" title={t.about}>
          <div className="max-w-prose space-y-4 text-lg leading-relaxed">
            {about[locale].map((paragraph) => <p key={paragraph}>{paragraph}</p>)}
            <p className="flex flex-wrap gap-x-6 gap-y-2">
              <a href={profile.cvFile} className="link">{t.cv}</a>
              <a href={`mailto:${profile.email}`} className="link">{profile.email}</a>
            </p>
          </div>
        </Section>

        <Section id="habilidades" title={t.skills}>
          <dl className="space-y-3">
            {skills.map((skill) => (
              <div key={skill.label.pt} className="sm:grid sm:grid-cols-[9rem_1fr]">
                <dt className="font-semibold">{skill.label[locale]}</dt>
                <dd>{skill.items[locale]}</dd>
              </div>
            ))}
          </dl>
        </Section>

        <Section id="experiencia" title={t.experience}>
          <ol className="space-y-9">
            {experience.map((job) => (
              <li key={job.org}>
                <div className="flex flex-wrap items-baseline justify-between gap-x-4">
                  <h3 className="text-xl font-semibold">{job.role[locale]}, {job.org}</h3>
                  <p className="text-sm text-muted">{job.period[locale]}</p>
                </div>
                <ul className="mt-2 max-w-prose list-disc space-y-1 pl-5 leading-relaxed marker:text-muted">
                  {job.points[locale].map((point) => <li key={point}>{point}</li>)}
                </ul>
                <Tech items={job.tech} />
              </li>
            ))}
          </ol>
        </Section>

        <Section id="projetos" title={t.projects}>
          <ul className="space-y-9">
            {projects.map((project) => (
              <li key={project.name}>
                <h3 className="text-xl font-semibold">{project.name}</h3>
                <p className="mt-1 max-w-prose leading-relaxed">{project.description[locale]}</p>
                <Tech items={project.tech} />
                <p className="mt-2 flex flex-wrap gap-x-5 text-sm">
                  <a href={project.repo} className="link" aria-label={`${t.code}: ${project.name}`}>{t.code}</a>
                  {project.extra && (
                    <a href={project.extra.url} className="link" aria-label={`${project.extra.label[locale]}: ${project.name}`}>
                      {project.extra.label[locale]}
                    </a>
                  )}
                </p>
              </li>
            ))}
          </ul>
        </Section>

        <Section id="artigos" title={t.articles}>
          <ul className="space-y-9">
            {articles.map((article) => (
              <li key={article.title.pt}>
                <div className="flex flex-wrap items-baseline justify-between gap-x-4">
                  <h3 className="text-xl font-semibold">{article.title[locale]}</h3>
                  <p className="text-sm text-muted">{article.date[locale]}</p>
                </div>
                <p className="mt-1 max-w-prose leading-relaxed">{article.description[locale]}</p>
                <p className="mt-2 flex flex-wrap gap-x-5 text-sm">
                  {article.links.map((link) => (
                    <a key={link.url} href={link.url} className="link" aria-label={`${link.label[locale]}: ${article.title[locale]}`}>
                      {link.label[locale]}
                    </a>
                  ))}
                </p>
              </li>
            ))}
          </ul>
        </Section>

        <Section id="formacao" title={t.education}>
          <ul className="space-y-5">
            {education.map((item) => (
              <li key={item.school}>
                <div className="flex flex-wrap items-baseline justify-between gap-x-4">
                  <h3 className="text-xl font-semibold">{item.degree[locale]}</h3>
                  <p className="text-sm text-muted">{item.period}</p>
                </div>
                <p>{item.school}</p>
              </li>
            ))}
          </ul>
        </Section>
      </main>
    </>
  );
}
