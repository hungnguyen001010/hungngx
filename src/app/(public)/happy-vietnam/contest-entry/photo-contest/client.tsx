"use client";

import { Form, Input } from "antd";
import ContestEntryLayout from "@/layouts/ContestEntry";
import UploadPhoto from "./UploadPhoto";
import { useAppDispatch } from "@/store/store";
import { useAuth } from "@/providers/auth";
import LoadingData from "@/components/LoadingData";

const ClientCommopment = () => {
    const dispatch = useAppDispatch();

    const { statusUser, useActionPermisson, t } = useAuth();

    if (statusUser == "init" || statusUser == "loading") {
        return (
            <div className="w-full h-[400px]">
                <LoadingData />
            </div>
        );
    }

    return (
        <ContestEntryLayout title={"Dự thi ảnh Happy Vietnam 2024"} imgLabel="Tên ảnh" locationLabel="Địa điểm chụp ảnh">
            <Form.Item name="type" initialValue="PHOTO" hidden>
                <Input />
            </Form.Item>
            <Form.Item name="resources" label="Ảnh dự thi" valuePropName="fileList" required>
                <UploadPhoto />
            </Form.Item>
        </ContestEntryLayout>
    );
};

export default ClientCommopment;
