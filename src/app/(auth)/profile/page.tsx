import React from 'react';
import ProfileInfo from './ProfileInfo';
import LayoutProfile from './layout-profile';


export default async function Page() {
  return (
    <LayoutProfile>
      <ProfileInfo />
    </LayoutProfile>
  );
}