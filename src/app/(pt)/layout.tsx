import type { ReactNode } from 'react';
import '@/app/globals.css';
import Document from '@/components/Document';

export default function Layout({ children }: { children: ReactNode }) {
  return <Document lang="pt-BR">{children}</Document>;
}
