import { getMetaSeo } from '@/utils/metaseo-utils';
import LatestNews from './LatestNews';
import LayoutHappy from './layout-happy';
import ClientCommopment from './client';

export async function generateMetadata({ params: { slug = '' } }: { params: { slug: string } }) {
  const metaSeo = getMetaSeo({});
  return {
    ...metaSeo,
  };
}

export default async function Page({ params: { slug = '' } }: { params: any }) {
  return (
    <LayoutHappy>
      <ClientCommopment />
    </LayoutHappy>
  );
}
