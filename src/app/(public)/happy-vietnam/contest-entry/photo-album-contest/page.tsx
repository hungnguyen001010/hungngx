import { notFound } from 'next/navigation';
import { getAuthorById } from '@/modules/authors/get-author';
import { getMetaSeo } from '@/utils/metaseo-utils';
import PhotoCollectionContestForm from '../../ContestEntry/PhotoCollectionContest';
export async function generateMetadata({ params: { slug = '' } }: { params: { slug: string } }) {
  const metaSeo = getMetaSeo({});
  return {
    ...metaSeo,
  };
}

export default async function Page({ params: { slug = '' } }: { params: any }) {
  return <PhotoCollectionContestForm />;
}
