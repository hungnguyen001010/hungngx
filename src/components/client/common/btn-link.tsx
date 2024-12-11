'use client';

import { Button } from '@/components/ui/button';
import { useAuth } from '@/providers/auth';
import { useRouter } from 'next/navigation';

export default function ButtonLink(props) {
  const router = useRouter();
  const { isMobile } = useAuth();
  const href = props.href || '';

  return (
    <Button size={isMobile ? 'sm' : 'lg'} onClick={() => href && router.push(href)} {...props}>
      {props.children}
    </Button>
  );
}
