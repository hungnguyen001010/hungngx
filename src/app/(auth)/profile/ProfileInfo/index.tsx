"use client";

import React, { useEffect } from "react";
import { Form, Input, Button, Select, DatePicker, Avatar, Typography, Space, Radio } from "antd";
import { UserOutlined, MailOutlined, PhoneOutlined, IdcardOutlined, HomeOutlined, GoogleOutlined, AppleOutlined } from "@ant-design/icons";
import GoogleIcon from "@/components/Icons/GoogleIcon";
import AppleIcon from "@/components/Icons/AppleIcon";
import EditableInput from "@/components/EditableInput/EditableInput";
import UserIcon from "@/components/Icons/UserIcon";
import UsersIcon from "@/components/Icons/UsersIcon";
import { MapPinIcon, TrashIcon } from "@heroicons/react/24/outline";
import { useAuth } from "@/providers/auth";
import LoadingData from "@/components/LoadingData";
import { getS3URL } from "@/utils/url-utils";
import { RootState, useAppDispatch } from "@/store/store";
import { fetchCommentByMeAsync } from "@/action/commentSlice";
import { useSelector } from "react-redux";

const { Title } = Typography;

const ProfileInfo = () => {
    const dispatch = useAppDispatch();
    const comments = useSelector((state: RootState) => state.comment.comments);
    const status = useSelector((state: RootState) => state.comment.status);

    const { profile, statusUser } = useAuth();
    useEffect(() => {
        if (statusUser == "init" || statusUser == "loading") {
            return;
        }
        dispatch(fetchCommentByMeAsync({}));
    }, [statusUser, dispatch]);

    if (statusUser == "init" || statusUser == "loading" || status == "init" || status == "loading") {
        return <LoadingData className="h-[400px]" />;
    }

    return (
        <div style={{ padding: "20px" }}>
            <Space direction="vertical" size="large" style={{ width: "100%" }}>
                <div className="flex flex-row items-center justify-between">
                    <div className="flex flex-row items-center">
                        <Avatar size={64} icon={<UserOutlined />} src={getS3URL(profile?.avatar || profile?.avatarUrl)} />
                        <Title level={4} className="ml-2">
                            {profile?.displayName}
                        </Title>
                    </div>
                    <Button type="default" className="flex">
                        Chỉnh sửa
                    </Button>
                </div>
                <Form layout="vertical">
                    <Title level={5} style={{ color: "#142A6C" }}>
                        Quản lý tài khoản
                    </Title>
                    <div className="flex flex-row items-center justify-between">
                        <div className="flex flex-row gap-3">
                            <div className="flex-col">
                                <MailOutlined />
                            </div>
                            <div className="flex-col">
                                <Typography.Text className="text-gray-700 font-semibold">Email</Typography.Text>
                                <p>{profile?.userName}</p>
                            </div>
                        </div>
                        <Button type="default" className="bg-green-100 text-green-800 rounded-full font-semibold">
                            Đã xác minh
                        </Button>
                    </div>
                    <Form.Item label="Liên kết tài khoản">
                        <div className="flex flex-col w-full">
                            <div className="flex font-bold hover:bg-gray-100 hover:cursor-pointer w-full border-2 border-[#F7F7F7] rounded-md p-2 items-center justify-between shadow-md focus:outline-none focus:shadow-outline mb-2">
                                <div className="flex flex-row gap-2">
                                    <GoogleIcon className="h-5 w-5" />
                                    {profile?.userName}
                                </div>
                                <Button type="default" className="bg-none border-none">
                                    Ngắt kết nối
                                </Button>
                            </div>
                            <div className="flex hover:bg-gray-100 hover:cursor-pointer w-full border-2 border-[#F7F7F7] rounded-md p-2 items-center justify-between shadow-md focus:outline-none focus:shadow-outline mb-2">
                                <div className="flex flex-row gap-2">
                                    <AppleIcon className="h-5 w-5" />
                                    Apple
                                </div>
                                <Button type="default" className="bg-none border-none text-green-800">
                                    Kết nối
                                </Button>
                            </div>
                            <Typography.Text>Sau khi liên kết, bạn có thể đăng nhập bằng tài khoản mạng xã hội </Typography.Text>
                        </div>
                    </Form.Item>

                    {/* Personal Information */}
                    <Title level={5} style={{ color: "#142A6C" }}>
                        Thông tin cá nhân
                    </Title>
                    <EditableInput label="Họ và tên" value={profile?.displayName} icon={<UserIcon />} />
                    <hr />
                    <Form.Item label="Ngày sinh">
                        <DatePicker />
                    </Form.Item>
                    {/* <EditableDatePicker label="Ngày sinh" value={moment().format('YYYY-MM-DD')} /> */}
                    <Form.Item
                        label={
                            <div className="flex items-center">
                                <div className="mr-2">
                                    <UsersIcon />
                                </div>
                                Giới tính
                            </div>
                        }
                    >
                        <Radio.Group defaultValue="Nam">
                            <Radio value="Nam">Nam</Radio>
                            <Radio value="Nữ">Nữ</Radio>
                            <Radio value="Khác">Khác</Radio>
                        </Radio.Group>
                    </Form.Item>
                    {/* <Form.Item label="Số điện thoại">
						<Input prefix={<PhoneOutlined />} />
						<Button type="link">Chỉnh sửa</Button>
					</Form.Item> */}
                    <EditableInput label="Số điện thoại" value="" icon={<PhoneOutlined />} />
                    {/* <Form.Item label="CCCD/CMND">
						<Input prefix={<IdcardOutlined />} />
						<Button type="link">Chỉnh sửa</Button>
					</Form.Item> */}
                    <EditableInput label="CCCD/CMND" value="" icon={<IdcardOutlined />} />
                    {/* <Form.Item label="Địa chỉ">
						<Input prefix={<HomeOutlined />} />
						<Button type="link">Chỉnh sửa</Button>
					</Form.Item> */}
                    <EditableInput label="Địa chỉ" value="" icon={<MapPinIcon className="h-5 w-5" />} />
                    <Form.Item
                        label={
                            <div className="flex items-center">
                                <div className="mr-2">
                                    <TrashIcon className="h-5 w-5" />
                                </div>
                                Xóa tài khoản
                            </div>
                        }
                    >
                        <div className="flex flex-row justify-between items-center">
                            <Typography.Text>
                                Tất cả tin đã lưu và lịch sử đọc sẽ bị xóa.
                                <br />
                                Người dùng khác vẫn có thể thấy ý kiến và lượt thích của bạn.
                            </Typography.Text>
                            <Button type="default">Xóa</Button>
                        </div>
                    </Form.Item>
                </Form>
            </Space>
        </div>
    );
};

export default ProfileInfo;
