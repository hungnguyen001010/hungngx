import { getCategoryBySlug } from '@/modules/categories/get-category';
import { notFound } from 'next/navigation'
import CategoryInfo from './CategoryInfo';

export default async function Page({ params: { slug = 'home' } }) {

  const category = await getCategoryBySlug(slug);

  if (!category) {
    return notFound();
  }

  return (
    <div
      style={{
        background:
          "linear-gradient(rgb(255 255 255 / 30%), rgb(255 255 255 / 100%)), url(https://vrviet.vn/media/ttxvn-o-quan-chuong-resize-5240.jpg)",
        backgroundSize: "100% 900px",
        backgroundRepeat: "no-repeat",
        backgroundPosition: "top"
      }}
    >
      <div className='w-full flex-center'>
        <CategoryInfo category={category} />
      </div>
    </div >
  );
}