
'use client';

import { Card, Layout, Menu, Typography } from 'antd';

const { Header, Content } = Layout;
const { Title } = Typography;
const { Meta } = Card

export default function HeaderHPVN() {
  return (
    <Header className='bg-white flex items-center justify-center mb-5'>
      <Menu theme='light' mode='horizontal' className='bg-white' defaultActiveFirst={true}>
        <Menu.Item key='1'>
          <a href='/happy-vietnam'>Tin mới</a>
        </Menu.Item>
        <Menu.Item key='2'>Thể lệ cuộc thi</Menu.Item>
        <Menu.Item key='3'>
          <a href='/happy-vietnam/contest-entry/photo-contest'>Dự thi</a>
        </Menu.Item>
        <Menu.Item key='4'>
          <a href='/happy-vietnam/vote'>Bình chọn</a>
        </Menu.Item>
      </Menu>
    </Header>
  );
}
