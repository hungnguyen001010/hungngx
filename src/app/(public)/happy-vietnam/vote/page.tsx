import { notFound } from 'next/navigation';
import { getAuthorById } from '@/modules/authors/get-author';
import { getMetaSeo } from '@/utils/metaseo-utils';
import { LayoutMain } from '../../layout';
import HeaderHPVN from '../header';
import Vote from '../VotePage';

export async function generateMetadata({ params: { slug = '' } }: { params: { slug: string } }) {
  const metaSeo = getMetaSeo({});
  return {
    ...metaSeo,
  };
}

export default async function Page({ params: { slug = '' } }: { params: any }) {
  return (
    <LayoutMain>
      <div className='w-full'>
        <HeaderHPVN />
        <Vote />
      </div>
    </LayoutMain>
  );
}
