
import { getMetaSeo } from '@/utils/metaseo-utils';
import LayoutHappy from '../layout-happy';

export async function generateMetadata({ params: { slug = '' } }: { params: { slug: string } }) {
  const metaSeo = getMetaSeo({});
  return {
    ...metaSeo,
  };
}

export default async function Page({ params: { slug = '' } }: { params: any }) {
  return (
    <LayoutHappy>
      <div></div>
    </LayoutHappy>
  );
}
