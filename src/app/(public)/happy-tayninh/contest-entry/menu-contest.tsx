"use client";

import { MAP_WEB_DOMAIN } from "@/common/constant";
import LinkHref from "@/components/LinkHref";
import LoadingData from "@/components/LoadingData";
import { IHpvnEvent } from "@/models/hpvn";
import { useAuth } from "@/providers/auth";
import { useAppDispatch } from "@/store/store";
import { Button, Radio } from "antd";
import { usePathname } from "next/navigation";
import React from "react";
import { Link } from "react-router-dom";
import { useSearchParams, useRouter } from "next/navigation";

const MenuChild = ({ children, happyEvent }: { happyEvent: IHpvnEvent; children }) => {
    const { statusUser, useActionPermisson, profile, t, useOpen, isMobile } = useAuth();
    const searchParams = useSearchParams();
    const isPreview = searchParams.get("isPreview");

    if (!isPreview && happyEvent.tsStart > new Date().getTime() && !happyEvent.running) {
        return (
            <div className="w-full h-[250px] flex justify-center items-center">
                <div className="text-center" style={{ fontSize: isMobile ? "20px" : "36px" }}>
                    {t("hpvn.beforeStart")}
                </div>
            </div>
        );
    }

    if (!isPreview && (happyEvent.tsEnd < new Date().getTime() || !happyEvent.running)) {
        return (
            <div className="w-full h-[250px] flex justify-center items-center">
                <div className="text-center" style={{ fontSize: isMobile ? "20px" : "36px" }}>
                    {t("hpvn.afterEnd")}
                </div>
            </div>
        );
    }

    if (!profile || !profile.displayName) {
        useActionPermisson("", () => {});
        return;
    }
    if (
        !profile.info ||
        !profile.displayName ||
        !profile.info?.fullname ||
        !profile.info?.gender ||
        !profile?.info?.phone ||
        !profile?.info?.cccd ||
        !profile?.info?.country ||
        !profile?.info?.address ||
        (profile?.info?.country === "vn" && (!profile?.info?.province || !profile?.info?.district))
    ) {
        return (
            <div className="w-full h-[250px] flex-center flex-col gap-10">
                <div className="flex items-center mt-4" style={{ fontSize: "48px" }}>
                    {t("tund.full_info")}
                </div>
                <Button
                    color="primary"
                    variant="solid"
                    onClick={() => {
                        useOpen(MAP_WEB_DOMAIN.PROFILE, "", "_self");
                    }}
                >
                    {t("tund.update_now")}
                </Button>
            </div>
        );
    }

    return <React.Fragment>{children}</React.Fragment>;
};

const MenuContestEntry = ({ children, happyEvent }: { happyEvent: IHpvnEvent; children }) => {
    const pathname = usePathname();
    const dispatch = useAppDispatch();
    const router = useRouter();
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

    const handleTabChange = e => {
        const value = e.target.value;
        let subPath = "";

        switch (value) {
            case "Ảnh":
                subPath = "/contest-entry/photo-contest";
                break;
            case "Bộ ảnh":
                subPath = "/contest-entry/photo-album-contest";
                break;
            case "Video":
                subPath = "/contest-entry/video-contest";
                break;
        }

        router.push(`${MAP_WEB_DOMAIN.TAYNINH.path}${subPath}`);
    };

    return (
        <div className="flex flex-col items-center">
            <Radio.Group defaultValue="Ảnh" value={getValueFromPath(pathname)} buttonStyle="solid" onChange={handleTabChange}>
                <Radio.Button value="Ảnh">{t("thaonk.sub_photo")}</Radio.Button>
                <Radio.Button value="Video">{t("thaonk.sub_video")}</Radio.Button>
                <Radio.Button value="Bộ ảnh">{t("thaonk.sub_album")}</Radio.Button>
            </Radio.Group>
            <MenuChild happyEvent={happyEvent}>{children}</MenuChild>
        </div>
    );
};

export default MenuContestEntry;
