"use client";

import { Affix } from "antd";
import NestedMenu from "./NestedMenu";
import { MenuOutlined } from "@ant-design/icons";
import { useAuth } from "@/providers/auth";
import { usePathname } from "next/navigation";

const menuItems = [
    {
        label: "Thông tin tài khoản",
        enableDirectLink: true,
        link: {
            type: "custom",
            url: "/profile",
        },
        descriptionLinks: [],
        navItems: [],
        active: true,
        id: "67053ea9c8fec34af8bea30b",
    },
    {
        label: "Hoạt động bình luận",
        enableDirectLink: true,
        enableDropdown: false,
        link: {
            type: "custom",
            url: "/profile/comment-activity",
        },
        descriptionLinks: [],
        navItems: [],
        id: "67053edbc8fec34af8bea30c",
    },
    {
        label: "Tin đã xem",
        enableDirectLink: true,
        enableDropdown: false,
        link: {
            type: "custom",
            url: "/profile/watched-news",
        },
        descriptionLinks: [],
        navItems: [],
        id: "67053f0fc8fec34af8bea30d",
    },
    {
        label: "Tin đã lưu",
        enableDirectLink: true,
        link: {
            type: "custom",
            url: "/profile/bookmark-news",
        },
        descriptionLinks: [],
        navItems: [],
        id: "6705417ec8fec34af8bea314",
    },
    {
        label: "Sự kiện đã gửi",
        enableDirectLink: true,
        enableDropdown: false,
        link: {
            type: "custom",
            url: "/profile/bookmark-events",
        },
        descriptionLinks: [],
        navItems: [],
        id: "67053f0fc8fec34af8bea30d",
    },
];

const NavigationProfile = () => {
    const { isMobile } = useAuth();

    const pathname = usePathname();

    const menuNewItems = [...menuItems];
    const newItem = menuNewItems.slice(1).find(e => pathname.startsWith(e.link.url));
    if (newItem) {
        newItem.active = true;
        menuNewItems[0].active = false;
    }

    return (
        <Affix offsetTop={0} style={{ fontSize: "14px" }} className="mb-6">
            <nav className={`bg-white shadow-sm flex-items-center`} style={{ width: "100%", overflowX: "auto", whiteSpace: "nowrap" }}>
                <div className="mx-auto pl-4 pr-4">
                    <ul className="flex space-x-6 pt-4 mb-0">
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
