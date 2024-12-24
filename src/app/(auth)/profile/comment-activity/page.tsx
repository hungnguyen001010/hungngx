import React from 'react';
import CommentActivity from '../CommentActivity';
import LayoutProfile from '../layout-profile';


export default async function Page() {
  return (
    <LayoutProfile>
      <CommentActivity />
    </LayoutProfile>
  );
}