'use client'

import React from 'react';
import { Button, Tooltip } from 'antd';
import {
  ShareAltOutlined,
  LinkOutlined,
  MessageOutlined,
  BookOutlined,
} from '@ant-design/icons';
import GoogleTextLogo from '@/components/Icons/GoogleTextLogo';
import BookOutlinedIcon from './BookOutlinedIcon';

const ActionBar = () => {
  return (
    <div className="grid grid-cols-1 md:grid-cols-2 gap-y-4 md:gap-y-0 items-center text-center md:text-left">
      {/* Follow Button */}
      <div className='w-full'>
        <Button type="default" className="rounded-full h-10" style={{ maxWidth: '300px' }}
          onClick={() => {
            window.open('https://news.google.com/publications/CAAqBwgKMMaVowww6Y2yBA?hl=vi&gl=VN&ceid=VN%3Avi', '_bank')
          }}
        >
          Theo dõi Vietnam.vn trên
          <div className="flex row-span-3 items-center gap-1">
            <GoogleTextLogo></GoogleTextLogo> News
          </div>
        </Button>
      </div>

      {/* Action Icons */}
      <div className="flex justify-center md:justify-end space-x-4">
        <Tooltip title="Share">
          <Button
            shape="circle"
            size='large'
            styles={{ icon: { width: '40px', height: '40px' } }}
            icon={<ShareAltOutlined style={{ fontSize: '18px', height: '40px' }} />}
            style={{ borderColor: '#d9d9d9' }}
          />
        </Tooltip>

        <Tooltip title="Copy Link">
          <Button
            shape="circle"
            size='large'
            styles={{ icon: { width: '40px', height: '40px' } }}
            icon={<LinkOutlined style={{ fontSize: '18px', height: '40px' }} />}
            style={{ borderColor: '#d9d9d9' }}
          />
        </Tooltip>

        <Tooltip title="Bookmark">
          <Button
            shape="circle"
            size='large'
            styles={{ icon: { width: '40px', height: '40px' } }}
            icon={<BookOutlinedIcon />}
            style={{ borderColor: '#d9d9d9' }}
          />
        </Tooltip>

        <Tooltip title="Comments">
          <Button
            shape="circle"
            size='large'
            styles={{ icon: { width: '40px', height: '40px' } }}
            icon={<MessageOutlined style={{ fontSize: '18px', height: '40px' }} />}
            style={{ borderColor: '#d9d9d9' }}
          />
        </Tooltip>
      </div>
    </div>
  );
};

export default ActionBar;
