import HomePage from '@/components/HomePage';
import { pageMetadata } from '@/metadata';

export const metadata = pageMetadata('pt');

export default function Page() {
  return <HomePage locale="pt" />;
}
