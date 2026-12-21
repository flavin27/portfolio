import { ui, type Locale } from '@/content';

export default function Header({ locale }: { locale: Locale }) {
  const t = ui[locale];
  const item = 'hover:text-blue-400';
  return (
    <header className="bg-black text-white">
      <a href="#sobre" className="sr-only focus:not-sr-only">{t.skip}</a>
      <nav className="mx-auto flex max-w-5xl flex-wrap justify-end gap-x-4 gap-y-2 px-6 py-5 text-sm sm:gap-x-6 sm:text-lg">
        <a href="#sobre" className={item}>{t.about}</a>
        <a href="#experiencia" className={item}>{t.experience}</a>
        <a href="#projetos" className={item}>{t.projects}</a>
        <a href="#artigos" className={item}>{t.articles}</a>
        <a href="#formacao" className={item}>{t.education}</a>
        {locale === 'pt'
          ? <a href="/en" hrefLang="en" lang="en" aria-label="English" className={item}>EN</a>
          // eslint-disable-next-line @next/next/no-html-link-for-pages -- cada idioma tem seu próprio layout raiz
          : <a href="/" hrefLang="pt-BR" lang="pt-BR" aria-label="Português" className={item}>PT</a>}
      </nav>
    </header>
  );
}
