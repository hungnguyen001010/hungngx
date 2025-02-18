"use client";

import { useAuth } from "@/providers/auth";
import { useState } from "react";
import WebsiteSidebar from "./WebsiteSidebar";
import MobileSidebar from "./MobileSidebar";
import React from "react";
import { IMenuSidebar } from "@/models/types";

const Sidebar = ({ isOpen, onClose, vLang, menuSidebar }: { isOpen?: boolean; onClose?: () => void; vLang?: string; menuSidebar?: IMenuSidebar }) => {
    const { isMobile, lang, setLang, useOpen, getLink } = useAuth();

    if (isMobile && !isOpen) {
        return <React.Fragment />;
    }

    const menuAll = [
        {
            name: "Chính trị",
            value: "/politics",
        },
        {
            name: "Kinh tế",
            value: "/economy",
        },
        {
            name: "Văn hóa - Xã hội",
            value: "/culture-society",
        },
        {
            name: "Du lịch",
            value: "/travel",
        },
        {
            name: "Khoa học - Công nghệ",
            value: "/science-technology",
        },
        {
            name: "Thể thao",
            value: "/sports",
        },
        {
            name: "Thế giới",
            value: "/world",
        },
        {
            name: "Video",
            value: "/video",
        },
        {
            name: "Nhân quyền",
            value: "/human-rights",
        },
        {
            name: "Biên giới lãnh thổ",
            value: "/borders-territory",
        },
    ];

    const menuCustom = menuSidebar || {
        name: "News",
        value: "news",
        children: menuAll,
    };

    return isMobile ? (
        <MobileSidebar isOpen={isOpen} onClose={onClose} vLang={vLang} menu={menuCustom} />
    ) : (
        <WebsiteSidebar isOpen={isOpen} onClose={onClose} vLang={vLang} menu={menuCustom} />
    );
};

export default Sidebar;
