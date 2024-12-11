'use client'
import React, { useState } from "react";
import { Dropdown, Button } from 'antd';
import { DownOutlined } from '@ant-design/icons';

export interface LinkTitleProps {
    active?: boolean | null;
    children?: React.ReactNode | undefined;
}

const LinkTitle = (props: LinkTitleProps) => {
    const active = props.active;
    const children = props.children;
    return (
        <li
            className={`flex items-center gap-1 cursor-pointer ${active ? "font-bold border-b" : "text-gray-500"}`}        >
            {children}
        </li>
    )
}


export function NestedMenu({ item }) {
    const [open, setOpen] = useState<boolean>(false);
    const handleMenuClick = (e) => {
        setOpen(false);
        const itemCurrent = item.descriptionLinks[e.key];
        if (itemCurrent && itemCurrent.link && itemCurrent.link.url) {
            if (itemCurrent.link.newTab) {
                window.open(itemCurrent.link.url, '_blank');
            } else {
                window.open(itemCurrent.link.url, '_self');
            }
        }
    };
    const handleOpenChange = (nextOpen: boolean, info: { source: 'trigger' | 'menu'; }) => {
        if (info.source === 'trigger' || nextOpen) {
            setOpen(nextOpen);
        }
    };

    const handleClick = (itemCurrent) => {
        if (itemCurrent && itemCurrent.link && itemCurrent.link.url) {
            if (itemCurrent.link.newTab) {
                window.open(itemCurrent.link.url, '_blank');
            } else {
                window.open(itemCurrent.link.url, '_self');
            }
        }
    }

    if (!item) {
        return <LinkTitle />;
    }

    if (!item.enableDropdown) {
        return (
            <a className="flex items-center cp-hover menu-text" onClick={(e) => {
                handleClick(item)
            }}>
                <div className="mr-2 font-inter-menu">{item.label}</div>
            </a>
        )
    }

    return (
        <Dropdown
            menu={{
                items: item.descriptionLinks.map((e, idx) => { return { label: e.link.label, key: idx } }),
                onClick: handleMenuClick,
            }}
            onOpenChange={handleOpenChange}
            open={open}
        >
            <a className="flex items-center cp-hover menu-text" onClick={(e) => {
                handleClick(item)
            }}>
                <div className="mr-2 font-inter-menu">{item.label}</div>
                <DownOutlined style={{ color: "#4B4C4E" }} />
            </a>
        </Dropdown >
    );
}



export default NestedMenu;