import { getTagBySlug } from '@/modules/tags/get-tag';
import { notFound } from 'next/navigation'
import TagInfo from './TagInfo';
import { LayoutMain } from '../../layout';
import { getMetaSeo } from '@/utils/metaseo-utils';


export async function generateMetadata({ params: { slug = '' } }: { params: { slug: string } }) {
  if (!slug) {
    return getMetaSeo();
  }
  const tag = await getTagBySlug(slug);

  if (!tag) {
    return getMetaSeo();
  }

  const metaSeo = getMetaSeo({
    title: tag.label, description: tag.description, image:tag.label
  });

  return {
    ...metaSeo,
  };
}

export default async function Page({ params: { slug = 'home' } }) {

  const tag = await getTagBySlug(slug);

  if (!tag) {
    return notFound();
  }

  return (
    <LayoutMain>
      <div
        style={{
          background:
            "linear-gradient(rgb(255 255 255 / 30%), rgb(255 255 255 / 100%)), url(https://cdn.vietnam.vn/wp-content/uploads/2024/12/307174817-192089496555314-3083091698311674979-n-55633.jpg)",
          backgroundSize: "100% 900px",
          backgroundRepeat: "no-repeat",
          backgroundPosition: "top"
        }}
      >
        <div className='w-full flex-center'>
          <TagInfo tag={tag} />
        </div>
      </div >
    </LayoutMain>
  );
}