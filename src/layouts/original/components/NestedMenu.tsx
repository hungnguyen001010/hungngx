"use client";

import React, { useState } from "react";
import { Dropdown, Image } from "antd";
import { DownOutlined } from "@ant-design/icons";
import { useRouter } from "next/navigation";
import { IMenu } from "@/app/interfaces/types";
import { useAuth } from "@/providers/auth";
import { MAP_WEB_DOMAIN } from "@/common/constant";

export interface LinkTitleProps {
    active?: boolean | null;
    children?: React.ReactNode | undefined;
}

const LinkTitle = (props: LinkTitleProps) => {
    const active = props.active;
    const children = props.children;
    return <li className={`flex items-center gap-1 cursor-pointer ${active ? "font-bold border-b" : "text-gray-500"}`}>{children}</li>;
};

const renderLabel = (label?: React.ReactNode) => {
    const { getStatic } = useAuth();
    if (typeof label === "string" && label.startsWith("https://")) {
        return (
            <img
                src={getStatic(label)}
                alt=""
                style={{
                    height: "48px",
                    width: "auto",
                    minWidth: "48px",
                    objectFit: "contain",
                }}
            />
        );
    }
    return <span className="align-middle">{label}</span>;
};

export function NestedMenu({ item }: { item: IMenu }) {
    const [open, setOpen] = useState<boolean>(false);
    const { useOpen } = useAuth();

    const router = useRouter();

    const customUrl = (url: string, open: boolean) => {
        useOpen(MAP_WEB_DOMAIN.VIETNAM, url, open ? "_blank" : "_self");
    };

    const handleMenuClick = (e: any) => {
        // e.preventDefault();
        setOpen(false);
        const itemCurrent = item?.children[e.key];
        if (itemCurrent && itemCurrent.linkUrl) {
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
                href={item.linkUrl || ""}
                onClick={e => {
                    e.preventDefault();
                    handleClick(item);
                }}
            >
                <div className={`cursor-pointer text-menu ${item.active ? "menu-active" : ""} `}>{renderLabel(item.label)}</div>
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
                href={item.linkUrl || ""}
                className={`pb-4 flex items-center cursor-pointer text-menu ${item.active ? "border-active" : ""}`}
                onClick={e => e.preventDefault()}
            >
                <div
                    className={`cursor-pointer mr-2 text-menu ${item.active ? "menu-active" : ""}`}
                    onClick={e => {
                        e.preventDefault();
                        handleClick(item);
                    }}
                >
                    {renderLabel(item.label)}
                </div>
                <DownOutlined style={{ color: "#808080" }} />
            </a>
        </Dropdown>
    );
}

export default NestedMenu;
