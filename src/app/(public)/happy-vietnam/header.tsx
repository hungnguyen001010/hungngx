"use client";

import { MAP_WEB_DOMAIN } from "@/common/constant";
import LinkHref from "@/components/LinkHref";
import { useAuth } from "@/providers/auth";
import { Menu } from "antd";
import { useParams, usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { useHash } from "./_components/getHash";

export default function HeaderHPVN() {
    const pathname = usePathname();
    const hash = useHash();

    const { t, isMobile } = useAuth();

    const getPathName = (pathname: string) => {
        if (pathname.startsWith("/happy-vietnam/contest-entry-detail")) {
            return "/happy-vietnam/vote";
        }
        if (pathname.startsWith("/happy-vietnam/contest-entry")) {
            return "/happy-vietnam/contest-entry";
        }
        if (pathname.startsWith("/happy-vietnam/vote")) {
            return "/happy-vietnam/vote";
        }
        return pathname;
    };

    const [selectedKey, setSelectedKey] = useState<string>(getPathName(pathname));

    useEffect(() => {
        setSelectedKey(getPathName(pathname));
    }, [pathname]);

    const items = [
        {
            key: "/happy-vietnam",
            label: <LinkHref type={MAP_WEB_DOMAIN.HAPPY} href={`/${hash}`} target="_router" title={t("hpvn.news")} />,
            className: "px-2",
        },
        {
            key: "/happy-vietnam/contest-rules",
            label: <LinkHref type={MAP_WEB_DOMAIN.HAPPY} href={`/contest-rules${hash}`} target="_router" title={t("hpvn.tlct")} />,
            className: "px-2",
        },
        {
            key: "/happy-vietnam/contest-award",
            label: <LinkHref type={MAP_WEB_DOMAIN.HAPPY} href={`/contest-award${hash}`} target="_router" title={t("hpvn.award")} />,
            className: "px-2",
        },
        {
            key: "/happy-vietnam/contest-collection",
            label: <LinkHref type={MAP_WEB_DOMAIN.HAPPY} href={`/contest-collection${hash}`} target="_router" title={t("hpvn.collection")} />,
            className: "px-2",
        },
        {
            key: "/happy-vietnam/contest-entry",
            label: <LinkHref type={MAP_WEB_DOMAIN.HAPPY} href={`/contest-entry/photo-contest${hash}`} target="_router" title={t("hpvn.contest")} />,
            className: "px-2",
        },
        {
            key: "/happy-vietnam/vote",
            label: <LinkHref type={MAP_WEB_DOMAIN.HAPPY} href={`/vote${hash}`} target="_router" title={t("tund.submission")} />,
            className: "px-2",
        },
        {
            key: "/happy-vietnam/my-submission",
            label: <LinkHref type={MAP_WEB_DOMAIN.HAPPY} href={`/my-submission${hash}`} target="_router" title={t("tund.mysubmit")} />,
            className: "px-2",
        },
        {
            key: "/happy-vietnam/contest-guide",
            label: <LinkHref type={MAP_WEB_DOMAIN.HAPPY} href={`/contest-guide${hash}`} target="_router" title={t("hpvn.guide")} />,
            className: "px-2",
        },
    ];
    return (
        <div className="w-full flex-center mb-5 mt-0">
            <div className="w-full max-w-[1792px] px-4">
                <div
                    className={`${isMobile ? "" : "flex-center"}`}
                    style={{
                        overflowX: "auto",
                        whiteSpace: "nowrap",
                        border: 0,
                        borderBottom: "1px solid rgba(5, 5, 5, 0.06)",
                        boxShadow: "none",
                    }}
                >
                    <Menu
                        theme="light"
                        mode="horizontal"
                        className={`bg-white mb-[1px] ${isMobile ? "min-w-[700px]" : "w-full justify-center"}`}
                        selectedKeys={[selectedKey]}
                        style={{ borderBottom: "0" }}
                        items={items}
                    />
                </div>
            </div>
        </div>
    );
}
