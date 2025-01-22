"use client";

import { Form, Input } from "antd";
import ContestEntryLayout from "@/layouts/ContestEntry";
import UploadVideo from "./UploadVideo";

const ClientCommopment = () => {
    return (
        <ContestEntryLayout title={"Dự thi video Happy Vietnam 2024"} imgLabel="Tiêu đề video" locationLabel="Địa điểm của video">
            <Form.Item name="type" initialValue="VIDEO" hidden>
                <Input />
            </Form.Item>
            <Form.Item name="resources" label="Video dự thi" valuePropName="fileList" required>
                <UploadVideo />
            </Form.Item>
        </ContestEntryLayout>
    );
};

export default ClientCommopment;
