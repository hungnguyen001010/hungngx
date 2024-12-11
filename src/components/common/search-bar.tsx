'use client';

import { useAuth } from '@/providers/auth';
import React from 'react';
import { GoSearch } from 'react-icons/go';

export interface SearchBarProps {
  placeHolder: string;
}

export function SearchBar(props: SearchBarProps) {
  const { isMobile } = useAuth();
  const handleOnChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    // console.log(e.target.value);
  };

  if (isMobile) {
    return (
      <div className='font-inter-body-base flex-center rounded-lg w-[32px] h-[32px]'>
        <GoSearch className='w-6 h-6' />
      </div>
    );
  }

  return (
    <div className='font-inter-body-base flex-center bg-gray-100 rounded-lg px-4 py-2 w-[400px] h-[40px]'>
      <GoSearch className='w-6 h-6' />
      <input className='ml-2 w-full bg-transparent focus:outline-none placeholder-gray-500' placeholder={props?.placeHolder || 'Tìm kiếm nội dung...'} onChange={handleOnChange} />
    </div>
  );
}
