import React from 'react';
import { getSession } from '@/modules/auth/get-session';
import { redirect } from 'next/navigation';
import SigninForm from './signin-form';

export default async function Page() {
  const session = await getSession();
  if (session.token) {
    redirect('/');
  }

  return (
    <div className='w-full'>
      <div style={{ display: 'flex' }}>
        <div style={{ flex: 1, height: "100%", maxHeight: "880px" }}>
          <img src="https://static-images.vnncdn.net/vps_images_publish/000001/000003/2024/10/16/song-lung-khung-long-16371.jpg?width=0&s=G3TfgkBa6BHdABRnJr2zDg" alt="Ảnh login" style={{ width: '100%', height: '100%' }} />
        </div>
        <SigninForm />
      </div>
    </div>
  );
}