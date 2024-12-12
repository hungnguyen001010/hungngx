import FormLogin from '@/components/client/login/form-login';
import { getSession } from '@/modules/auth/get-session';
import { redirect } from 'next/navigation';

export default async function Page() {
  const session = await getSession();
  if (session.token) {
    redirect('/');
  }
  return (
    <div>
    </div>
  );
}