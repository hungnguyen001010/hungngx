"use client";

import { Affix } from "antd";
import NestedMenu from "./NestedMenu";
import { MenuOutlined } from "@ant-design/icons";
import { useAuth } from "@/providers/auth";
import { usePathname } from "next/navigation";
import { IMenu } from "@/app/interfaces/types";
import { useState } from "react";
import Sidebar from "./Sidebar/Sidebar";
import React from "react";
import { IMenuSidebar } from "@/models/types";
import { useSettings } from "@/providers/setting";
import { IPageSidebarSetting } from "@/models/websetting";

function getPathname(url) {
    try {
        if (!(url.startsWith("http://") || url.startsWith("https://"))) {
            return url;
        }
        if (!url.includes("vietnam.vn")) {
            return url;
        }
        const urlObj = new URL(url);
        if (
            url == "https://happy.vrviet.vn" ||
            url == "https://happy.vrviet.vn/" ||
            url == "https://happy.vietnam.vn" ||
            url == "https://happy.vietnam.vn/" ||
            url == "https://beta-happy.vietnam.vn" ||
            url == "https://beta-happy.vietnam.vn/"
        ) {
            return "/happy-vietnam";
        }
        return urlObj.pathname;
    } catch (error) {
        return url;
    }
}

const Navigation = ({ menuSidebar, pageSidebar }: { menuSidebar?: IMenuSidebar; pageSidebar?: IPageSidebarSetting }) => {
    const pathname = usePathname();
    const { isMobile } = useAuth();
    const { menu } = useSettings();
    const [isSidebarOpen, setIsSidebarOpen] = useState(false);
    const menuNewItems = [...(menu || [])];
    const newItem = menuNewItems?.slice(1).find(e => {
        return pathname == getPathname(e.linkUrl) || (e.children && e.children?.find(k => pathname == getPathname(k?.linkUrl)) != null);
    });

    if (menuNewItems && menuNewItems[0]) {
        if (newItem) {
            newItem.active = true;
            menuNewItems[0].active = false;
        } else if (pathname != "/") {
            menuNewItems[0].active = false;
        }
    }

    return (
        <React.Fragment>
            <Affix offsetTop={0} style={{ fontSize: "14px" }}>
                <nav className={`bg-white shadow-sm flex-items-center`} style={{ width: "100%", overflowX: "auto", whiteSpace: "nowrap" }}>
                    {isMobile && (
                        <div className="d-flex pl-4 mr-2 w-[24px]" onClick={() => setIsSidebarOpen(true)}>
                            <MenuOutlined />
                        </div>
                    )}
                    <div className="mx-auto pl-4 pr-4">
                        <ul className={`flex pt-4 mb-0 ${isMobile ? "space-x-4" : "space-x-6"}`}>
                            {menuNewItems.map((item, index) => {
                                return (
                                    <li key={index} className="list-none">
                                        <NestedMenu key={index} item={item} />
                                    </li>
                                );
                            })}
                        </ul>
                    </div>
                </nav>
            </Affix>
            {isMobile && isSidebarOpen && (
                <div className="fixed inset-0 bg-black bg-opacity-50 z-40">
                    <Sidebar
                        isOpen={isSidebarOpen}
                        menuSidebar={menuSidebar}
                        pageSidebar={pageSidebar}
                        onClose={() => {
                            setIsSidebarOpen(false);
                        }}
                    />
                </div>
            )}
        </React.Fragment>
    );
};

export default Navigation;
