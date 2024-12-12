'use client';

import React, { useEffect, useState } from 'react';
import { useAuth } from '@/providers/auth';
import { useSelector } from 'react-redux';
import { RootState, useAppDispatch } from '@/store/store';
import { IEventDetail } from '@/models/event';
import { Button, notification } from 'antd';
import { StarOutlined } from '@ant-design/icons';
import ButtonShare from '../../_components/client/ButtonShare';

const StatisticItem = ({ count, label }) => (
    <div className="self-stretch my-auto" role="status" aria-live="polite">
        <span className='font-inter-body-2-trong text-gray-900'>{count}</span>
        {" "}
        <span className="font-inter-body-2-trong text-gray-500">{label}</span>
    </div>
);


export default function BodyEvent({ detailEvent }: { detailEvent: IEventDetail }) {
    const { profile, statusUser } = useAuth();
    const dispatch = useAppDispatch();
    const [loading, setLoading] = useState<boolean>(false);

    useEffect(() => {
        if (statusUser == 'init' || statusUser == 'loading') {
            return;
        }
        // if (profile) {
        //     dispatch(fetchRelationAuthorEventAsync({ id: detailEvent.author.userId }));
        // }

    }, [statusUser, profile, dispatch]);

    const is_follow = false;
    const user = null;

    return (
        <div className="flex flex-wrap gap-4 items-center self-stretch p-4 bg-gray-50 rounded-lg max-w-[760px]">
            <div className="flex flex-1 shrink gap-3 items-center self-stretch my-auto text-sm font-semibold leading-none text-gray-500 basis-0 min-w-[240px]">
                <StatisticItem count={200} label={"người quan tâm"} />
                <span className='text-gray-500'>•</span>
                <StatisticItem count={0} label={"người tham gia"} />
            </div>
            <div className="flex gap-2 items-start self-stretch my-auto min-w-[240px]">
                <div className={`flex flex-col text-sm font-medium leading-none text-gray-500 min-h-[42px] w-[122px]`}>
                    <Button
                        disabled={loading}
                        shape="round"
                        className="flex overflow-hidden flex-1 gap-2 justify-center items-center py-2.5 px-4 bg-white border border-gray-100"
                        icon={<div className={`flex shrink-0 self-stretch my-auto bg-white rounded-3xl border border-gray-300 w-5 h-5`} />}
                        onClick={() => {
                            notification.error({
                                message: 'Error',
                                description: `Tính năng đang phát triển`,
                                duration: 3000,
                            });
                        }}
                    >
                        {"Tham gia"}
                    </Button>
                </div>
                <div className={`flex flex-col text-sm font-medium leading-none text-gray-500 min-h-[42px] w-[125px]`}>
                    {(user && is_follow) ?
                        <Button
                            disabled={loading}
                            shape="round"
                            type='primary'
                            className="flex overflow-hidden flex-1 gap-2 justify-center items-center py-2.5 px-4 bg-white border border-gray-100"
                            icon={<StarOutlined style={{ width: "1.25rem", height: "1.25rem" }} className={`object-contain shrink-0 self-stretch my-auto aspect-square`} />}
                            onClick={() => {
                                setLoading(true);
                                // deleteInteractionsById(is_follow.id)
                                //   .then(data => {
                                //     if (window) {
                                //       window.location.reload();
                                //     }
                                //   })
                                //   .catch(err => {
                                //     setLoading(false);
                                //   });
                            }}
                        >
                            {"Bỏ Quan tâm"}
                        </Button> :
                        <Button
                            disabled={loading}
                            shape="round"
                            className="flex overflow-hidden flex-1 gap-2 justify-center items-center py-2.5 px-4 bg-white border border-gray-100"
                            icon={<StarOutlined style={{ width: "1.25rem", height: "1.25rem" }} className={`object-contain shrink-0 self-stretch my-auto aspect-square`} />}
                            onClick={() => {
                                if (!user) {
                                    notification.error({
                                        message: 'Error',
                                        description: `Vui lòng đăng nhập`,
                                    });
                                    return;
                                }
                                setLoading(true);
                                // addInteractionsEventId({
                                //   doc: {
                                //     relationTo: 'events',
                                //     value: detailEvent.id,
                                //   },
                                //   user: user.id,
                                //   _status: 'published',
                                //   populateBy: 'follow',
                                //   collectionBy: 'events',
                                // })
                                //   .then(data => {
                                //     if (window) {
                                //       window.location.reload();
                                //     }
                                //   })
                                //   .catch(err => {
                                //     setLoading(false);
                                //   });
                            }}
                        >
                            {"Quan tâm"}
                        </Button>}
                </div>
                <ButtonShare shareLink={`https://vrviet.vn/events/${detailEvent.slug}`} />
            </div>
        </div>
    );
}
