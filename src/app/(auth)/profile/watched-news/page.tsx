import React from 'react';
import LayoutProfile from '../layout-profile';
import WatchedNews from '../WatchedNews';
import { getPostByCategory } from '@/modules/pages/get-post';


export default async function Page() {
  const posts = await getPostByCategory('0064b137b78342feb72681b316f85c1a');
  return (
    <LayoutProfile>
      <WatchedNews posts={posts} />
    </LayoutProfile>
  );
}