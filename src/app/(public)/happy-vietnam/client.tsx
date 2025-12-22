"use client";

import React, { useEffect, useState } from "react";
import LatestNews from "./_components/LatestNews";
import { Tabs } from "antd";
import { IHpvnEvent } from "@/models/hpvn";

const ClientCommopment = ({ hpvnEvents }: { hpvnEvents: IHpvnEvent[] }) => {
    const [activeKey, setActiveKey] = useState(hpvnEvents?.[0]?.slug || "happy-2025");

    useEffect(() => {
        if (typeof window === "undefined") return;

        const handleHashChange = () => {
            const hash = window.location.hash?.replace("#", "");
            if (hash) setActiveKey(hash);
        };

        handleHashChange(); // Lấy hash ban đầu
        window.addEventListener("hashchange", handleHashChange);

        return () => {
            window.removeEventListener("hashchange", handleHashChange);
        };
    }, []);

    const items = hpvnEvents.map(event => ({
        key: event.slug,
        label: <div className="custom-tab">{event.name}</div>,
        children: <LatestNews happyEvent={event} />,
    }));

    return (
        <div className="w-full flex-center">
            <div className="w-full">
                <div className="custom-tabs">
                    <Tabs
                        className="menu-happy"
                        activeKey={activeKey}
                        items={items}
                        onChange={key => {
                            setActiveKey(key);
                            window.location.hash = key;
                        }}
                        tabBarStyle={{ borderBottom: "none" }}
                    />
                </div>
            </div>
        </div>
    );
};

export default ClientCommopment;
