import React from 'react';
import LayoutProfile from '../layout-profile';
import BookMarkNews from '../BookMarkNews';


export default async function Page() {
  return (
    <LayoutProfile>
      <BookMarkNews />
    </LayoutProfile>
  );
}