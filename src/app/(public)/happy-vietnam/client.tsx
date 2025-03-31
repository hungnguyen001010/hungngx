"use client";

import React, { useEffect, useState } from "react";
import LatestNews from "./_components/LatestNews";
import { Tabs, TabsProps } from "antd";
import { IHpvnEvent } from "@/models/hpvn";

const ClientCommopment = ({ hpvnEvents }: { hpvnEvents: IHpvnEvent[] }) => {
    const [activeKey, setActiveKey] = useState(hpvnEvents?.[0]?.slug || "happy-2025");

    return (
        <div className="w-full flex-center">
            <div className="w-full">
                <div className="custom-tabs">
                    <Tabs
                        className="menu-happy"
                        key={activeKey}
                        defaultActiveKey={activeKey}
                        onChange={key => {
                            setActiveKey(key);
                        }}
                        tabBarStyle={{ borderBottom: "none" }}
                    >
                        {hpvnEvents.map((hpvnEvent, idx) => {
                            return (
                                <Tabs.TabPane key={hpvnEvent.slug} tab={<div className="custom-tab">{hpvnEvent.name}</div>}>
                                    <LatestNews happyEvent={hpvnEvent} />
                                </Tabs.TabPane>
                            );
                        })}
                    </Tabs>
                </div>
            </div>
        </div>
    );
};

export default ClientCommopment;
