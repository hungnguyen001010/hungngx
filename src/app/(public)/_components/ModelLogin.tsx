"use client";
import React, { useState } from "react";
import { Modal, Button, Input, Space, message, Flex } from "antd";
import { FacebookFilled, TwitterOutlined, WhatsAppOutlined, LinkedinOutlined, MailOutlined, PrinterOutlined, LinkOutlined, PaperClipOutlined } from "@ant-design/icons";
import { useSelector } from "react-redux";
import { RootState, useAppDispatch } from "@/store/store";
import { popupLoginSubmission } from "@/action/popupLoginSlice";
import { getLoginURL, getS3URL } from "@/utils/url-utils";

export default function ModelLogin() {
    const dispatch = useAppDispatch();

    const open = useSelector((state: RootState) => state.popupLogin.open);
    const link = useSelector((state: RootState) => state.popupLogin.link);

    const handleOk = () => {
        // dispatch(popupLoginSubmission({ open: false, link: "" }));
        const login = getLoginURL(link);
        window.open(login, '_self');
    };

    const handleCancel = () => {
        dispatch(popupLoginSubmission({ open: false, link: "" }));
    };
    return (
        <Modal closeIcon={false} open={open} onClose={handleCancel} onOk={handleOk} onCancel={handleCancel} width={"544px"} footer={null}>
            <div className="flex flex-col flex-center">
                <h2 className="modal-title finter-6-mediun text-gray-900 text-center">Đăng nhập để bình chọn</h2>
                <p className="modal-content finter-left text-gray-500 text-center">
                    Bạn cần đăng nhập để thực hiện bình chọn.
                </p>
                <p className="modal-content finter-left text-gray-500 text-center" style={{
                    width: "464px",
                    maxWidth: "90%"
                }}>
                    Hãy đăng nhập ngay để lưu kết quả của bạn và tham gia các tính năng hấp dẫn khác!
                </p>
                <div className="modal-footer flex gap-3 w-full">
                    <Button className="cancel-btn w-full" style={{ width: '100%' }} onClick={handleCancel}>
                        Hủy
                    </Button>
                    <Button className="login-btn w-full" style={{ width: '100%' }} type="primary" onClick={handleOk}>
                        Đăng nhập ngay
                    </Button>
                </div>
            </div>
        </Modal>
    );
}
