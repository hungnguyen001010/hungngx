'use client';

import { Button } from '@/components/ui/button';
import { useAuth } from '@/providers/auth';
import { useRouter } from 'next/navigation';

export default function ButtonLink(props) {
  const { isMobile } = useAuth();
  const href = props.href || '';
  const openClick = () => {
    window.open(href, '_self');
  }

  return (
    <Button size={isMobile ? 'sm' : 'lg'} onClick={openClick} {...props}>
      {props.children}
    </Button>
  );
}
