"use client";

import { Form, Input } from "antd";
import ContestEntryLayout from "@/layouts/ContestEntry";
import UploadPhoto from "./UploadPhoto";
import { useAppDispatch } from "@/store/store";
import { useAuth } from "@/providers/auth";
import LoadingData from "@/components/LoadingData";

const ClientCommopment = () => {
    const { t } = useAuth();
    return (
        <ContestEntryLayout title={t('thaonk.par_photo_hp2024')} imgLabel={t('thaonk.photo_title')} locationLabel={t('share.location')}>
            <Form.Item name="type" initialValue="PHOTO" hidden>
                <Input />
            </Form.Item>
            <Form.Item name="resources" label={t('thaonk.photo_sub')} valuePropName="fileList" required>
                <UploadPhoto />
            </Form.Item>
        </ContestEntryLayout>
    );
};

export default ClientCommopment;
