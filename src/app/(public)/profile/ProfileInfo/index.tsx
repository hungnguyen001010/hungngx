"use client";

import React, { useEffect, useMemo, useState } from "react";
import { Form, Input, Button, Select, DatePicker, Avatar, Typography, Space, Radio, notification, Row, Col, message } from "antd";
import {
    UserOutlined,
    MailOutlined,
    PhoneOutlined,
    IdcardOutlined,
    HomeOutlined,
    GoogleOutlined,
    AppleOutlined,
    GlobalOutlined,
    EnvironmentOutlined,
} from "@ant-design/icons";
import GoogleIcon from "@/components/Icons/GoogleIcon";
import AppleIcon from "@/components/Icons/AppleIcon";
import EditableInput from "@/components/EditableInput/EditableInput";
import UserIcon from "@/components/Icons/UserIcon";
import UsersIcon from "@/components/Icons/UsersIcon";
import { MapPinIcon, TrashIcon } from "@heroicons/react/24/outline";
import { useAuth } from "@/providers/auth";
import LoadingData from "@/components/LoadingData";
import { getLoginURL, getS3URL } from "@/utils/url-utils";
import { RootState, useAppDispatch } from "@/store/store";
import { fetchCommentByMeAsync } from "@/action/commentSlice";
import { useSelector } from "react-redux";
import EditableInputWithAvatar from "@/components/EditableInputWithAvatar";
import { validateCCCDCMND, validateVietnamPhone } from "@/utils/common-utils";
import { DateRangeOutlined } from "@mui/icons-material";
import { postProfileInfoAsync, setAvatar } from "@/action/userSlice";
import { getCountryList } from "@/utils/dayutils";
import { LOCATION_OPTIONS } from "@/common/options";
import { PROVINCE_OPTIONS } from "@/common/location";

const { Title } = Typography;

