import { notFound } from 'next/navigation';
import { getEventBySlug } from '@/modules/events/get-event';
import { Button, Flex, Layout, Tabs, TabsProps } from 'antd';
import { Header as AntdHeader, Content } from 'antd/lib/layout/layout'; // Alias import for antd Header
import TitleHeroEvent from './TitleHeroEvent';
import BodyEvent from './BodyEvent';
import TitleEvent from './TitleEvent';
import { getMetaSeo } from '@/utils/metaseo-utils';
import NewsSection from '../../_components/NewsSection';
import NewsSectionEvent from './NewsSectionEvent';

export async function generateMetadata({ params: { slug = '' } }: { params: { slug: string } }) {
  if (!slug) {
    return getMetaSeo();
  }
  const detailEvent = await getEventBySlug(slug);

  if (!detailEvent) {
    return getMetaSeo();
  }

  const metaSeo = getMetaSeo({
    ...detailEvent,
    image: detailEvent.thumbUrl
  });

  return {
    ...metaSeo,
  };
}

export default async function Page({ params: { slug = 'home' } }) {
  const detailEvent = await getEventBySlug(slug);

  if (!detailEvent || !detailEvent.content) {
    return notFound();
  }

  return (
    <Flex vertical className='w-full items-center' justify="center">
      <div className='w-full'>
        <div style={{ height: 515, width: 'auto' }}>
          <img src={detailEvent.thumbUrl} style={{ width: '100%', height: '100%', objectFit: 'cover' }}></img>
        </div>
      </div>
      <Layout className="bg-white">
        <div className='w-full flex-center'>
          <div className="container mx-auto px-4 w-full max-w-[792px]">
            <AntdHeader className="bg-white mt-4 px-0 h-full">
              <div className="container mx-auto">
                <h1
                  className='font-merr-title color-title'
                  style={{
                    marginTop: '20px',
                    marginBottom: '20px',
                    textAlign: 'left',
                  }}
                >
                  {detailEvent.title}
                </h1>
                <TitleHeroEvent detailEvent={detailEvent} />
                <TitleEvent detailEvent={detailEvent} />
              </div>
            </AntdHeader>
            <Content>
              <BodyEvent detailEvent={detailEvent} />
            </Content>
          </div>
        </div>
      </Layout>
      <div className='w-full'>
        <NewsSectionEvent author={detailEvent?.author} />
      </div>
    </Flex>
  );

  // const interactions = await getInteractionsByEventId(event.id);

  // console.log('interactions', interactions);

  // const authorFollows = await getFollowByAuthor(author.id);

  // const session = await getSession();
  // const user = session?.user || null;
  // if (!user) {
  //   return notFound();
  // }


  // const user = null;
  // const interactions = [];
  // const authorFollows = [];

  // return (
  //   <div className='w-full'>
  //     <MiniDrawer />
  //     <div style={{ height: 515, width: 'auto' }}>
  //       <img src={'https://vrviet.vn' + event.image.url} style={{ width: '100%', height: '100%', objectFit: 'cover' }} alt={event.image.url} />
  //     </div>
  //     <div className='w-full flex items-center justify-center'>
  //       <EventTitle event={event} user={user} author={author} interactions={interactions} authorFollows={authorFollows} />
  //     </div>
  //     <div style={{ marginTop: '20px', marginBottom: '50px', marginLeft: 'min(15vw, 300px)', marginRight: 'min(20vw, 300px)', textAlign: 'left' }}>
  //       {event.layout.content.map((content: { id: Key; }) => {
  //         return <NewsSection key={content.id} blockLayout={content} tags={event.tags} categories={event.categories} users={event.authors} />;
  //       })}
  //     </div>
  //     <div style={{ marginTop: '20px', marginBottom: '50px', paddingLeft: 'min(15vw, 300px)', paddingRight: 'min(20vw, 300px)', textAlign: 'left', background: '#142A6C' }}>
  //       {event.layout.content.map((content: { id: Key; }) => {
  //         return <NewsSection2 key={content.id} blockLayout={content} tags={event.tags} categories={event.categories} users={event.authors} />;
  //       })}
  //     </div>
  //   </div>
  // );
}
