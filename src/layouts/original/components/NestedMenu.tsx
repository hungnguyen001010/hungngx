"use client";

import React, { useState } from "react";
import { Dropdown } from "antd";
import { DownOutlined } from "@ant-design/icons";
import { useRouter } from "next/navigation";

export interface LinkTitleProps {
    active?: boolean | null;
    children?: React.ReactNode | undefined;
}

const LinkTitle = (props: LinkTitleProps) => {
    const active = props.active;
    const children = props.children;
    return <li className={`flex items-center gap-1 cursor-pointer ${active ? "font-bold border-b" : "text-gray-500"}`}>{children}</li>;
};

export interface ItemNestedMenu {
    descriptionLinks?: any | null;
    link?: any | null;
    enableDropdown?: boolean | null;
    label?: string | null;
    active?: boolean | null;
}

export interface NestedMenuProps {
    item?: ItemNestedMenu;
}

export function NestedMenu({ item }: NestedMenuProps) {
    const [open, setOpen] = useState<boolean>(false);

    const router = useRouter();

    const handleMenuClick = (e: any) => {
        e.preventDefault();
        setOpen(false);
        const itemCurrent = item?.descriptionLinks[e.key];
        if (itemCurrent && itemCurrent.link && itemCurrent.link.url) {
            if (itemCurrent.link.newTab) {
                window.open(itemCurrent.link.url, "_blank");
            } else {
                router.push(itemCurrent.link.url);
            }
        }
    };
    const handleOpenChange = (nextOpen: boolean, info: { source: "trigger" | "menu" }) => {
        if (info.source === "trigger" || nextOpen) {
            setOpen(nextOpen);
        }
    };
    const handleClick = (itemCurrent: ItemNestedMenu) => {
        if (itemCurrent && itemCurrent.link && itemCurrent.link.url) {
            if (itemCurrent.link.newTab) {
                window.open(itemCurrent.link.url, "_blank");
            } else {
                router.push(itemCurrent.link.url);
            }
        }
    };

    if (!item) {
        return <LinkTitle />;
    }

    if (!item.enableDropdown) {
        return (
            <a
                className={`pb-4 flex items-center cursor-pointer text-menu  ${item.active ? "border-active" : ""} `}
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
                items: item.descriptionLinks.map((e: { link: { label: any } }, idx: any) => {
                    return { label: e.link.label, key: idx };
                }),
                onClick: handleMenuClick,
            }}
            onOpenChange={handleOpenChange}
            open={open}
        >
            <a
                className="pb-4 flex items-center cursor-pointer text-menu"
                onClick={e => {
                    e.preventDefault();
                    handleClick(item);
                }}
            >
                <div className="cursor-pointer mr-2 text-menu">{item.label}</div>
                <DownOutlined style={{ color: "#808080" }} />
            </a>
        </Dropdown>
    );
}

export default NestedMenu;
