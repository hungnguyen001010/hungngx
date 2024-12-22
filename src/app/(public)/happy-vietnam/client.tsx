"use client";

import React, { useEffect, useState } from "react";
import LatestNews from "./LatestNews";
import { Tabs, TabsProps } from "antd";
import { IHpvnEvent } from "@/models/hpvn";

const ClientCommopment = () => {
    const hpvn2024: IHpvnEvent = {
        eventId: "123",
        slug: "happy-2024",
        title: "Happy 2024",
        name: "2024",
        running: true,
        tsEnd: 0,
        tsStart: 0
    }
    const hpvn2023: IHpvnEvent = {
        eventId: "456",
        slug: "happy-2023",
        title: "Happy 2023",
        name: "2023",
        running: false,
        tsEnd: 0,
        tsStart: 0
    }

    return (
        <div className="w-full flex-center">
            <div className="w-full">
                <div className="custom-tabs">
                    <Tabs className="menu-happy" defaultActiveKey="2024" onChange={() => { }} tabBarStyle={{ borderBottom: "none" }}>
                        <Tabs.TabPane tab={<div className="custom-tab">2024</div>} key="2024">
                            <LatestNews happyEvent={hpvn2024} />
                        </Tabs.TabPane>
                        <Tabs.TabPane tab={<div className="custom-tab">2023</div>} key="2023">
                            <LatestNews happyEvent={hpvn2023} />
                        </Tabs.TabPane>
                    </Tabs>
                </div>
            </div>

        </div>
    );
};

export default ClientCommopment;
