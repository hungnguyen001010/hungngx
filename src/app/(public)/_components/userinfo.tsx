'use client';

import React, { useState } from 'react';
import { Avatar, Dropdown, Menu, Space } from 'antd';
import { DownOutlined, LogoutOutlined } from '@ant-design/icons';
import { postLogout } from '@/modules/auth/post-logout';
import { useRouter } from 'next/navigation';
import LoginDefault from './LoginDefault.Icon';
import { TOKEN_COOKIE_NAME } from '@/common/constant';

export function UserInfo({ user }) {


  const handleMenuClick = async (e) => {
    if (e.key == 2) {
      localStorage.removeItem(TOKEN_COOKIE_NAME);
      await postLogout();
      window.open('/', '_self');
    } else if (e.key == 1) {
      window.open('/profile', '_self');
    }
  };

  const menu = (
    <Menu onClick={handleMenuClick}>
      <Menu.Item key="1">
        Thông tin chung
      </Menu.Item>
      <Menu.Item key="2">
        <div><span style={{ marginRight: '10px' }}>Thoát</span><LogoutOutlined /></div>
      </Menu.Item>
    </Menu>
  );

  return (
    <Dropdown overlay={menu} trigger={['click']}>
      <Space>
        {user && user.url ? <img
          width={24}
          height={24}
          style={{
            width: 24,
            height: 24
          }}
          alt="Avatar"
        /> : <LoginDefault />}
        <DownOutlined />
      </Space>
    </Dropdown>
  );
}

