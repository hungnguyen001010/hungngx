
'use client';

import LinkHref from '@/components/LinkHref';
import { Layout, Menu } from 'antd';
import { usePathname, useRouter } from 'next/navigation';
import { useEffect, useState } from 'react';

export default function HeaderHPVN() {
  const router = useRouter();
  const pathname = usePathname();
  const [selectedKey, setSelectedKey] = useState<string>('');

  useEffect(() => {
    // Lấy pathname hiện tại để xác định menu nào active
    const currentPath = pathname;

    if (currentPath.startsWith('/happy-vietnam/contest-entry/photo-contest')) {
      setSelectedKey('3');
    } else if (currentPath.startsWith('/happy-vietnam/contest-rules')) {
      setSelectedKey('2');
    } else if (currentPath.startsWith('/happy-vietnam/vote')) {
      setSelectedKey('4');
    } else if (currentPath.startsWith('/happy-vietnam/contest-entry-detail')) {
      setSelectedKey('5');
    } else if (currentPath.startsWith('/happy')) {
      setSelectedKey('1');
    }
  }, [pathname]);

  return (
    <Layout.Header className='bg-white flex items-center justify-center mb-5'>
      <Menu theme='light' mode='horizontal' className='bg-white min-w-[370px]' defaultActiveFirst={true} selectedKeys={[selectedKey]} >
        <Menu.Item key='1'>
          <LinkHref href='/happy-vietnam' title='Tin mới' />
        </Menu.Item>
        <Menu.Item key='2'>
          <LinkHref href='/happy-vietnam/contest-rules' title='Thể lệ cuộc thi' />
        </Menu.Item>
        <Menu.Item key='3'>
          <LinkHref href='/happy-vietnam/contest-entry/photo-contest' title='Dự thi' />
        </Menu.Item>
        <Menu.Item key='4'>
          <LinkHref href='/happy-vietnam/vote' title='Bình chọn' />
        </Menu.Item>
      </Menu>
    </Layout.Header>
  );
}
