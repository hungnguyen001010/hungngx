import React from 'react';
// import PostSection from '@/components/posts/post-section';
import CarouselImage from '@/components/client/pages/home/carousel-image';
import EventCalendar from './_components/EventCalendar';
import NewsSection from './_components/NewsSection';
import FooterSile from './_components/footer-slie';
import { getPageBySlug } from '@/modules/pages/get-page';
import { notFound } from 'next/navigation';
import CarouselVideo from '@/components/client/pages/home/carousel-video';
import MiniDrawer from './_components/MiniDrawer';

export default async function Home() {
  const page = await getPageBySlug('home');

  if (!page || !page.layout) {
    return notFound();
  }

  return (
    <div className='w-full'>
      <CarouselImage />
      <MiniDrawer minRoot={1042} maxRoot={1098} />
      {/* <HeroSection /> */}
      <EventCalendar />
      {page.layout.map((layout, idx) => {
        if (layout.blockType != 'archive') {
          return <div key={idx}></div>;
        }
        return <NewsSection key={layout.id} blockLayout={layout} />;
      })}
      <CarouselVideo />
      <FooterSile />
    </div>
  );
}
