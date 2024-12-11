import { getPostByCategories, getPostBySlug } from '@/modules/pages/get-post';
import Image from 'next/image';
import { notFound } from 'next/navigation';
import NewsSection from '../../_components/NewsSection';
import GoolgeIcon from '../../_components/Google-Icon';
import CommentIcon from '../../_components/Comment-Icon';
import { getPageBySlug } from '@/modules/pages/get-page';
import EventCalendar from '../../_components/EventCalendar';
import MiniDrawer from '../../_components/MiniDrawer';
import { getEventBySlug } from '@/modules/events/get-event';
import { Tabs, TabsProps } from 'antd';
import { CalendarOutlined } from '@ant-design/icons';
import NewsSection2 from '../../_components/NewsSection2';
import { LocationEvent } from '../../_components/client/LocationEvent';
import EventTitle from '../../_components/client/EventTitle';
import { getSession } from '@/modules/auth/get-session';
import { getFollowByAuthor, getInteractionsByEventId } from '@/modules/interactions/get-follow';
import { getAuthorById } from '@/modules/authors/get-author';
import { Key } from 'react';

export default async function Page({ params: { slug = 'home' } }) {
  const event = await getEventBySlug(slug);

  if (!event || !event.content || !event.layout) {
    return notFound();
  }

  const author = await getAuthorById(event.authors[0]?.id);

  if (!author) {
    return notFound();
  }

  // const interactions = await getInteractionsByEventId(event.id);

  // console.log('interactions', interactions);

  // const authorFollows = await getFollowByAuthor(author.id);

  // const session = await getSession();
  // const user = session?.user || null;
  // if (!user) {
  //   return notFound();
  // }


  const user = null;
  const interactions = [];
  const authorFollows = [];

  return (
    <div className='w-full'>
      <MiniDrawer />
      <div style={{ height: 515, width: 'auto' }}>
        <img src={'https://vrviet.vn' + event.image.url} style={{ width: '100%', height: '100%', objectFit: 'cover' }} alt={event.image.url} />
      </div>
      <div className='w-full flex items-center justify-center'>
        <EventTitle event={event} user={user} author={author} interactions={interactions} authorFollows={authorFollows} />
      </div>
      <div style={{ marginTop: '20px', marginBottom: '50px', marginLeft: 'min(15vw, 300px)', marginRight: 'min(20vw, 300px)', textAlign: 'left' }}>
        {event.layout.content.map((content: { id: Key; }) => {
          return <NewsSection key={content.id} blockLayout={content} tags={event.tags} categories={event.categories} users={event.authors} />;
        })}
      </div>
      <div style={{ marginTop: '20px', marginBottom: '50px', paddingLeft: 'min(15vw, 300px)', paddingRight: 'min(20vw, 300px)', textAlign: 'left', background: '#142A6C' }}>
        {event.layout.content.map((content: { id: Key; }) => {
          return <NewsSection2 key={content.id} blockLayout={content} tags={event.tags} categories={event.categories} users={event.authors} />;
        })}
      </div>
    </div>
  );
}
