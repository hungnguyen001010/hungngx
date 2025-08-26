"use client";

import { useAuth } from "@/providers/auth";
import { Modal, Button } from "antd";

interface Props {
    open: boolean;
    onClose: () => void;
    isOk?: boolean;
    isFail?: boolean;
}

export default function ContestModal({ open, onClose, isOk, isFail }: Props) {
    const { t } = useAuth();

    const title = isOk ? t("hpvn.submitOk") : isFail ? t("hpvn.submitFail") : "";

    const content = isOk ? t("hpvn.submitOkms") : isFail ? t("hpvn.submitFailms") : "";

    return (
        <Modal open={open} footer={null} onCancel={onClose} centered className="px-6">
            <div className="p-6 text-center">
                <h2 className={`font-merriweather text-3xl font-bold ${isOk ? "text-green-600" : "text-red-600"}`}>{title}</h2>
                <p className="mt-2 font-inter-body-2 text-gray-600">{content}</p>

                <Button type="primary" className="mt-4 rounded-full px-6" onClick={onClose}>
                    {t("share.yes")}
                </Button>
            </div>
        </Modal>
    );
}
