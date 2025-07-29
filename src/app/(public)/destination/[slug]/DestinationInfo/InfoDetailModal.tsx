import { IDestinationInfoItem } from "@/models/destination";
import { Modal } from "antd";
import { FC } from "react";

interface Props {
    data: IDestinationInfoItem;
    open: boolean;
    onClose: () => void;
}

const InfoDetailModal: FC<Props> = ({ data, open, onClose }) => {
    return (
        <Modal open={open} onCancel={onClose} footer={null} centered width={600}>
            <div className="flex flex-col gap-2 text-[15px]">
                {data.icon}
                <h2 className="font-bold">{data.label}</h2>
                <div className="text-base leading-relaxed whitespace-pre-line">{data.value}</div>
            </div>
        </Modal>
    );
};

export default InfoDetailModal;
