"use client";

import { useAuth } from "@/providers/auth";
import { useState } from "react";
import WebsiteSidebar from "./WebsiteSidebar";
import MobileSidebar from "./MobileSidebar";

type LanguageOption = {
    icon: JSX.Element;
    text: string;
    value: string;
};

const Sidebar = ({ isOpen, onClose, vLang }: { isOpen?: boolean; onClose?: () => void; vLang?: string }) => {
    const { isMobile, lang, setLang, useOpen, getLink } = useAuth();

    if (isMobile && !isOpen) {
        return null;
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
    

    return isMobile ? <MobileSidebar isOpen={isOpen} onClose={onClose} vLang={vLang} menuAll={menuAll} /> : <WebsiteSidebar menuAll={menuAll} isOpen={isOpen} onClose={onClose} vLang={vLang} />;
};

export default Sidebar;
