import { getPostBySlug } from '@/modules/pages/get-post';
import { notFound } from 'next/navigation'
import Layout, { Content } from 'antd/es/layout/layout';
import { Header as AntdHeader } from 'antd/lib/layout/layout';
import BreadcrumbNavigation from '@/components/BreadcrumbNavigation/BreadcrumbNavigation';
import ActionBar from './ActionBar';
import TagSection from './TagSection';
import { formatDate } from '@/utils/dayutils';
import { getMetaSeo } from '@/utils/metaseo-utils';
import { LayoutMain } from '../layout';

export async function generateMetadata({ params: { slug = '' } }: { params: { slug: string } }) {
  if (!slug) {
    return getMetaSeo();
  }
  const postDetail = await getPostBySlug(slug);

  if (!postDetail) {
    return getMetaSeo();
  }

  const metaSeo = getMetaSeo(postDetail);

  return {
    ...metaSeo,
  };
}

export default async function Page({ params: { slug = '' } }: { params: { slug: string } }) {
  if (!slug) {
    return notFound();
  }

  const postDetail = await getPostBySlug(slug);

  if (!postDetail) {
    return notFound();
  }


  return (
    <LayoutMain>
      <div className='w-full'>
        <div style={{ maxWidth: '760px', margin: '0px auto' }}>
          <Layout className="mt-6" style={{
            background: 'white'
          }}>
            <div className='w-full flex-center'>
              <div className="mt-5 ml-5 mr-5 container mx-auto w-[760px] max-w-[760px]">
                <BreadcrumbNavigation
                  categories={postDetail.categories}
                />
                <AntdHeader className="bg-white mt-4 pl-0 h-full">
                  <div className="container mx-auto">
                    <h1 className="text-3xl text-gray-900 font-bold mb-4 font-merr-H1">{postDetail.title}</h1>
                    <h3 className="text-3xl text-gray-800 mb-4 font-merr-H3">{postDetail.title}</h3>
                    <div className="text-lg my-4">
                      <div className="text-sm text-gray-900 flex items-center">
                        <img
                          src={postDetail?.author?.avatarUrl}
                          alt={postDetail?.author?.displayName}
                          className="w-6 h-6 rounded-full mr-2"
                          onClick={() => window.open(`/authors/${postDetail?.author.userId}`, '_self')}
                        />
                        <span className="flex items-center gap-2">
                          <span className='finter-caption text-gray-900'>{postDetail?.author?.displayName}</span>
                          <span className='finter-caption text-gray-500'>•</span>
                          <span className='finter-caption text-gray-500'>{formatDate(postDetail?.tsUpdated)}</span>
                        </span>
                      </div>
                    </div>

                  </div>
                </AntdHeader>
                <Content>
                  <div className='flex flex-col gap-4'>
                    <hr className="" />
                    <ActionBar></ActionBar>
                    <div className="container">
                      <div
                        className="text-content"
                        dangerouslySetInnerHTML={{ __html: postDetail.layout.content.replace(/\[ad_\d+\]/g, "") }}
                      >
                      </div>
                    </div>
                    <hr className="" />
                    <ActionBar></ActionBar>
                    <TagSection detailPost={postDetail} />
                    {/* <CommentSection></CommentSection> */}
                  </div>
                </Content>
              </div>
            </div>
          </Layout>

        </div>
        {/* {page.layout.content.map((content) => {
        return (<NewsSection key={content.id} blockLayout={content} tags={page.tags} categories={page.categories} users={page.authors} />)
      })} */}
      </div >
    </LayoutMain>
  );
}