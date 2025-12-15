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

    return (
        <div className="w-full flex-center mb-5 mt-0">
            <div className="w-full max-w-[1792px] px-4">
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
                        <Menu.Item key="/happy-vietnam" className="px-2">
                            <LinkHref type={MAP_WEB_DOMAIN.HAPPY} href={"/"} target="_router" title={t("hpvn.news")} />
                        </Menu.Item>
                        <Menu.Item key="/happy-vietnam/contest-rules" className="px-2">
                            <LinkHref type={MAP_WEB_DOMAIN.HAPPY} href={"/contest-rules"} target="_router" title={t("hpvn.tlct")} />
                        </Menu.Item>
                        <Menu.Item key="/happy-vietnam/contest-entry" className="px-2">
                            <LinkHref type={MAP_WEB_DOMAIN.HAPPY} href={"/contest-entry/photo-contest"} target="_router" title={t("hpvn.contest")} />
                        </Menu.Item>
                        <Menu.Item key="/happy-vietnam/vote" className="px-2">
                            <LinkHref type={MAP_WEB_DOMAIN.HAPPY} href={"/vote"} target="_router" title={t("tund.submission")} />
                        </Menu.Item>
                        <Menu.Item key="/happy-vietnam/my-submission" className="px-2">
                            <LinkHref type={MAP_WEB_DOMAIN.HAPPY} href={"/my-submission"} target="_router" title={t("tund.mysubmit")} />
                        </Menu.Item>
                        <Menu.Item key="/happy-vietnam/contest-guide" className="px-2">
                            <LinkHref type={MAP_WEB_DOMAIN.HAPPY} href={"/contest-guide"} target="_router" title={t("hpvn.guide")} />
                        </Menu.Item>
                        <Menu.Item key="/happy-vietnam/contest-award" className="px-2">
                            <LinkHref type={MAP_WEB_DOMAIN.HAPPY} href={"/contest-award"} target="_router" title={t("hpvn.award")} />
                        </Menu.Item>
                        {/* <Menu.Item key="/happy-vietnam/contest-collection" className="px-2">
                            <LinkHref type={MAP_WEB_DOMAIN.HAPPY} href={"/contest-collection"} target="_router" title={t("hpvn.collection")} />
                        </Menu.Item> */}
                    </Menu>
                </div>
            </div>
        </div>
    );
}
