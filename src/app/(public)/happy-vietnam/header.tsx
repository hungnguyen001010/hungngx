"use client";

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
                    <LinkHref href="/happy-vietnam" title={t("hpvn.news")} />
                </Menu.Item>
                <Menu.Item key="/happy-vietnam/contest-rules">
                    <LinkHref href="/happy-vietnam/contest-rules" title={t("hpvn.tlct")} />
                </Menu.Item>
                <Menu.Item key="/happy-vietnam/contest-entry">
                    <LinkHref href="/happy-vietnam/contest-entry/photo-contest" title={t("hpvn.contest")} />
                </Menu.Item>
                <Menu.Item key="/happy-vietnam/vote">
                    <LinkHref href="/happy-vietnam/vote" title={t("share.vote")} />
                </Menu.Item>
            </Menu>
        </Layout.Header>
    );
}
