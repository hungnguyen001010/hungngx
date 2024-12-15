import { getCategoryBySlug } from '@/modules/categories/get-category';
import { notFound } from 'next/navigation'
import CategoryInfo from './CategoryInfo';
import { LayoutMain } from '../../layout';

export default async function Page({ params: { slug = 'home' } }) {

  const category = await getCategoryBySlug(slug);

  if (!category) {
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
          <CategoryInfo category={category} />
        </div>
      </div >
    </LayoutMain>
  );
}