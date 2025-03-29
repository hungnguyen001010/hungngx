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
    const { t } = useAuth();
    const getPathName = (pathname: string) => {
        if (pathname.startsWith("/happy-vietnam/contest-entry")) {
            return "/happy-vietnam/contest-entry";
        }
        return pathname;
    };
    const [selectedKey, setSelectedKey] = useState<string>(getPathName(pathname));

    useEffect(() => {
        setSelectedKey(getPathName(pathname));
    }, [pathname]);

    return (
        <Layout.Header className="bg-white flex items-center justify-center mb-5">
            <Menu theme="light" mode="horizontal" className="bg-white min-w-[380px]" selectedKeys={[selectedKey]}>
                <Menu.Item key="/happy-vietnam">
                    <LinkHref type={MAP_WEB_DOMAIN.HAPPY} href={"/"} target="_router" title={t("hpvn.news")} />
                </Menu.Item>
                <Menu.Item key="/happy-vietnam/contest-rules">
                    <LinkHref type={MAP_WEB_DOMAIN.HAPPY} href={"/contest-rules"} target="_router" title={t("hpvn.tlct")} />
                </Menu.Item>
                <Menu.Item key="/happy-vietnam/contest-entry">
                    <LinkHref type={MAP_WEB_DOMAIN.HAPPY} href={"/contest-entry/photo-contest"} target="_router" title={t("hpvn.contest")} />
                </Menu.Item>
                <Menu.Item key="/happy-vietnam/vote/happy-2024">
                    <LinkHref type={MAP_WEB_DOMAIN.HAPPY} href={"/vote/happy-2024"} target="_router" title={t("share.vote")} />
                </Menu.Item>
            </Menu>
        </Layout.Header>
    );
}
