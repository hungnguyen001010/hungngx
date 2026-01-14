"use client";

import { MAP_WEB_DOMAIN, TOKEN_COOKIE_NAME } from "@/common/constant";
import { IAuthor } from "@/models/author";
import { postLogout } from "@/modules/auth/post-logout";
import { useAuth } from "@/providers/auth";
import { getS3URL } from "@/utils/url-utils";
import { DownOutlined, LogoutOutlined } from "@ant-design/icons";
import { Dropdown, Menu, Space } from "antd";
import AvatarDefault from "./AvatarDefault";

export function UserInfo({ profile }: { profile: IAuthor }) {
    const { useOpen } = useAuth();

    const handleMenuClick = async e => {
        if (e.key == 2) {
            localStorage.removeItem(TOKEN_COOKIE_NAME);
            await postLogout();
            useOpen(MAP_WEB_DOMAIN.ID, "login");
        } else if (e.key == 1) {
            useOpen(MAP_WEB_DOMAIN.VIETNAM, "profile");
        }
    };

    const menu = (
        <Menu onClick={handleMenuClick}>
            <Menu.Item key="1">Thông tin chung</Menu.Item>
            <Menu.Item key="2">
                <div>
                    <span style={{ marginRight: "10px" }}>Thoát</span>
                    <LogoutOutlined />
                </div>
            </Menu.Item>
        </Menu>
    );

    return (
        <Dropdown overlay={menu} trigger={["click"]}>
            <Space>
                {profile && (profile.avatar || profile.avatarUrl) ? (
                    <img
                        width={24}
                        height={24}
                        style={{
                            width: 24,
                            height: 24,
                            borderRadius: "22.73px",
                        }}
                        src={getS3URL(profile.avatar || profile.avatarUrl)}
                        alt="Avatar"
                    />
                ) : (
                    <AvatarDefault name={profile?.displayName} size={"24px"} />
                )}
                <DownOutlined className="text-white" />
            </Space>
        </Dropdown>
    );
}
