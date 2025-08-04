"use client";

import { MAP_WEB_DOMAIN } from "@/common/constant";
import LinkHref from "@/components/LinkHref";
import { useAuth } from "@/providers/auth";
import { Layout, Menu } from "antd";
import { usePathname, useRouter } from "next/navigation";
import { useEffect, useState } from "react";

export default function HeaderHPVN() {
    const router = useRouter();
    const pathname = usePathname();
    const { t, isMobile } = useAuth();
    const getPathName = (pathname: string) => {
        if (pathname.startsWith("/happy-nghean/contest-entry-detail")) {
            return "/happy-nghean/vote";
        }
        if (pathname.startsWith("/happy-nghean/contest-entry")) {
            return "/happy-nghean/contest-entry";
        }
        if (pathname.startsWith("/happy-nghean/vote")) {
            return "/happy-nghean/vote";
        }
        return pathname;
    };
    const [selectedKey, setSelectedKey] = useState<string>(getPathName(pathname));

    useEffect(() => {
        setSelectedKey(getPathName(pathname));
    }, [pathname]);

    return (
        <div className="w-full flex-center mb-5 mt-0">
            <div className="w-full max-w-[792px] px-4">
                <div
                    className={`${isMobile ? "" : "flex-center"}`}
                    style={{ overflowX: "auto", whiteSpace: "nowrap", border: 0, borderBottom: "1px solid rgba(5, 5, 5, 0.06)", boxShadow: "none" }}
                >
                    <Menu
                        theme="light"
                        mode="horizontal"
                        className={`bg-white mb-[1px] ${isMobile ? "min-w-[560px]" : "w-full justify-center"}`}
                        selectedKeys={[selectedKey]}
                        style={{
                            borderBottom: "0",
                        }}
                    >
                        <Menu.Item key="/happy-nghean/news" className="px-2">
                            <LinkHref type={MAP_WEB_DOMAIN.NGHEAN} href={"/news"} target="_router" title={t("hpvn.news")} />
                        </Menu.Item>
                        <Menu.Item key="/happy-nghean/contest-rules" className="px-2">
                            <LinkHref type={MAP_WEB_DOMAIN.NGHEAN} href={"/contest-rules"} target="_router" title={t("hpvn.tlct")} />
                        </Menu.Item>
                        <Menu.Item key="/happy-nghean/contest-entry" className="px-2">
                            <LinkHref type={MAP_WEB_DOMAIN.NGHEAN} href={"/contest-entry/photo-contest"} target="_router" title={t("hpvn.contest")} />
                        </Menu.Item>
                        <Menu.Item key="/happy-nghean/vote" className="px-2">
                            <LinkHref type={MAP_WEB_DOMAIN.NGHEAN} href={"/vote"} target="_router" title={t("tund.submission")} />
                        </Menu.Item>
                        <Menu.Item key="/happy-nghean/my-submission" className="px-2">
                            <LinkHref type={MAP_WEB_DOMAIN.NGHEAN} href={"/my-submission"} target="_router" title={t("tund.mysubmit")} />
                        </Menu.Item>
                    </Menu>
                </div>
            </div>
        </div>
    );
}
