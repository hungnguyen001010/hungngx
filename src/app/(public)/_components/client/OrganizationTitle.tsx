'use client';

import { addFollowByAuthor, deleteFollowByAuthor } from '@/modules/interactions/get-follow-client';
import { useAuth } from '@/providers/auth';
import { Button, notification, Tabs, TabsProps } from 'antd';
import { useEffect, useState } from 'react';

export default function OrganizationTitle({ user, author, events, follows }) {
  const is_theodoi = follows.find(e => e.doc.value.id == author.id);
  const [loading, setLoading] = useState<boolean>(false);
    const { t } = useAuth();

  return (
    <div
      className='flex flex-col justify-between items-center container mx-auto gap-3 w-[400px]'
      style={{
        padding: '24px 16px 24px 16px',
      }}
    >
      <img src={'https://vrviet.vn' + author.photo.url} alt={author.photo.alt} className='rounded-full w-[120px] h-[120px]' />
      <h1 className='font-inter-h1-strong text-[#0B0C0D]'>{author.firstName}</h1>
      <div className='w-full flex justify-between'>
        {user && is_theodoi ? (
          <Button
            type='default'
            disabled={loading}
            style={{ width: '40%' }}
            onClick={() => {
              setLoading(true);
              deleteFollowByAuthor(is_theodoi.id)
                .then(data => {
                  if (window) {
                    window.location.reload();
                  }
                })
                .catch(err => {
                  setLoading(false);
                });
            }}
          >
            Bỏ theo dõi
          </Button>
        ) : (
          <Button
            type='primary'
            style={{ width: '40%' }}
            disabled={loading}
            onClick={() => {
              if (!user) {
                notification.error({
                  message: 'Error',
                  description: `Vui lòng đăng nhập`,
                });
                return;
              }
              setLoading(true);
              addFollowByAuthor({
                doc: {
                  relationTo: 'users',
                  value: author.id,
                },
                user: user.id,
                _status: 'published',
                populateBy: 'follow',
                collectionBy: 'users',
              })
                .then(data => {
                  if (window) {
                    window.location.reload();
                  }
                })
                .catch(err => {
                  setLoading(false);
                });
            }}
          >
            Theo dõi
          </Button>
        )}
        <Button type='default' style={{ width: '40%' }}>
          Liên hệ
        </Button>
      </div>
      <div className='w-full grid grid-cols-3 gap-0.5'>
        <div className='text-center border-r border-[#ebebeb]'>
          <h2 className='font-inter-h1-strong'>{follows.length}</h2>
          <p className='font-inter-body-2 text-gray-500'>{t("layout.event.follower")}</p>
        </div>
        <div className='text-center'>
          <h2 className='font-inter-h1-strong'>{events.length}</h2>
          <p className='font-inter-body-2 text-gray-500'>sự kiện</p>
        </div>
        <div className='text-center border-l border-[#ebebeb]'>
          <h2 className='font-inter-h1-strong'>0</h2>
          <p className='font-inter-body-2 text-gray-500'>tin tức</p>
        </div>
      </div>
    </div>
  );
}
