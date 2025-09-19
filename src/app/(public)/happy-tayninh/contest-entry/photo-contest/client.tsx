"use client";

import { Form, Input } from "antd";
import ContestEntryLayout from "@/layouts/ContestEntry";

import { useAppDispatch } from "@/store/store";
import { useAuth } from "@/providers/auth";
import LoadingData from "@/components/LoadingData";
import { IHappyEventAwards, IHpvnEvent } from "@/models/hpvn";
import UploadPhoto from "@/app/(public)/happy-vietnam/contest-entry/photo-contest/UploadPhoto";

const ClientCommopment = ({ happyEvent }: { happyEvent: IHpvnEvent }) => {
    const { t } = useAuth();
    return (
        <ContestEntryLayout
            happyEvent={happyEvent}
            title={t("tund.photo_tayninh") + " " + happyEvent.name}
            imgLabel={t("thaonk.photo_title")}
            initProvince="tay-ninh"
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
