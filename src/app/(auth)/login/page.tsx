import React from 'react';
import { getSession } from '@/modules/auth/get-session';
import { redirect } from 'next/navigation';
import LoginForm from './login-form';


export default async function Page() {
  const session = await getSession();
  if (session.token) {
    redirect('/');
  }

  return (
    <div className='w-full'>
      <LoginForm />
    </div>
  );
}