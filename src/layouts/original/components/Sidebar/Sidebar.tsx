"use client";

import { useAuth } from "@/providers/auth";
import { useState } from "react";
import WebsiteSidebar from "./WebsiteSidebar";
import MobileSidebar from "./MobileSidebar";
import React from "react";
import { IMenuSidebar } from "@/models/types";
import { useSettings } from "@/providers/setting";
import { MAP_WEB_DOMAIN } from "@/common/constant";
import { IPageSidebarSetting } from "@/models/websetting";
import { usePathname } from "next/navigation";

const Sidebar = ({
    isOpen,
    onClose,
    vLang,
    menuSidebar,
    pageSidebar,
}: {
    isOpen?: boolean;
    onClose?: () => void;
    vLang?: string;
    menuSidebar?: IMenuSidebar;
    pageSidebar?: IPageSidebarSetting;
}) => {
    const { isMobile, lang, setLang, useOpen, getLink } = useAuth();
    const { sidebar } = useSettings();
    const pathname = usePathname();
    const checkActiveDomain = (domain, linkUrl) => {
        if (typeof window !== "undefined" && window.location.hostname.endsWith(".vn")) {
            const origin = domain == "happy" ? MAP_WEB_DOMAIN.HAPPY : MAP_WEB_DOMAIN.VIETNAM;
            if (window.location.origin == origin.domain) {
                return linkUrl == pathname;
            }
        }
        return linkUrl == pathname;
    };

    if (isMobile && !isOpen) {
        return <React.Fragment />;
    }

    const menuAll = [
        {
            name: "Chính trị",
            value: "/chinh-tri",
        },
        {
            name: "Kinh tế",
            value: "/kinh-te",
        },
        {
            name: "Văn hóa - Xã hội",
            value: "/van-hoa-xa-hoi",
        },
        {
            name: "Du lịch",
            value: "/du-lich",
        },
        {
            name: "Khoa học - Công nghệ",
            value: "/khoa-hoc-cong-nghe",
        },
        {
            name: "Thể thao",
            value: "/the-thao",
        },
        {
            name: "Thế giới",
            value: "/the-gioi",
        },
        {
            name: "Video",
            value: "/video",
        },
        {
            name: "Nhân quyền",
            value: "/nhan-quyen",
        },
        {
            name: "Biên giới lãnh thổ",
            value: "/bien-gioi-lanh-tho",
        },
    ];

    let menuCustomSide = null;

    if (sidebar?.[0].label && sidebar?.[0].linkUrl) {
        menuCustomSide = {
            name: sidebar?.[0].label,
            value: sidebar?.[0].linkUrl,
            domain: sidebar?.[0].domain == "happy" ? MAP_WEB_DOMAIN.HAPPY : MAP_WEB_DOMAIN.VIETNAM,
            target: sidebar?.[0].openNewTab ? "_blank" : "_self",
            children: sidebar?.[0].children?.map(e => ({
                name: e.label,
                value: e.linkUrl,
                target: e.openNewTab ? "_blank" : "_self",
                domain: e.domain == "happy" ? MAP_WEB_DOMAIN.HAPPY : MAP_WEB_DOMAIN.VIETNAM,
                children: e?.children?.map(c => ({
                    name: c.label,
                    value: c.linkUrl,
                    target: c.openNewTab ? "_blank" : "_self",
                    domain: c.domain == "happy" ? MAP_WEB_DOMAIN.HAPPY : MAP_WEB_DOMAIN.VIETNAM,
                })),
            })),
        };
    }

    let menuCustomSideMain = null;
    if (pageSidebar && pageSidebar.type && pageSidebar.type != "OFF") {
        if (pageSidebar.type == "CUSTOM") {
            const pageSidebarChild = pageSidebar?.custom?.children?.map(e => {
                const childChildren = e?.children?.map(c => {
                    console.log("childChildren", c.label, c.linkUrl, checkActiveDomain(c.domain, c.linkUrl));

                    return {
                        name: c.label,
                        value: c.linkUrl,
                        target: c.openNewTab ? "_blank" : "_self",
                        domain: c.domain == "happy" ? MAP_WEB_DOMAIN.HAPPY : MAP_WEB_DOMAIN.VIETNAM,
                        active: checkActiveDomain(c.domain, c.linkUrl),
                    };
                });

                const active = checkActiveDomain(e.domain, e.linkUrl) || childChildren?.find(e => e.active == true)?.active;
                console.log("activ2", e.label, e.linkUrl, active);

                return {
                    name: e.label,
                    value: e.linkUrl,
                    target: e.openNewTab ? "_blank" : "_self",
                    domain: e.domain == "happy" ? MAP_WEB_DOMAIN.HAPPY : MAP_WEB_DOMAIN.VIETNAM,
                    children: childChildren,
                    active: active,
                };
            });

            const activeMenu =
                checkActiveDomain(pageSidebar?.custom?.domain, pageSidebar?.custom?.linkUrl) || pageSidebarChild?.find(e => e.active == true)?.active;

            console.log("activeMenu", activeMenu);

            menuCustomSideMain = {
                name: pageSidebar?.custom?.label,
                value: pageSidebar?.custom?.linkUrl,
                domain: pageSidebar?.custom?.domain == "happy" ? MAP_WEB_DOMAIN.HAPPY : MAP_WEB_DOMAIN.VIETNAM,
                target: pageSidebar?.custom?.openNewTab ? "_blank" : "_self",
                children: pageSidebarChild,
                active: activeMenu,
            };
        } else {
            if (pageSidebar.type == "DEFAULT") {
                menuCustomSideMain = menuCustomSide;
            }
        }
    }

    const menuCustom = menuCustomSideMain ||
        menuSidebar ||
        menuCustomSide || {
            name: "News",
            value: "/category/news",
            domain: MAP_WEB_DOMAIN.VIETNAM,
            target: "_self",
            active: true,
            children: menuAll,
        };

    return isMobile ? (
        <MobileSidebar isOpen={isOpen} onClose={onClose} vLang={vLang} menu={menuCustom} />
    ) : (
        <WebsiteSidebar isOpen={isOpen} onClose={onClose} vLang={vLang} menu={menuCustom} />
    );
};

export default Sidebar;
