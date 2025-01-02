"use client";

import React, { useState } from "react";
import { Dropdown } from "antd";
import { DownOutlined } from "@ant-design/icons";
import { useRouter } from "next/navigation";
import { IMenu } from "@/app/interfaces/types";

export interface LinkTitleProps {
    active?: boolean | null;
    children?: React.ReactNode | undefined;
}

const LinkTitle = (props: LinkTitleProps) => {
    const active = props.active;
    const children = props.children;
    return <li className={`flex items-center gap-1 cursor-pointer ${active ? "font-bold border-b" : "text-gray-500"}`}>{children}</li>;
};

export function NestedMenu({ item }: { item: IMenu }) {
    const [open, setOpen] = useState<boolean>(false);

    const router = useRouter();

    const customUrl = (url: string, open: boolean) => {
        if (url.startsWith("http://") || url.startsWith("https://")) {
            if (open) {
                window.open(url, "_blank");
            } else {
                window.open(url, "_self");
            }
        } else {
            if (window.location.hostname.endsWith(".vrviet.vn")) {
                if (url?.startsWith("/")) {
                    url = "/" + url;
                }
                if (open) {
                    window.open("https://vrviet.vn" + url, "_blank");
                } else {
                    window.open("https://vrviet.vn" + url, "_self");
                }
            } else {
                if (open) {
                    window.open(url, "_blank");
                } else {
                    router.push(url);
                }
            }
        }
    };

    const handleMenuClick = (e: any) => {
        // e.preventDefault();
        setOpen(false);
        const itemCurrent = item?.children[e.key];
        if (itemCurrent && itemCurrent.linkUrl && itemCurrent.linkUrl) {
            customUrl(itemCurrent.linkUrl, itemCurrent.openNewTab);
        }
    };
    const handleOpenChange = (nextOpen: boolean, info: { source: "trigger" | "menu" }) => {
        if (info.source === "trigger" || nextOpen) {
            setOpen(nextOpen);
        }
    };
    const handleClick = (itemCurrent: IMenu) => {
        if (itemCurrent && itemCurrent.linkUrl) {
            customUrl(itemCurrent.linkUrl, itemCurrent.openNewTab);
        }
    };

    if (!item) {
        return <LinkTitle />;
    }

    if (!item.children || item.children.length == 0) {
        return (
            <a
                className={`pb-4 flex items-center cursor-pointer text-menu ${item.active ? "border-active" : ""}`}
                onClick={e => {
                    e.preventDefault();
                    handleClick(item);
                }}
            >
                <div className={`cursor-pointer text-menu ${item.active ? "menu-active" : ""} `}>{item.label}</div>
            </a>
        );
    }

    return (
        <Dropdown
            menu={{
                items: item.children.map((e, idx: any) => {
                    return { label: e.label, key: idx };
                }),
                onClick: handleMenuClick,
            }}
            onOpenChange={handleOpenChange}
            open={open}
        >
            <a
                className={`pb-4 flex items-center cursor-pointer text-menu ${item.active ? "border-active" : ""}`}
                onClick={e => {
                    e.preventDefault();
                    handleClick(item);
                }}
            >
                <div className={`cursor-pointer mr-2 text-menu ${item.active ? "menu-active" : ""}`}>{item.label}</div>
                <DownOutlined style={{ color: "#808080" }} />
            </a>
        </Dropdown>
    );
}

export default NestedMenu;
