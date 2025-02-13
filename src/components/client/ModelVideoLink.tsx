"use client";
import React from "react";
import { Modal } from "antd";

import { useSelector } from "react-redux";
import { RootState, useAppDispatch } from "@/store/store";
import { popupVideoLink } from "@/action/popupModalSlice";
import { useAuth } from "@/providers/auth";

export default function ModelVideoLink() {
    const dispatch = useAppDispatch();

    const videoModal = useSelector((state: RootState) => state.popupModal.videoModal);
    const { isMobile } = useAuth();

    const handleCancel = () => {
        dispatch(popupVideoLink({ open: false, link: "" }));
    };

    if (!videoModal.open) {
        return <React.Fragment></React.Fragment>;
    }

    return (
        <Modal open={videoModal.open} onCancel={handleCancel} onClose={handleCancel} footer={null} width="80%">
            {videoModal.link && (
                <video controls autoPlay className="w-full h-auto">
                    <source src={videoModal.link} type="video/mp4" />
                    Your browser does not support the video tag.
                </video>
            )}
        </Modal>
    );
}
