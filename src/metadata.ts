import type { Metadata } from 'next';
import { profile, ui, type Locale } from './content';

export function pageMetadata(locale: Locale): Metadata {
  const { description } = ui[locale];
  const title = `${profile.name} | ${profile.role[locale]}`;
  const url = locale === 'pt' ? '/' : '/en';
  return {
    metadataBase: new URL(profile.site),
    title,
    description,
    alternates: { canonical: url, languages: { 'pt-BR': '/', en: '/en' } },
    openGraph: { title, description, url, type: 'website', locale: locale === 'pt' ? 'pt_BR' : 'en_US' },
  };
}
