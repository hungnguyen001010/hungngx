"use client";

import React, { useEffect, useState } from "react";
import { Layout, Menu } from "antd";
import { UserOutlined, CommentOutlined, EyeOutlined, SaveOutlined, FormOutlined, CalendarOutlined, LogoutOutlined } from "@ant-design/icons";
import { Link } from "react-router-dom";
import LinkHref from "@/components/LinkHref";
import { usePathname, useRouter } from "next/navigation";
import { postLogout } from "@/modules/auth/post-logout";
import { TOKEN_COOKIE_NAME } from "@/common/constant";

const { Sider } = Layout;

const LeftNavBar = () => {
    const router = useRouter();
    const pathname = usePathname();
    const [selectedKey, setSelectedKey] = useState<string>("/profile");

    useEffect(() => {
        // Lấy pathname hiện tại để xác định menu nào active
        setSelectedKey(pathname);
    }, [pathname]);

    const handleLogout = async (e) => {

        localStorage.removeItem(TOKEN_COOKIE_NAME);
        await postLogout();
        window.open("/", "_self");
    };

    return (
        <Sider width={200} className="site-layout-background">
            <Menu mode="inline" selectedKeys={[selectedKey]} style={{ height: "100%", borderRight: 0 }}>
                <Menu.Item key="/profile" icon={<UserOutlined />}>
                    <LinkHref href="/profile" title="Thông tin tài khoản"></LinkHref>
                </Menu.Item>
                <Menu.Item key="/profile/comment-activity" icon={<CommentOutlined />}>
                    <LinkHref href="/profile/comment-activity" title="Hoạt động bình luận"></LinkHref>
                </Menu.Item>
                <Menu.Item key="/profile/watched-news" icon={<EyeOutlined />}>
                    <LinkHref href="/profile/watched-news" title="Tin đã xem"></LinkHref>
                </Menu.Item>
                <Menu.Item key="/profile/bookmark-news" icon={<SaveOutlined />}>
                    <LinkHref href="/profile/bookmark-news" title="Tin đã lưu"></LinkHref>
                </Menu.Item>
                <Menu.Item key="5" icon={<FormOutlined />}>
                    Bài viết đã gửi
                </Menu.Item>
                <Menu.SubMenu key="sub1" icon={<CalendarOutlined />} title="Sự kiện">
                    <Menu.Item key="6">Sự kiện đã gửi</Menu.Item>
                    <Menu.Item key="/profile/bookmark-events">
                        <LinkHref href="/profile/bookmark-events" title="Sự kiện đang theo dõi"></LinkHref>
                    </Menu.Item>
                </Menu.SubMenu>
                <Menu.Item key="8" icon={<LogoutOutlined />}>
                    <a onClick={handleLogout}>{"Đăng xuất"}</a>
                </Menu.Item>
            </Menu>
        </Sider>
    );
};

export default LeftNavBar;
