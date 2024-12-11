import React from 'react';
import Image from 'next/image';
import frame1 from '@/assests/images/sample/Frame.png'

export function EventCalendarCard() {
  return (
    <div>
      <div className='flex flex-col gap-4'>
        <Image className='rounded-lg' width={654} height={436} src={frame1} alt='photo' />
        <div className='flex flex-col items-center gap-[10px]'>
          <div className='flex gap-2'>
            <p>Báo người lao động</p>
            <p>10 phút trước</p>
          </div>
          <h3 className='font-medium text-xl leading-6'>Giải du lịch thể thao tổng hợp Bắc Hà (Bac H`Adventure) lần thứ 3</h3>
        </div>
      </div>
    </div>
  );
}