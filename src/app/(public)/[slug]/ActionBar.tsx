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
    <div className="action-bar">
      {/* Follow Button */}
      <Button type="default" className="rounded-full h-10">
        Theo dõi Vietnam.vn trên
        <div className="flex row-span-3 items-center gap-1">
          <GoogleTextLogo></GoogleTextLogo> News
        </div>
      </Button>

      {/* Action Icons */}
      <div className="flex justify-end space-x-4">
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
