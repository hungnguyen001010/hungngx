import NewsSectionHome from '@/layouts/original/components/NewsSectionHome';
import { getPostByCategory, getPostByTag, getPostByTags } from '@/modules/pages/get-post';
import React from 'react';
import { LayoutMain } from './layout';
import EventCalendar from './_components/EventCalendar';
import CarouselEvent from '@/components/client/pages/home/carousel-event';
import { getEvents } from '@/modules/events/get-event';
export default async function Home() {

  const postsMongCo = await getPostByTags(['3c882a881beb40f79f074b8f70ed5be9',
    'ebb2a1f51e5841deb235122025074501',
    '2434dd5df98b4b3bb499b382be70e1e1',
    '802b56d098374eeda27c9b31e20ae0cf',
    '5cd3b8eaa2cd4623bb0c21e244ef44d4',
    '467c7c20f50f4647a8ff46d4f05f9d1c'
  ], 6);

  const postsKyNiem = await getPostByTags([
    '17c902417d3e42b3a74f87b9c5cdd80a',
    'b4df71aee60846818c633137aaedb527',
    'aa7427feb5a04df697212cad8de3d1ae',
    'a16f2a2640c44d139aa09ca78e1b403e',
    'e51004f46f1544d5a59cbf34e6253f41'
  ], 6);

  const postsFigure = await getPostByCategory('1069f4b5ee864bb3bd7d2b462e405882', 6);

  const events = await getEvents();

  return (
    <LayoutMain hero={true}>
      <div className='w-full flex-center'>
        <div className='w-full session-width'>
          <CarouselEvent events={events} />
          <NewsSectionHome title="Tăng cường hợp tác song phương giữa Việt Nam với Mông Cổ, Ireland và Pháp" posts={postsMongCo} />
          <NewsSectionHome title="Kỷ niệm 70 năm Ngày Giải phóng Thủ đô" posts={postsKyNiem} />
          <NewsSectionHome title="Figure" posts={postsFigure} />
        </div>
      </div>
    </LayoutMain>
  );
}
