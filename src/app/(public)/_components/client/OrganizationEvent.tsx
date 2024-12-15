'use client';

import { Tabs, TabsProps } from "antd";
import { SectionCard3 } from "./SectionCard3";
import { useState } from "react";

function DetailEvent({ events }) {
    const [active, setActive] = useState<string>("all");
    const listaActive = ["all", "running", "prev", "post"]

    const today = new Date();
    today.setHours(0, 0, 0, 0); // Đặt thời gian về 00:00:00

    // Hàm so sánh ngày
    const isSameDay = (date1, date2) => date1.getTime() === date2.getTime();
    const isBeforeToday = date => date < today;
    const isAfterToday = date => date > today;

    // Chuyển chuỗi thành ngày và lọc danh sách
    const eventsPrev = events.filter(event => isBeforeToday(new Date(event.updatedAt)));
    const eventsRunning = events.filter(event => isSameDay(new Date(event.updatedAt), today));
    const eventsPost = events.filter(event => isAfterToday(new Date(event.updatedAt)));


    return (
        <div className="flex flex-col gap-[15px]">
            <div className="font-merr-slice text-[#142A6C]" >
                Events
            </div>
            {/* border: 1px solid #9CA3AF */}
            <div className="flex gap-4 font-inter-text-xs-leading-4-font-medium text-blue-900" >
                <div onClick={() => setActive("all")} className={`shadow border p-[7px_13px] rounded-[15px] shadow-[0px_1px_2px_0px_#0000000D] cp-hover ${active == 'all' ? 'event-org-active' : 'event-org'} `}>Tất cả ({events.length})</div>
                <div onClick={() => setActive("running")} className={`shadow border p-[7px_13px] rounded-[15px] shadow-[0px_1px_2px_0px_#0000000D] cp-hover ${active == 'running' ? 'event-org-active' : 'event-org'} `}>Đang diễn ra ({eventsRunning.length})</div>
                <div onClick={() => setActive("prev")} className={`shadow border p-[7px_13px] rounded-[15px] shadow-[0px_1px_2px_0px_#0000000D] cp-hover ${active == 'prev' ? 'event-org-active' : 'event-org'} `}>Sắp diễn ra ({eventsPrev.length})</div>
                <div onClick={() => setActive("post")} className={`shadow border p-[7px_13px] rounded-[15px] shadow-[0px_1px_2px_0px_#0000000D] cp-hover ${active == 'post' ? 'event-org-active' : 'event-org'} `}>Đã diễn ra ({eventsPost.length})</div>
            </div>
            {/* <section className="container mx-auto">
                <div className="grid grid-cols-1 md:grid-cols-3 gap-4" style={{
                    display: active == 'all' ? 'grid' : 'none'
                }}>
                    {events.map((event, idx) => {
                        return (<SectionCard3 key={idx} post={event} />)
                    })}
                </div>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-4" style={{
                    display: active == 'running' ? 'grid' : 'none'
                }}>
                    {eventsRunning.map((event, idx) => {
                        return (<SectionCard3 key={idx} post={event} />)
                    })}
                </div>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-4" style={{
                    display: active == 'prev' ? 'grid' : 'none'
                }}>
                    {eventsPrev.map((event, idx) => {
                        return (<SectionCard3 key={idx} post={event} />)
                    })}
                </div>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-4" style={{
                    display: active == 'post' ? 'grid' : 'none'
                }}>
                    {eventsPost.map((event, idx) => {
                        return (<SectionCard3 key={idx} post={event} />)
                    })}
                </div>
            </section> */}
        </div>
    )
}


export default function OrganizationEvent({ events }) {
    const items: TabsProps['items'] = [
        {
            key: '1',
            label: 'Sự kiên',
            children: <DetailEvent events={events} />,
        },
        {
            key: '2',
            label: 'Tin tức',
            children: 'Content of Tab Pane 2',
        },

    ];
    return (
        <Tabs defaultActiveKey="1" items={items} size='large' />
    )
}