"use client";

import { MAP_WEB_DOMAIN } from "@/common/constant";
import LinkHref from "@/components/LinkHref";
import LoadingData from "@/components/LoadingData";
import { useAuth } from "@/providers/auth";
import { useAppDispatch } from "@/store/store";
import { Radio } from "antd";
import { usePathname } from "next/navigation";
import { Link } from "react-router-dom";

const MenuContestEntry = ({ children }) => {
    const pathname = usePathname();
    const dispatch = useAppDispatch();
    const { statusUser, useActionPermisson, profile, t, useOpen } = useAuth();

    const getValueFromPath = (path: string) => {
        if (path.includes("photo-contest")) return "Ảnh";
        if (path.includes("video-contest")) return "Video";
        if (path.includes("photo-album-contest")) return "Bộ ảnh";
        return "Ảnh"; // Default value
    };

    if (statusUser == "init" || statusUser == "loading") {
        return (
            <div className="w-full h-[400px]">
                <LoadingData />
            </div>
        );
    }

    if (!profile || !profile.displayName) {
        useActionPermisson("", () => {});
        return;
    }

    return (
        <div className="flex flex-col items-center">
            <Radio.Group defaultValue="Ảnh" value={getValueFromPath(pathname)} buttonStyle="solid">
                <Radio.Button value="Ảnh">
                    <LinkHref href="contest-entry/photo-contest" type={MAP_WEB_DOMAIN.HAPPY} target="_router">
                        {t('thaonk.sub_photo')}
                    </LinkHref>
                </Radio.Button>
                <Radio.Button value="Video">
                    <LinkHref href="contest-entry/video-contest" type={MAP_WEB_DOMAIN.HAPPY} target="_router">
                    {t('thaonk.sub_video')}
                    </LinkHref>
                </Radio.Button>
                <Radio.Button value="Bộ ảnh">
                    <LinkHref href="contest-entry/photo-album-contest" type={MAP_WEB_DOMAIN.HAPPY} target="_router">
                    {t('thaonk.sub_album')}
                    </LinkHref>
                </Radio.Button>
            </Radio.Group>
            {children}
        </div>
    );
};

export default MenuContestEntry;
