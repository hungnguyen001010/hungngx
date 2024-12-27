"use client";

import { Affix } from "antd";
import NestedMenu from "./NestedMenu";
import { MenuOutlined } from "@ant-design/icons";
import { useAuth } from "@/providers/auth";
import { usePathname } from "next/navigation";

const menuItems = [
    {
        label: "Home",
        enableDirectLink: true,
        link: {
            type: "custom",
            url: "/",
        },
        descriptionLinks: [],
        navItems: [],
        active: true,
        id: "67053ea9c8fec34af8bea30b",
    },
    {
        label: "Events",
        enableDirectLink: true,
        enableDropdown: false,
        link: {
            type: "custom",
            url: "/events",
        },
        descriptionLinks: [],
        navItems: [],
        id: "67053edbc8fec34af8bea30c",
    },
    {
        label: "Political Activities",
        enableDirectLink: true,
        enableDropdown: false,
        link: {
            type: "custom",
            url: "/category/political-activities",
        },
        descriptionLinks: [],
        navItems: [],
        id: "67053f0fc8fec34af8bea30d",
    },
    {
        label: "News",
        enableDirectLink: true,
        enableDropdown: true,
        link: {
            type: "custom",
            url: "/category/news",
        },
        descriptionLinks: [
            {
                link: {
                    type: "custom",
                    url: "/category/news/chinh-tri",
                    label: "Politic",
                },
                id: "670540fdc8fec34af8bea30f",
            },
            {
                link: {
                    type: "custom",
                    url: "/category/news/kinh-te",
                    label: "Enocomics",
                },
                id: "67054157c8fec34af8bea312",
            },
        ],
        navItems: [],
        id: "670540cfc8fec34af8bea30e",
    },
    {
        label: "Destinations",
        enableDirectLink: true,
        link: {
            type: "custom",
            url: "/destination",
        },
        descriptionLinks: [],
        navItems: [],
        id: "6705417ec8fec34af8bea314",
    },
    {
        label: "Happy Vietnam",
        enableDirectLink: true,
        enableDropdown: true,
        link: {
            type: "custom",
            url: "https://happy.vrviet.vn",
        },
        descriptionLinks: [
            {
                link: {
                    type: "custom",
                    url: "https://happy.vrviet.vn/happy-vietnam/contest-entry/photo-contest",
                    label: "Photo and video consent",
                },
                id: "670541a7c8fec34af8bea316",
            },
            {
                link: {
                    type: "custom",
                    url: "https://happy.vrviet.vn/happy-vietnam/vote",
                    label: "Views",
                },
                id: "670541c3c8fec34af8bea317",
            },
        ],
        navItems: [],
        id: "67054192c8fec34af8bea315",
    },
    {
        label: "Enterprise",
        enableDirectLink: true,
        link: {
            type: "custom",
            url: "/category/enterprise",
        },
        descriptionLinks: [],
        navItems: [],
        id: "670541d3c8fec34af8bea318",
    },
    {
        label: "Figure",
        enableDirectLink: true,
        link: {
            type: "custom",
            url: "/figure",
        },
        descriptionLinks: [],
        navItems: [],
        id: "670541e6c8fec34af8bea319",
    },
    {
        label: "Multimedia",
        enableDirectLink: true,
        enableDropdown: true,
        link: {
            type: "custom",
            newTab: false,
            url: "/category/multimedia",
        },
        descriptionLinks: [
            {
                link: {
                    type: "custom",
                    url: "/category/multimedia/anh",
                    label: "Photo",
                },
                id: "6705420ac8fec34af8bea31b",
            },
            {
                link: {
                    type: "custom",
                    url: "/category/multimedia/video-multimedia",
                    label: "Video",
                },
                id: "6705421ac8fec34af8bea31c",
            },
        ],
        navItems: [],
        id: "670541f6c8fec34af8bea31a",
    },
    {
        label: "Data",
        enableDirectLink: true,
        enableDropdown: true,
        link: {
            type: "custom",
            newTab: false,
            url: "/data",
        },
        descriptionLinks: [
            {
                link: {
                    type: "custom",
                    url: "/category/data/giai-thuong-toan-quoc-ve-thong-tin-doi-ngoai/lan-thu-ix-nam-2023",
                    label: "National Awards for External Information",
                },
                id: "6705424bc8fec34af8bea31e",
            },
        ],
        navItems: [],
        id: "67054231c8fec34af8bea31d",
    },
    {
        label: "AUTHORITY OF EXTERNAL INFORMATION",
        enableDirectLink: true,
        enableDropdown: true,
        link: {
            type: "custom",
            url: "/data-about-vietnam",
        },
        descriptionLinks: [
            {
                link: {
                    type: "custom",
                    url: "/gioi-thieu-nen-tang-quang-ba-hinh-anh-viet-nam-da-ngon-ngu",
                    label: "Nền tảng việt nam",
                },
                id: "67054293c8fec34af8bea320",
            },
        ],
        navItems: [],
        id: "6705426ac8fec34af8bea31f",
    },
];

const Navigation = () => {
    const pathname = usePathname();

    const { isMobile } = useAuth();
    const menuNewItems = [...menuItems];
    const newItem = menuNewItems
        .slice(1)
        .find(e => pathname.startsWith(e.link.url) || (e.descriptionLinks && e.descriptionLinks?.find(k => pathname.startsWith(k?.link?.url))));
    if (newItem) {
        newItem.active = true;
        menuNewItems[0].active = false;
    }

    return (
        <Affix offsetTop={0} style={{ fontSize: "14px" }}>
            <nav className={`bg-white shadow-sm flex-items-center`} style={{ width: "100%", overflowX: "auto", whiteSpace: "nowrap" }}>
                {isMobile && (
                    <div className="d-flex pl-4 mr-2 w-[24px]">
                        <MenuOutlined />
                    </div>
                )}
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

export default Navigation;
