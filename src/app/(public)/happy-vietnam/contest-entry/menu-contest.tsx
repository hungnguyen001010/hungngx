'use client';

import { Radio } from 'antd';
import { usePathname } from 'next/navigation';
import { Link } from 'react-router-dom';

const MenuContestEntry = ({ children }) => {
  const pathname = usePathname();

  const getValueFromPath = (path: string) => {
    if (path.includes('photo-contest')) return 'Ảnh';
    if (path.includes('video-contest')) return 'Video';
    if (path.includes('photo-album-contest')) return 'Bộ ảnh';
    return 'Ảnh'; // Default value
  };

  console.log('pathname', pathname);

  return (
    <div className='flex flex-col items-center'>
      <Radio.Group defaultValue='Ảnh' value={getValueFromPath(pathname)} buttonStyle='solid'>
        <Radio.Button value='Ảnh'>
          <a href='/happy-vietnam/contest-entry/photo-contest'>Dự thi ảnh</a>
        </Radio.Button>
        <Radio.Button value='Video'>
          <a href='/happy-vietnam/contest-entry/video-contest'>Dự thi video</a>
        </Radio.Button>
        <Radio.Button value='Bộ ảnh'>
          <a href='/happy-vietnam/contest-entry/photo-album-contest'>Dự thi bộ ảnh</a>
        </Radio.Button>
      </Radio.Group>
      {children}
    </div>
  );
};

export default MenuContestEntry;
