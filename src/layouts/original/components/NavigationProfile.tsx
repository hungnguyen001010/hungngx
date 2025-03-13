"use client";

import { Affix } from "antd";
import NestedMenu from "./NestedMenu";
import { MenuOutlined } from "@ant-design/icons";
import { useAuth } from "@/providers/auth";
import { usePathname } from "next/navigation";
import { IMenu } from "@/app/interfaces/types";

const menuItems: IMenu[] = [
    {
        label: "Thông tin tài khoản",
        openNewTab: false,
        linkUrl: "/profile",
        children: [],
        active: true,
        menuId: "67053ea9c8fec34af8bea30b",
    },
    {
        label: "Hoạt động bình luận",
        openNewTab: true,
        linkUrl: "/profile/comment-activity",
        children: [],
        menuId: "67053edbc8fec34af8bea30c",
    },
    {
        label: "Tin đã xem",
        openNewTab: true,
        linkUrl: "/profile/watched-news",
        children: [],
        menuId: "67053f0fc8fec34af8bea30d",
    },
    {
        label: "Tin đã lưu",
        openNewTab: false,
        linkUrl: "/profile/bookmark-news",
        children: [],
        menuId: "6705417ec8fec34af8bea314",
    },
    // {
    //     label: "Sự kiện đã gửi",
    //     openNewTab: false,
    //     linkUrl: "/profile/bookmark-events",
    //     children: [],
    //     menuId: "67053f0fc8fec34af8bea30d",
    // },
    {
        label: "Sự kiện đang theo dõi",
        openNewTab: false,
        linkUrl: "/profile/bookmark-events",
        children: [],
        menuId: "67053f0fc8fec34af8bea30d",
    },
];

const NavigationProfile = () => {
    const { isMobile } = useAuth();

    const pathname = usePathname();

    const menuNewItems = [...(menuItems || [])];
    const newItem = menuNewItems.slice(1).find(e => pathname.startsWith(e.linkUrl));
    if (newItem) {
        newItem.active = true;
        menuNewItems[0].active = false;
    }

    return (
        <Affix offsetTop={0} style={{ fontSize: "14px" }} className="mb-6">
            <nav className={`bg-white shadow-sm flex-items-center`} style={{ width: "100%", overflowX: "auto", whiteSpace: "nowrap" }}>
                <div className="mx-auto pl-4 pr-4">
                    <ul className={`flex pt-4 mb-0 ${isMobile ? "space-x-4" : "space-x-6"}`}>
                        {menuNewItems.map((item, index) => {
                            return <NestedMenu key={index} item={item} />;
                        })}
                    </ul>
                </div>
            </nav>
        </Affix>
    );
};

export default NavigationProfile;
