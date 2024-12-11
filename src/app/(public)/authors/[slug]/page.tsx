import { getTagBySlug } from '@/modules/tags/get-tag';
import { getPostByFigures, getPostByTags, getPostByUsers } from '@/modules/pages/get-post';
import { notFound } from 'next/navigation'
import { SectionCard } from '../../_components/client/SectionCard';
import MiniDrawer from '../../_components/MiniDrawer';
import { getAuthorById, getAuthorBySlug } from '@/modules/authors/get-author';
import FooterSile from '../../_components/footer-slie';

export default async function Page({ params: { slug = '' } }) {

  if (!slug) {
    return notFound();
  }

  const author = await getAuthorBySlug(slug);

  console.log('author', author);

  if (!author) {
    return notFound();
  }

  const posts = await getPostByFigures(author.id);

  const url = author?.coverPhoto?.url || author?.photo?.url

  return (
    <div className='w-full'>
      <MiniDrawer />
      <div style={{ height: 515, width: 'auto' }}>
        <img src={"https://vrviet.vn" + url} style={{ width: "100%", height: "100%", objectFit: "cover" }} alt={url} />
      </div>
      <div style={{ marginTop: '20px', marginBottom: '50px', marginLeft: 'min(15vw, 300px)', marginRight: 'min(20vw, 300px)', textAlign: 'left' }}>
        <section className="container mx-auto p-4">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <SectionCard post={posts[0]} />
            <SectionCard post={posts[1]} />
            <SectionCard post={posts[2]} />
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <SectionCard post={posts[3]} />
            <SectionCard post={posts[4]} />
            <SectionCard post={posts[5]} />
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <SectionCard post={posts[6]} />
            <SectionCard post={posts[7]} />
            <SectionCard post={posts[8]} />
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <SectionCard post={posts[9]} />
            <SectionCard post={posts[10]} />
            <SectionCard post={posts[11]} />
          </div>
        </section>
      </div>
      <FooterSile />
    </div>

  );
}