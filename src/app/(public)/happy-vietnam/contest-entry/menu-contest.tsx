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
import { useSearchParams } from "next/navigation";

const MenuChild = ({ children, happyEvent }: { happyEvent: IHpvnEvent; children }) => {
    const { statusUser, useActionPermisson, profile, t, useOpen } = useAuth();
    const searchParams = useSearchParams();
    const isPreview = searchParams.get("isPreview");

    if (!isPreview && happyEvent.tsStart > new Date().getTime() && !happyEvent.running) {
        return (
            <div className="w-full h-[250px] flex-center">
                <div className="flex flex-col items-center" style={{ fontSize: "48px" }}>
                    Hệ thống chưa tới thời gian mở
                </div>
            </div>
        );
    }

    if ((!isPreview && happyEvent.tsEnd < new Date().getTime()) || !happyEvent.running) {
        return (
            <div className="w-full h-[250px] flex-center">
                <div className="flex flex-col items-center" style={{ fontSize: "48px" }}>
                    Hệ thống đã đóng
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
        !profile?.info?.address
    ) {
        return (
            <div className="w-full h-[250px] flex-center flex-col gap-10">
                <div className="flex items-center mt-4" style={{ fontSize: "48px" }}>
                    Vui lòng vào profile cập nhập đầy đủ thông tin
                </div>
                <Button
                    color="primary"
                    variant="solid"
                    onClick={() => {
                        useOpen(MAP_WEB_DOMAIN.PROFILE, "", "_self");
                    }}
                >
                    Cập nhập ngay
                </Button>
            </div>
        );
    }

    return <React.Fragment>{children}</React.Fragment>;
};

const MenuContestEntry = ({ children, happyEvent }: { happyEvent: IHpvnEvent; children }) => {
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

    return (
        <div className="flex flex-col items-center">
            <Radio.Group defaultValue="Ảnh" value={getValueFromPath(pathname)} buttonStyle="solid">
                <Radio.Button value="Ảnh">
                    <LinkHref href="contest-entry/photo-contest" type={MAP_WEB_DOMAIN.HAPPY} target="_router">
                        {t("thaonk.sub_photo")}
                    </LinkHref>
                </Radio.Button>
                <Radio.Button value="Video">
                    <LinkHref href="contest-entry/video-contest" type={MAP_WEB_DOMAIN.HAPPY} target="_router">
                        {t("thaonk.sub_video")}
                    </LinkHref>
                </Radio.Button>
                <Radio.Button value="Bộ ảnh">
                    <LinkHref href="contest-entry/photo-album-contest" type={MAP_WEB_DOMAIN.HAPPY} target="_router">
                        {t("thaonk.sub_album")}
                    </LinkHref>
                </Radio.Button>
            </Radio.Group>
            <MenuChild happyEvent={happyEvent}>{children}</MenuChild>
        </div>
    );
};

export default MenuContestEntry;
