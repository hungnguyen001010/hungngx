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

    return isMobile ? <MobileSidebar isOpen={isOpen} onClose={onClose} vLang={vLang} /> : <WebsiteSidebar isOpen={isOpen} onClose={onClose} vLang={vLang} />;
};

export default Sidebar;
