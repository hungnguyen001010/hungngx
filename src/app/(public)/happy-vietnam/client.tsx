"use client";

import React, { useEffect, useState } from "react";
import LatestNews from "./_components/LatestNews";
import { Tabs, TabsProps } from "antd";
import { IHpvnEvent } from "@/models/hpvn";

const ClientCommopment = ({ hpvnEvents }: { hpvnEvents: IHpvnEvent[] }) => {
    return (
        <div className="w-full flex-center">
            <div className="w-full">
                <div className="custom-tabs">
                    <Tabs className="menu-happy" defaultActiveKey="2024" onChange={() => {}} tabBarStyle={{ borderBottom: "none" }}>
                        {hpvnEvents.map((hpvnEvent, idx) => {
                            return (
                                <Tabs.TabPane key={idx} tab={<div className="custom-tab">{hpvnEvent.name}</div>}>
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
