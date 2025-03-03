"use client";
import React, { useState } from "react";
import { Modal, Button, Input, Space, message, Flex } from "antd";
import { useSelector } from "react-redux";
import { RootState, useAppDispatch } from "@/store/store";
import { popupLoginSubmission } from "@/action/popupModalSlice";
import { getLoginURL } from "@/utils/url-utils";

export default function ModelLogin() {
    const dispatch = useAppDispatch();

    const loginModal = useSelector((state: RootState) => state.popupModal.loginModal);

    const handleOk = (link: string) => {
        // dispatch(popupLoginSubmission({ open: false, link: "" }));
        const login = getLoginURL(link);
        window.open(login, "_self");
    };

    const handleCancel = () => {
        dispatch(popupLoginSubmission({ open: false, link: "" }));
    };

    if (!loginModal.open) {
        return <React.Fragment></React.Fragment>;
    }

    return (
        <Modal closeIcon={false} open={loginModal.open} onClose={handleCancel} onCancel={handleCancel} width={"544px"} footer={null}>
            <div className="flex flex-col flex-center">
                <h2 className="modal-title finter-6-mediun text-gray-900 text-center">Đăng nhập để thực hiện</h2>
                <p className="modal-content finter-left text-gray-500 text-center">Bạn cần đăng nhập để thực hiện thao tác này.</p>
                <p
                    className="modal-content finter-left text-gray-500 text-center"
                    style={{
                        width: "464px",
                        maxWidth: "90%",
                    }}
                >
                    Hãy đăng nhập ngay để lưu kết quả của bạn và tham gia các tính năng hấp dẫn khác!
                </p>
                <div className="modal-footer flex gap-3 w-full">
                    <Button className="cancel-btn w-full" style={{ width: "100%" }} onClick={handleCancel}>
                        Hủy
                    </Button>
                    <Button className="login-btn w-full" style={{ width: "100%" }} type="primary" onClick={() => handleOk(loginModal.link)}>
                        Đăng nhập ngay
                    </Button>
                </div>
            </div>
        </Modal>
    );
}
