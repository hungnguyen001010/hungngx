"use client";

import React, { useEffect, useState } from "react";
import { Layout, Menu } from "antd";
import { UserOutlined, CommentOutlined, EyeOutlined, SaveOutlined, FormOutlined, CalendarOutlined, LogoutOutlined } from "@ant-design/icons";
import LinkHref from "@/components/LinkHref";
import { usePathname, useRouter } from "next/navigation";
import { postLogout } from "@/modules/auth/post-logout";
import { MAP_WEB_DOMAIN, TOKEN_COOKIE_NAME } from "@/common/constant";
import { useAuth } from "@/providers/auth";

const { Sider } = Layout;

// const MenuItem = ({ icon, title, key }: { icon?: React.ReactNode; title?: string; key?: string }) => {
//     return (
//         <Menu.Item key={key} icon={icon}>
//             <LinkHref type={MAP_WEB_DOMAIN.VIETNAM} href={key} target="_router" title={title} />
//         </Menu.Item>
//     );
// };

const LeftNavBar = () => {
    const router = useRouter();
    const pathname = usePathname();
    const [selectedKey, setSelectedKey] = useState<string>("/profile");
    const { useOpen } = useAuth();

    useEffect(() => {
        // Lấy pathname hiện tại để xác định menu nào active
        setSelectedKey(pathname);
    }, [pathname]);

    const handleLogout = async () => {
        localStorage.removeItem(TOKEN_COOKIE_NAME);
        await postLogout();
        useOpen(MAP_WEB_DOMAIN.ID, "login");
    };

    return (
        <Sider width={256} className="site-layout-background">
            <Menu mode="inline" selectedKeys={[selectedKey]} style={{ height: "100%", borderRight: 0 }}>
                <Menu.Item key="/profile" icon={<UserOutlined />}>
                    <LinkHref type={MAP_WEB_DOMAIN.VIETNAM} href={"/profile"} target="_router" title="Thông tin tài khoản" />
                </Menu.Item>
                <Menu.Item key="/profile/comment-activity" icon={<CommentOutlined />}>
                    <LinkHref type={MAP_WEB_DOMAIN.VIETNAM} href={"/profile/comment-activity"} target="_router" title="Hoạt động bình luận" />
                </Menu.Item>
                {/* <Menu.Item key="/profile/watched-news" icon={<EyeOutlined />}>
                    <LinkHref type={MAP_WEB_DOMAIN.VIETNAM} href={"/profile/watched-news"} target="_router" title="Bài đã xem" />
                </Menu.Item> */}
                <Menu.Item key="/profile/bookmark-news" icon={<SaveOutlined />}>
                    <LinkHref type={MAP_WEB_DOMAIN.VIETNAM} href={"/profile/bookmark-news"} target="_router" title="Bài đã lưu" />
                </Menu.Item>
                {/* <Menu.Item key="5" icon={<FormOutlined />}>
                    Bài viết đã gửi
                </Menu.Item> */}
                <Menu.SubMenu key="sub1" icon={<CalendarOutlined />} title="Sự kiện">
                    {/* <Menu.Item key="6">Sự kiện đã gửi</Menu.Item> */}
                    <Menu.Item key="/profile/bookmark-events">
                        <LinkHref type={MAP_WEB_DOMAIN.VIETNAM} href={"/profile/bookmark-events"} target="_router" title="Sự kiện đang theo dõi" />
                    </Menu.Item>
                </Menu.SubMenu>
                <Menu.Item key="8" icon={<LogoutOutlined />}>
                    <a
                        onClick={e => {
                            e.preventDefault();
                            handleLogout();
                        }}
                    >
                        {"Đăng xuất"}
                    </a>
                </Menu.Item>
            </Menu>
        </Sider>
    );
};

export default LeftNavBar;
