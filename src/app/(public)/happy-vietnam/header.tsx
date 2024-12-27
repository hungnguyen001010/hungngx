"use client";

import LinkHref from "@/components/LinkHref";
import { useAuth } from "@/providers/auth";
import { Layout, Menu } from "antd";
import { usePathname, useRouter } from "next/navigation";
import { useEffect, useState } from "react";

export default function HeaderHPVN() {
    const router = useRouter();
    const pathname = usePathname();
    const [selectedKey, setSelectedKey] = useState<string>("");
    const { t } = useAuth();

    useEffect(() => {
        // Lấy pathname hiện tại để xác định menu nào active
        const currentPath = pathname;

        if (currentPath.startsWith("/happy-vietnam/contest-entry/photo-contest")) {
            setSelectedKey("3");
        } else if (currentPath.startsWith("/happy-vietnam/contest-rules")) {
            setSelectedKey("2");
        } else if (currentPath.startsWith("/happy-vietnam/vote")) {
            setSelectedKey("4");
        } else if (currentPath.startsWith("/happy-vietnam/contest-entry-detail")) {
            setSelectedKey("5");
        } else if (currentPath.startsWith("/happy")) {
            setSelectedKey("1");
        }
    }, [pathname]);

    return (
        <Layout.Header className="bg-white flex items-center justify-center mb-5">
            <Menu theme="light" mode="horizontal" className="bg-white min-w-[380px]" defaultActiveFirst={true} selectedKeys={[selectedKey]}>
                <Menu.Item key="1">
                    <LinkHref href="/happy-vietnam" title={t("hpvn.news")} />
                </Menu.Item>
                <Menu.Item key="2">
                    <LinkHref href="/happy-vietnam/contest-rules" title={t("hpvn.tlct")} />
                </Menu.Item>
                <Menu.Item key="3">
                    <LinkHref href="/happy-vietnam/contest-entry/photo-contest" title={t("hpvn.contest")} />
                </Menu.Item>
                <Menu.Item key="4">
                    <LinkHref href="/happy-vietnam/vote" title={t("share.vote")} />
                </Menu.Item>
            </Menu>
        </Layout.Header>
    );
}
