import { getCategoryBySlug } from '@/modules/categories/get-category';
import { getPostByCategories } from '@/modules/pages/get-post';
import Image from 'next/image';
import { notFound, redirect } from 'next/navigation'
import NewsSection from '../../_components/NewsSection';
import { SectionCard } from '../../_components/client/SectionCard';
import MiniDrawer from '../../_components/MiniDrawer';

export default async function Page({ params: { slug = 'home' } }) {

  const category = await getCategoryBySlug(slug);


  if (!category) {
    return notFound();
  }
  
  if(category.link) {
    return redirect(category.link);
  }

  const posts = await getPostByCategories(category.id, 12);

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
      <MiniDrawer/>
      <h1 style={{
        marginTop: '20px',
        textAlign: 'center',
        color: "#0B0C0D",
        fontFamily: "Merriweather !important",
        fontSize: "33px !important",
        lineHeight: "49.5px !important",
        fontWeight: "700 !important"
      }}>{category.title}</h1>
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
    </div >
  );
}