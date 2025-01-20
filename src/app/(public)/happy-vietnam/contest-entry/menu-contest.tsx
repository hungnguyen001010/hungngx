'use client';

import { MAP_WEB_DOMAIN } from '@/common/constant';
import LinkHref from '@/components/LinkHref';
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

  return (
    <div className='flex flex-col items-center'>
      <Radio.Group defaultValue='Ảnh' value={getValueFromPath(pathname)} buttonStyle='solid'>
        <Radio.Button value='Ảnh'>
          <LinkHref href='contest-entry/photo-contest' type={MAP_WEB_DOMAIN.HAPPY} target='_router'>Dự thi ảnh</LinkHref>
        </Radio.Button>
        <Radio.Button value='Video'>
          <LinkHref href='contest-entry/video-contest' type={MAP_WEB_DOMAIN.HAPPY} target='_router'>Dự thi video</LinkHref>
        </Radio.Button>
        <Radio.Button value='Bộ ảnh'>
          <LinkHref href='contest-entry/photo-album-contest' type={MAP_WEB_DOMAIN.HAPPY} target='_router'>Dự thi bộ ảnh</LinkHref>
        </Radio.Button>
      </Radio.Group>
      {children}
    </div>
  );
};

export default MenuContestEntry;
