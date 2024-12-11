import React from 'react';
import Image from 'next/image';
import logo from '../_images/logovietnamvn-300x11.png';
import { SearchBar } from '@/components/common/search-bar';
import { ChangeLang } from '@/components/common/change-lang';
import Menu from '@/components/common/menu';
import ButtonLogin from '@/components/client/common/button-login';
import { getSession } from '@/modules/auth/get-session';
import { UserInfo } from './userinfo';
import AuthenTitle from './authen-title';
import VietNamLogo from './client/VietNamLogo';

export function Header() {
  return (
    <div className='w-full'>
      <div className='py-4 px-[30px]'>
        <div className='flex items-center justify-between'>
          <VietNamLogo />
          <div className='flex gap-4'>
            <SearchBar placeHolder='Tìm kiếm nội dung...' />
            <ChangeLang />
            <AuthenTitle />
          </div>
        </div>
      </div>
      <div className='w-full'>
        <Menu />
      </div>
    </div>
  );
}
