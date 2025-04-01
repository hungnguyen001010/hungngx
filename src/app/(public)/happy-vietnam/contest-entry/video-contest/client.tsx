"use client";

import { Form, Input } from "antd";
import ContestEntryLayout from "@/layouts/ContestEntry";
import UploadVideo from "./UploadVideo";
import { useAuth } from "@/providers/auth";
import { IHpvnEvent } from "@/models/hpvn";

const ClientCommopment = ({ happyEvent }: { happyEvent: IHpvnEvent }) => {
    const { t } = useAuth();
    return (
        <ContestEntryLayout
            happyEvent={happyEvent}
            title={t("thaonk.par_video_hp2024") + " " + happyEvent.title}
            imgLabel={t("thaonk.video_title")}
            locationLabel={t("share.location")}
        >
            <Form.Item name="type" initialValue="VIDEO" hidden>
                <Input />
            </Form.Item>
            <Form.Item name="resources" label={t("thaonk.video_sub")} valuePropName="fileList" required>
                <UploadVideo happyEvent={happyEvent} />
            </Form.Item>
        </ContestEntryLayout>
    );
};

export default ClientCommopment;
