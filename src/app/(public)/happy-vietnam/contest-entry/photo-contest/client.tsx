"use client";

import { Form, Input } from "antd";
import ContestEntryLayout from "@/layouts/ContestEntry";
import UploadPhoto from "./UploadPhoto";

const ClientCommopment = () => {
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
