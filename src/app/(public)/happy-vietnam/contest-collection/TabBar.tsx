"use client";

import { IHpvnEvent } from "@/models/hpvn";
import { Tabs } from "antd";
import { useEffect, useState } from "react";
import CollectionDetail from "./CollectionDetail";

interface Props {
    data: IHpvnEvent[];
}
const TabBar: React.FC<Props> = ({ data }) => {
    const [activeKey, setActiveKey] = useState(data?.[0]?.slug || "happy-2025");

    useEffect(() => {
        if (typeof window === "undefined") {
            return;
        }

        const handleHashChange = () => {
            setActiveKey(window.location.hash?.split("#")[1]);
        };

        handleHashChange(); // lấy lần đầu khi component mount
        window.addEventListener("hashchange", handleHashChange);

        return () => {
            window.removeEventListener("hashchange", handleHashChange);
        };
    }, []);

    const changeHash = (newHash: string) => {
        window.location.hash = newHash;
    };

    return (
        <div className="w-full flex-center">
            <div className="w-full">
                <div className="custom-tabs">
                    <Tabs
                        className="menu-happy"
                        key={activeKey}
                        defaultActiveKey={activeKey}
                        onChange={key => {
                            changeHash(key);
                        }}
                        tabBarStyle={{ borderBottom: "none" }}
                    >
                        {data.map((hpvnEvent, idx) => {
                            return (
                                <Tabs.TabPane key={hpvnEvent.slug} tab={<div className="custom-tab">{hpvnEvent.name}</div>}>
                                    <CollectionDetail data={hpvnEvent} />
                                </Tabs.TabPane>
                            );
                        })}
                    </Tabs>
                </div>
            </div>
        </div>
    );
};
export default TabBar;
