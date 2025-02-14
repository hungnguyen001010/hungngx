"use client";
import React, { useState } from "react";
import { Modal, Button, Input, Space, message } from "antd";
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
import { useSelector } from "react-redux";
import { RootState, useAppDispatch } from "@/store/store";
import { popupShareLink } from "@/action/popupModalSlice";
import { useAuth } from "@/providers/auth";
import TelegramIcon from "../Icons/TelegramIcon";
import Facebook2Icon from "../Icons/Facebook2Icon";
import WhatsApp from "../Icons/WhatsApp";
import PrintIcon from "../Icons/PrintIcon";
import Twitter2Icon from "../Icons/Twitter2Icon";
import LinkedinIcon from "../Icons/LinkedinIcon";
import PaperClipIcon from "../Icons/PaperClipIcon";

function objectToGetParams(object: { [key: string]: string | number | undefined | null }) {
    const params = Object.entries(object)
        .filter(([, value]) => value !== undefined && value !== null)
        .map(([key, value]) => `${encodeURIComponent(key)}=${encodeURIComponent(String(value))}`);

    return params.length > 0 ? `?${params.join("&")}` : "";
}

export default function ModelShareLink() {
    const dispatch = useAppDispatch();

    const shareLinkModal = useSelector((state: RootState) => state.popupModal.shareLinkModal);
    const { isMobile } = useAuth();

    const handleCancel = () => {
        dispatch(popupShareLink({ open: false, link: "" }));
    };

    const openLink = (url: string) => {
        const popupWidth = 600;
        const popupHeight = 400;
        const left = (window.innerWidth - popupWidth) / 2;
        const top = (window.innerHeight - popupHeight) / 2;
        window.open(
            url,
            "Share vietnam",
            `width=${popupWidth},height=${popupHeight},top=${top},left=${left},scrollbars=no,toolbar=no,menubar=no,location=no,resizable=no`,
        );
    };

    const facebookLink = (url: string, { quotes, hashtag }: { quotes?: string; hashtag?: string[] }) => {
        const urlShare =
            "https://www.facebook.com/sharer/sharer.php" +
            objectToGetParams({ u: url, quotes, hashtag: hashtag && hashtag[0] ? "#" + hashtag[0].replaceAll(" ", "_") : undefined });
        openLink(urlShare);
    };
    const twitterLink = (url: string, { quotes, hashtag }: { quotes?: string; hashtag?: string[] }) => {
        const urlShare =
            "https://twitter.com/intent/tweet" + objectToGetParams({ u: url, quotes, hashtag: hashtag.length > 0 ? hashtag?.join(",") : undefined });
        openLink(urlShare);
    };

    function whatsappLink(url: string, { title, separator }: { title?: string; separator?: string }) {
        const urlShare =
            "https://" +
            (isMobile ? "api" : "web") +
            ".whatsapp.com/send" +
            objectToGetParams({
                text: title ? title + separator + url : url,
            });

        openLink(urlShare);
    }
    function linkedinLink(url: string, { title, summary, source }: { title?: string; summary?: string; source?: string }) {
        const urlShare = "https://linkedin.com/shareArticle" + objectToGetParams({ url, mini: "true", title, summary, source });
        openLink(urlShare);
    }

    function telegramLink(url: string, { title }: { title?: string }) {
        const urlShare =
            "https://telegram.me/share/url" +
            objectToGetParams({
                url,
                text: title,
            });

        openLink(urlShare);
    }

    function pinterestLink(url: string) {
        const urlShare =
            "https://www.pinterest.com/pin/create/button/" +
            objectToGetParams({
                url,
            });

        openLink(urlShare);
    }

    function printLink() {
        window.print();
    }
    const copyLink = (url: string) => {
        message.success("Copy thành công");
        navigator.clipboard.writeText(url);
    };

    if (!shareLinkModal.open) {
        return <React.Fragment></React.Fragment>;
    }

    return (
        <Modal title="Chia sẻ" open={shareLinkModal.open} onClose={handleCancel} onCancel={handleCancel} width={"480px"} footer={null}>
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
                    style={{ width: "48px", height: "48px", background: "#3D5A96", boxShadow: " 0px 7.38px 14.77px 0px #0000001A" }}
                    onClick={() => facebookLink(shareLinkModal.link, { hashtag: shareLinkModal.hashtag })}
                    icon={<Facebook2Icon />}
                />
                <Button
                    shape="circle"
                    //;
                    style={{ width: "48px", height: "48px", background: "#000000", boxShadow: " 0px 7.38px 14.77px 0px #0000001A" }}
                    onClick={() => twitterLink(shareLinkModal.link, { hashtag: shareLinkModal.hashtag })}
                    icon={<Twitter2Icon />}
                />
                <Button
                    shape="circle"
                    style={{ width: "48px", height: "48px", background: "#FF0000", boxShadow: " 0px 7.38px 14.77px 0px #0000001A" }}
                    onClick={() => pinterestLink(shareLinkModal.link)}
                    icon={<PaperClipIcon />}
                />
                <Button
                    shape="circle"
                    style={{ width: "48px", height: "48px", background: "#00E510", boxShadow: " 0px 7.38px 14.77px 0px #0000001A" }}
                    onClick={() => whatsappLink(shareLinkModal.link, {})}
                    icon={<WhatsApp />}
                />
                <Button
                    shape="circle"
                    style={{ width: "48px", height: "48px", background: "#007AB7", boxShadow: " 0px 7.38px 14.77px 0px #0000001A" }}
                    onClick={() => linkedinLink(shareLinkModal.link, {})}
                    icon={<LinkedinIcon />}
                />
                <Button
                    shape="circle"
                    style={{ width: "48px", height: "48px", background: "#45AEE4", boxShadow: " 0px 7.38px 14.77px 0px #0000001A" }}
                    icon={<TelegramIcon onClick={() => telegramLink(shareLinkModal.link, {})} />}
                />
                {/* <Button shape="circle" style={{ width: "48px", height: "48px" }} icon={<MailOutlined width={"48px"} style={{ color: "#333333" }} />} /> */}
                {/* <Button shape="circle" style={{ width: "48px", height: "48px", background: "#333333" }} onClick={() => printLink()} icon={<PrintIcon />} /> */}
            </Space>
            <Input.Group compact>
                <Input value={shareLinkModal.link} prefix={<LinkOutlined />} readOnly style={{ width: "calc(100% - 110px)", marginLeft: "12px" }} />
                <Button type="primary" onClick={() => copyLink(shareLinkModal.link)}>
                    Sao chép
                </Button>
            </Input.Group>
        </Modal>
    );
}
