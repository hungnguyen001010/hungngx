'use client';

import VietNameLogoIcon from '@/components/icon/VietNamLogoIcon';
import { useAuth } from '@/providers/auth';

export default function VietNamLogo() {
  const {isMobile} = useAuth();

  return (
    <a href='/' className='h-12'>
      <VietNameLogoIcon className='h-12' alt='logo' size={isMobile ? `small` : 'lg'} />
    </a>
  );
}
