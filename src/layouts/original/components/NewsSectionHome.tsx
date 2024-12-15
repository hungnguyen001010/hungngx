'use client';
import { PostAuthorSectionCard } from '@/app/(public)/_components/client/PostAuthorSectionCard';
import { IPost } from '@/models/post';


const NewsSectionHome = ({ title, posts }: { title: string, posts: IPost[] }) => {

  return (
    <section className="container mx-auto p-4">
      <h2 className="text-2xl font-bold mb-4">{title}</h2>
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        {posts.map((post, index) => (
          <PostAuthorSectionCard key={index} post={post} height={198} smHeight={222} />
        ))}
      </div>
    </section>
  );
};

export default NewsSectionHome;
