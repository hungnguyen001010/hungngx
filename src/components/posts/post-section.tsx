import PostCard from './card';
import { getPostByCategories } from '@/modules/pages/get-post';

export default async function PostSection() {
  // const posts = await getPostByCategories("home");
  return (
    <div className='flex flex-col gap-8'>
      <div className='flex justify-between items-center'>
        <h3 className='font-semibold text-4xl'>Envent Calendar</h3>
      </div>
      {/* <CarouselPost posts={posts} per={4} /> */}

      <div className='flex justify-between items-center'>
        <h3 className='font-semibold text-4xl'>Kỷ niệm 70 năm Ngày Giải phóng Thủ đô</h3>
        <span>Tất cả</span>
      </div>
      {/* <div className='grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8'>
        {
          posts.map((post, index) => (
            <PostCard key={index} {...post} />
          ))
        }
      </div> */}

    </div>
  );
}