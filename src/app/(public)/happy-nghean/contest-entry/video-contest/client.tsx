"use client";

import { Form, Input } from "antd";
import ContestEntryLayout from "@/layouts/ContestEntry";
import { useAuth } from "@/providers/auth";
import { IHpvnEvent } from "@/models/hpvn";
import UploadVideoProgress from "./UploadVideoProgress";
import UploadVideo from "./UploadVideo";

const ClientCommopment = ({ happyEvent }: { happyEvent: IHpvnEvent }) => {
    const { t } = useAuth();
    return (
        <ContestEntryLayout
            happyEvent={happyEvent}
            title={t("thaonk.par_video_hp2024") + " " + happyEvent.title}
            imgLabel={t("thaonk.video_title")}
            initProvince="nghe-an"
            disable={true}
        >
            <Form.Item name="type" initialValue="VIDEO" hidden>
                <Input />
            </Form.Item>
            <Form.Item
                name="resources"
                label={<span className="text-gray-700 font-inter-menu">{t("thaonk.video_sub")}</span>}
                valuePropName="fileList"
                required
            >
                {/* <UploadVideo happyEvent={happyEvent} /> */}
                <UploadVideoProgress happyEvent={happyEvent} />
            </Form.Item>
        </ContestEntryLayout>
    );
};

export default ClientCommopment;
