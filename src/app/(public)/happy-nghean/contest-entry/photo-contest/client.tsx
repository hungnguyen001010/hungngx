"use client";

import { Form, Input } from "antd";
import ContestEntryLayout from "@/layouts/ContestEntry";
import UploadPhoto from "./UploadPhoto";
import { useAppDispatch } from "@/store/store";
import { useAuth } from "@/providers/auth";
import LoadingData from "@/components/LoadingData";
import { IHappyEventAwards, IHpvnEvent } from "@/models/hpvn";

const ClientCommopment = ({ happyEvent }: { happyEvent: IHpvnEvent }) => {
    const { t } = useAuth();
    return (
        <ContestEntryLayout
            happyEvent={happyEvent}
            title={t("thaonk.par_photo_hp2024") + " " + happyEvent.title}
            imgLabel={t("thaonk.photo_title")}
            initProvince="nghe-an"
            disable={true}
        >
            <Form.Item name="type" initialValue="PHOTO" hidden>
                <Input />
            </Form.Item>
            <Form.Item
                name="resources"
                label={<span className="text-gray-700 font-inter-menu">{t("thaonk.photo_sub")}</span>}
                valuePropName="fileList"
                required
            >
                <UploadPhoto happyEvent={happyEvent} />
            </Form.Item>
        </ContestEntryLayout>
    );
};

export default ClientCommopment;
