"use client";
import React, { useState } from "react";
import { Modal, Button, Input, Space, message } from "antd";
import { FacebookFilled, TwitterOutlined, WhatsAppOutlined, LinkedinOutlined, MailOutlined, PrinterOutlined, LinkOutlined, PaperClipOutlined } from "@ant-design/icons";
import { useSelector } from "react-redux";
import { RootState, useAppDispatch } from "@/store/store";
import { popupShareLink } from "@/action/popupModalSlice";

function objectToGetParams(object: { [key: string]: string | number | undefined | null }) {
    const params = Object.entries(object)
        .filter(([, value]) => value !== undefined && value !== null)
        .map(([key, value]) => `${encodeURIComponent(key)}=${encodeURIComponent(String(value))}`);

    return params.length > 0 ? `?${params.join("&")}` : "";
}

export default function ModelShareLink() {
    const dispatch = useAppDispatch();

    const shareLinkModal = useSelector((state: RootState) => state.popupModal.shareLinkModal);

    const handleCancel = () => {
        dispatch(popupShareLink({ open: false, link: "" }));
    };

    const facebookLink = (url: string, { quotes, hashtag }: { quotes?: string; hashtag?: string }) => {
        const facebookUrl = "https://www.facebook.com/sharer/sharer.php" + objectToGetParams({ u: url, quotes, hashtag });
        const popupWidth = 600;
        const popupHeight = 400;
        const left = (window.innerWidth - popupWidth) / 2;
        const top = (window.innerHeight - popupHeight) / 2;
        console.log('url', url , facebookUrl)
        window.open(facebookUrl, "Share on Facebook", `width=${popupWidth},height=${popupHeight},top=${top},left=${left},scrollbars=no,toolbar=no,menubar=no,location=no,resizable=no`);
    };

    const copyLink = (url: string) => {
        message.success("Copy thành công");
        navigator.clipboard.writeText(url);
    };

    if (!shareLinkModal.open) {
        return <></>;
    }

    return (
        <Modal title="Chia sẻ" open={shareLinkModal.open} onClose={handleCancel} onCancel={handleCancel} width={"544px"} footer={null}>
            <Space
                style={{
                    display: "flex",
                    justifyContent: "center",
                    marginBottom: 16,
                    gap: "24px",
                }}
                wrap
            >
                <Button
                    shape="circle"
                    onClick={() => facebookLink(shareLinkModal.link, { quotes: "Đây là nội dung cần share \n\n với nôi dung vhinh1", hashtag: "#HappyVietnam2024" })}
                    icon={<FacebookFilled width={"48px"} style={{ color: "#1877F2" }} />}
                />
                <Button shape="circle" icon={<TwitterOutlined width={"48px"} style={{ color: "#1DA1F2" }} />} />
                <Button shape="circle" icon={<PaperClipOutlined width={"48px"} style={{ color: "#E60023" }} />} />
                <Button shape="circle" icon={<WhatsAppOutlined width={"48px"} style={{ color: "#25D366" }} />} />
                <Button shape="circle" icon={<LinkedinOutlined width={"48px"} style={{ color: "#0077B5" }} />} />
                <Button shape="circle" icon={<MailOutlined width={"48px"} style={{ color: "#333333" }} />} />
                <Button shape="circle" icon={<PrinterOutlined width={"48px"} style={{ color: "#333333" }} />} />
            </Space>
            <Input.Group compact>
                <Input value={shareLinkModal.link} readOnly style={{ width: "calc(100% - 110px)", marginLeft: "12px" }} />
                <Button type="primary" onClick={() => copyLink(shareLinkModal.link)}>
                    Sao chép
                </Button>
            </Input.Group>
        </Modal>
    );
}
