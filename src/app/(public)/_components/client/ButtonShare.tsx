'use client';
import React, { useState } from "react";
import { Modal, Button, Input, Space } from "antd";
import {
    FacebookFilled,
    TwitterOutlined,
    WhatsAppOutlined,
    LinkedinOutlined,
    MailOutlined,
    PrinterOutlined,
    LinkOutlined,
    PaperClipOutlined,
} from "@ant-design/icons";

function objectToGetParams(object: {
    [key: string]: string | number | undefined | null;
}) {
    const params = Object.entries(object)
        .filter(([, value]) => value !== undefined && value !== null)
        .map(([key, value]) => `${encodeURIComponent(key)}=${encodeURIComponent(String(value))}`);

    return params.length > 0 ? `?${params.join('&')}` : '';
}

function IconBack(props) {
    return (
        <svg
            width={20}
            height={20}
            viewBox="0 0 20 20"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
            {...props}
        >
            <path
                d="M12.088 2.661a.833.833 0 00-1.422.59v2.916a9.094 9.094 0 00-9 9.083v1.5a.834.834 0 001.527.462c3.183-4.775 6.235-5.116 7.473-5.016v3.054a.833.833 0 001.422.589l6-6a.833.833 0 000-1.179l-6-5.999z"
                stroke="#6B7280"
                strokeWidth={1.5}
            />
        </svg>
    )
}
export default function ButtonShare({ shareLink }) {
    const [isModalVisible, setIsModalVisible] = useState(false);

    const showModal = () => {
        setIsModalVisible(true);
    };

    const handleOk = () => {
        setIsModalVisible(false);
    };

    const handleCancel = () => {
        setIsModalVisible(false);
    };

    const facebookLink = (url: string, { quotes, hashtag }: { quotes?: string, hashtag?: string }) => {
        url = "https://www.vietnam.vn/bo-sach-tri-an-cac-the-he-nha-van-ao-linh-dat-giai-a-giai-thuong-sach-quoc-gia/"
        const facebookUrl = 'https://www.facebook.com/sharer/sharer.php' + objectToGetParams({ u: url, quotes, hashtag });
        window.open(facebookUrl, "_blank", "noopener,noreferrer");
    }

    return (
        <div className={`flex flex-col text-sm font-medium leading-none text-gray-500 min-h-[42px] w-[44px]`}>
            <Button
                shape="round"
                className="flex overflow-hidden flex-1 gap-2 justify-center items-center py-2.5 px-4 bg-white border border-gray-100"
                icon={<IconBack />}
                onClick={showModal}
            >
            </Button>
            {/* <Modal
                title="Chia sẻ"
                open={isModalVisible}
                onOk={handleOk}
                onCancel={handleCancel}
                width={'544px'}
                footer={null}
            >
                <Space
                    style={{
                        display: "flex",
                        justifyContent: "center",
                        marginBottom: 16,
                        gap: '24px'
                    }}
                    wrap
                >
                    <Button
                        shape="circle"
                        onClick={() => facebookLink(shareLink, { quotes: 'Đây là nội dung cần share \n\n với nôi dung vhinh1', hashtag: 'hello' })}
                        icon={<FacebookFilled width={'48px'} style={{ color: "#1877F2" }} />}
                    />
                    <Button
                        shape="circle"
                        icon={<TwitterOutlined width={'48px'} style={{ color: "#1DA1F2" }} />}
                    />
                    <Button
                        shape="circle"
                        icon={<PaperClipOutlined width={'48px'} style={{ color: "#E60023" }} />}
                    />
                    <Button
                        shape="circle"
                        icon={<WhatsAppOutlined width={'48px'} style={{ color: "#25D366" }} />}
                    />
                    <Button
                        shape="circle"
                        icon={<LinkedinOutlined width={'48px'} style={{ color: "#0077B5" }} />}
                    />
                    <Button
                        shape="circle"
                        icon={<MailOutlined width={'48px'} style={{ color: "#333333" }} />}
                    />
                    <Button
                        shape="circle"
                        icon={<PrinterOutlined width={'48px'} style={{ color: "#333333" }} />}
                    />
                </Space>
                <Input.Group compact>
                    <Input
                        value={shareLink}
                        readOnly
                        style={{ width: "calc(100% - 110px)", marginLeft: '12px' }}
                    />
                    <Button
                        type="primary"
                        onClick={() => navigator.clipboard.writeText(shareLink)}
                    >
                        Sao chép
                    </Button>
                </Input.Group>
            </Modal> */}
        </div>
    )
}