const ProfileInfo = () => {
    const { t } = useAuth();
    const dispatch = useAppDispatch();
    const comments = useSelector((state: RootState) => state.comment.comments);
    const status = useSelector((state: RootState) => state.comment.status);
    const [saving, setSaving] = useState(false);

    const { profile, statusUser, useActionPermisson, isMobile, lang } = useAuth();
    useEffect(() => {
        if (statusUser == "init" || statusUser == "loading") {
            return;
        }
        dispatch(fetchCommentByMeAsync({}));
    }, [statusUser, dispatch]);

    const countryMap = useMemo(() => {
        const list = getCountryList("en");
        return list.map(item => (item.value === "vn" ? { ...item, label: "Việt Nam" } : item));
    }, []);

    if (statusUser == "init" || statusUser == "loading" || status == "init" || status == "loading") {
        return <LoadingData className="h-[400px]" />;
    }

    if (typeof window !== "undefined") {
        if (!profile || !profile.displayName) {
            window.open(getLoginURL(), "_self");
            return;
        }
    }

    const isVN = !profile?.info?.country || profile?.info?.country == "vn";

    return (
        <div style={{ margin: "16px", marginLeft: isMobile ? "16px" : "-240px" }} className="max-w-[760px] w-full">
            <Space direction="vertical" size="large" style={{ width: "100%" }}>
                <EditableInputWithAvatar
                    value={profile?.displayName}
                    avatar={profile?.avatar}
                    checkValid={e => {
                        if (e && e.length > 0) {
                            return "";
                        }
                        return "Error";
                    }}
                    onChangeAvatar={e => {
                        setAvatar(e);
                    }}
                    onChange={e => {
                        useActionPermisson("", () =>
                            postProfileInfoAsync({
                                profile: {
                                    ...profile,
                                    displayName: e,
                                },
                            }),
                        );
                    }}
                />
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
                                    {profile?.email}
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
                    <Title level={5} style={{ color: "#142A6C" }}>
                        Thông tin cá nhân
                    </Title>
                    <Row>
                        <Col xs={24} sm={24} md={11}>
                            <EditableInput
                                label="Họ và tên*"
                                value={profile?.info?.fullname}
                                onChange={e => {
                                    useActionPermisson("", () => {
                                        return postProfileInfoAsync({
                                            profile: {
                                                ...profile,
                                                info: {
                                                    ...profile?.info,
                                                    fullname: e,
                                                },
                                            },
                                        });
                                    });
                                }}
                                icon={<UserIcon />}
                            />
                        </Col>
                        <Col xs={24} sm={24} md={2}></Col>
                        <Col xs={24} sm={24} md={11}>
                            <EditableInput
                                label="Ngày sinh*"
                                value={profile?.info?.date}
                                type="date"
                                checkValid={e => {
                                    if (!e) {
                                        return "";
                                    }
                                    // if (validateVietnamPhone(e)) {
                                    //     return "";
                                    // }
                                    // return "Số điện thoại không hợp lệ";
                                }}
                                onChange={e => {
                                    useActionPermisson("", () => {
                                        return postProfileInfoAsync({
                                            profile: {
                                                ...profile,
                                                info: {
                                                    ...profile?.info,
                                                    date: e,
                                                },
                                            },
                                        });
                                    });
                                }}
                                icon={<DateRangeOutlined />}
                            />
                        </Col>
                    </Row>
                    {/* Personal Information */}
                    <hr />
                    <Row>
                        <Col xs={24} sm={24} md={11}>
                            <EditableInput
                                label="Giới tính*"
                                type={"radio"}
                                value={profile?.info?.gender}
                                options={[
                                    {
                                        value: "nam",
                                        label: "Nam",
                                    },
                                    {
                                        value: "nu",
                                        label: "Nữ",
                                    },
                                ]}
                                checkValid={e => {
                                    return "";
                                }}
                                onChange={e => {
                                    useActionPermisson("", () => {
                                        return postProfileInfoAsync({
                                            profile: {
                                                ...profile,
                                                info: {
                                                    ...profile?.info,
                                                    gender: e,
                                                },
                                            },
                                        });
                                    });
                                }}
                                icon={<UsersIcon className="h-5 w-5" />}
                            />
                        </Col>
                        <Col xs={24} sm={24} md={2}></Col>
                        <Col xs={24} sm={24} md={11}>
                            <EditableInput
                                label="Số điện thoại*"
                                value={profile?.info?.phone}
                                checkValid={e => {
                                    if (!e) {
                                        return "";
                                    }
                                    if (validateVietnamPhone(e)) {
                                        return "";
                                    }
                                    return "Số điện thoại không hợp lệ";
                                }}
                                onChange={e => {
                                    useActionPermisson("", () => {
                                        return postProfileInfoAsync({
                                            profile: {
                                                ...profile,
                                                info: {
                                                    ...profile?.info,
                                                    phone: e,
                                                },
                                            },
                                        });
                                    });
                                }}
                                icon={<PhoneOutlined />}
                            />
                        </Col>
                    </Row>
                    <hr />
                    <Row>
                        <Col xs={24} sm={24} md={11}>
                            <EditableInput
                                label="CCCD/Passport*"
                                value={profile?.info?.cccd}
                                checkValid={e => {
                                    if (!e) {
                                        return "";
                                    }
                                    if (validateCCCDCMND(e)) {
                                        return "";
                                    }
                                    return "CCCD/Passport không hợp lệ";
                                }}
                                onChange={e => {
                                    useActionPermisson("", () => {
                                        return postProfileInfoAsync({
                                            profile: {
                                                ...profile,
                                                info: {
                                                    ...profile?.info,
                                                    cccd: e,
                                                },
                                            },
                                        });
                                    });
                                }}
                                icon={<IdcardOutlined />}
                            />
                        </Col>
                        <Col xs={24} sm={24} md={2}></Col>
                        <Col xs={24} sm={24} md={11}>
                            <EditableInput
                                label="Quốc gia*"
                                type={"select"}
                                value={profile?.info?.country}
                                options={countryMap}
                                checkValid={e => {
                                    return "";
                                }}
                                onChange={e => {
                                    useActionPermisson("", () => {
                                        return postProfileInfoAsync({
                                            profile: {
                                                ...profile,
                                                info: {
                                                    ...profile?.info,
                                                    country: e,
                                                    province: "",
                                                    district: "",
                                                },
                                            },
                                        });
                                    });
                                }}
                                icon={<GlobalOutlined className="h-5 w-5" />}
                            />
                        </Col>
                    </Row>
                    <hr />

                    {isVN && (
                        <Row>
                            <Col xs={24} sm={24} md={11}>
                                <EditableInput
                                    label="Tỉnh / Thành phố*"
                                    type={"select"}
                                    value={profile?.info?.province}
                                    allowClear={true}
                                    options={LOCATION_OPTIONS.filter(e => e.value != "all")}
                                    checkValid={e => {
                                        return "";
                                    }}
                                    onChange={e => {
                                        if (e == profile?.info?.province) {
                                            return;
                                        }
                                        useActionPermisson("", () => {
                                            return postProfileInfoAsync({
                                                profile: {
                                                    ...profile,
                                                    info: {
                                                        ...profile?.info,
                                                        province: e,
                                                        district: "",
                                                    },
                                                },
                                            });
                                        });
                                    }}
                                    icon={<EnvironmentOutlined className="h-5 w-5" />}
                                />
                            </Col>
                            <Col xs={24} sm={24} md={2}></Col>
                            <Col xs={24} sm={24} md={11}>
                                <EditableInput
                                    label="Xã / Phường*"
                                    type={"select"}
                                    value={
                                        PROVINCE_OPTIONS.find(e => e.value == profile?.info?.province)?.districts?.filter(
                                            e => e.codename == profile?.info?.district,
                                        )
                                            ? profile?.info?.district
                                            : ""
                                    }
                                    allowClear={true}
                                    options={PROVINCE_OPTIONS.find(e => e.value == profile?.info?.province)
                                        ?.districts?.sort((a, b) => a?.name?.localeCompare(b?.name))
                                        .map(e => ({
                                            label: e.name,
                                            value: e.codename,
                                        }))}
                                    checkValid={e => {
                                        return "";
                                    }}
                                    onChange={e => {
                                        useActionPermisson("", () => {
                                            return postProfileInfoAsync({
                                                profile: {
                                                    ...profile,
                                                    info: {
                                                        ...profile?.info,
                                                        district: e,
                                                    },
                                                },
                                            });
                                        });
                                    }}
                                    icon={<EnvironmentOutlined className="h-5 w-5" />}
                                />
                            </Col>
                        </Row>
                    )}
                    <EditableInput
                        label="Địa chỉ*"
                        value={profile?.info?.address}
                        checkValid={e => {
                            return "";
                        }}
                        onChange={e => {
                            useActionPermisson("", () => {
                                return postProfileInfoAsync({
                                    profile: {
                                        ...profile,
                                        info: {
                                            ...profile?.info,
                                            address: e,
                                        },
                                    },
                                });
                            });
                        }}
                        icon={<MapPinIcon className="h-5 w-5" />}
                    />
                    {/* <Form.Item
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
                    </Form.Item> */}
                    <Form.Item>
                        <div className="flex justify-end">
                            <Button
                                type="primary"
                                className="px-8"
                                onClick={() => {
                                    setSaving(true);
                                    setTimeout(() => {
                                        setSaving(false);
                                        message.success("Lưu thông tin thành công!");
                                    }, 500);
                                }}
                                loading={saving}
                            >
                                {t("thaonk.save")}
                            </Button>
                        </div>
                    </Form.Item>
                </Form>
            </Space>
        </div>
    );
};

export default ProfileInfo;
