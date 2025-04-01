"use client";

import React from "react";
import { Form, Input, Button, Select, Row, Typography, Col, message } from "antd";
import { Content } from "antd/es/layout/layout";
import UploadPhotoCollection from "./UploadPhotoCollection";
import { postContestEntryClient } from "@/modules/hpvn/post-contest-entry-client";
import { LOCATION_OPTIONS, ORG_TYPE_OPTIONS } from "@/common/options";
import { useAuth } from "@/providers/auth";
import { IHpvnEvent } from "@/models/hpvn";

const { TextArea } = Input;
const { Option } = Select;
const { Text, Title } = Typography;

interface ContestEntryLayoutProps {
    title: string;
    imgLabel?: string;
    locationLabel?: string;
    children: React.ReactNode;
}

const ClientCommopment = ({ happyEvent }: { happyEvent: IHpvnEvent }) => {
    const [form] = Form.useForm();
    const [resetPhotoCollection, setResetPhotoCollection] = React.useState(false);
    const { t } = useAuth();
    const onFinish = async (values: any) => {
        console.log("Success:", values);
        if (values.resources?.length < 2 || !values.resources?.[0]?.resource || !values.resources?.[1]?.resource) {
            message.error("Phải có ảnh đại diện và ít nhất 1 ảnh dự thi");
            throw new Error("Phải có ảnh đại diện và ít nhất 1 ảnh dự thi");
        }
        const response = await postContestEntryClient(
            {
                title: values.title,
                type: values.type,
                content: values.introduction,
                data: {
                    resources:
                        values.resources?.map(e => {
                            return {
                                resourceId: e.resource?.resourceId,
                                thumpId: e.thump?.resourceId,
                                desc: e.desc,
                            };
                        }) || [],
                },
                location: values.location,
                orgType: values.unit,
            },
            happyEvent.slug,
        );

        // Kiểm tra nếu phản hồi lỗi
        if (!response) {
            throw new Error("Có lỗi xảy ra!");
        }

        message.success("Dự thi thành công!");

        form.resetFields();

        // form.resetFields();
        // setResetPhotoCollection(true);
        // setTimeout(() => setResetPhotoCollection(false), 0);
    };

    const onFinishFailed = (errorInfo: any) => {
        console.log("Failed:", errorInfo);
        message.error("Dự thi thất bại!");
    };

    return (
        <div className="w-full flex-center max-w-[792px] p-4">
            <Content className="w-full">
                <Title level={2} style={{ color: "#142A6C", textAlign: "center" }}>
                    {t("thaonk.par_album_hp2024") + " " + happyEvent.title}
                </Title>
                <Form
                    form={form}
                    name="photo_contest"
                    layout="vertical"
                    initialValues={{
                        title: "",
                        introduction: "",
                        resources: [],
                        unit: undefined,
                        location: undefined,
                    }}
                    onFinish={onFinish}
                    onFinishFailed={onFinishFailed}
                >
                    <Form.Item name="type" initialValue="PHOTO_ALBUM" hidden>
                        <Input />
                    </Form.Item>
                    <Form.Item name="title" label={t("thaonk.album_title")} rules={[{ required: true, message: t("thaonk.noti_name_title") }]}>
                        <Input />
                    </Form.Item>

                    <div className="flex flex-col">
                        <Form.Item name="introduction" label={t("thaonk.intro")} rules={[{ required: true, message: t("thaonk.noti_intro") }]}>
                            <TextArea rows={4} />
                        </Form.Item>

                        <Text className="text-[#6B7280] mt-[-10px] mb-6">{t("thaonk.write_brief")}</Text>
                    </div>

                    <Form.Item name="resources" label={t("thaonk.photo_sub")} valuePropName="fileList" required>
                        <UploadPhotoCollection resetPhotoCollection={resetPhotoCollection} happyEvent={happyEvent}></UploadPhotoCollection>
                    </Form.Item>

                    <Row gutter={[16, 16]} className="mb-4">
                        <Col span={12}>
                            <Form.Item name="unit" label={t("thaonk.division")} rules={[{ required: true, message: t("thaonk.noti_division") }]}>
                                <Select placeholder={t("thaonk.choose_division")}>
                                    {ORG_TYPE_OPTIONS.map(e => {
                                        return (
                                            <Option key={e.value} value={e.value}>
                                                {e.label}
                                            </Option>
                                        );
                                    })}
                                </Select>
                            </Form.Item>
                        </Col>

                        <Col span={12}>
                            <Form.Item name="location" label={t("share.location")} rules={[{ required: true, message: t("thaonk.noti_shoot_loca") }]}>
                                <Select placeholder={t("thaonk.choose")}>
                                    {LOCATION_OPTIONS.filter(e => e.value != "all").map(e => {
                                        return (
                                            <Option key={e.value} value={e.value}>
                                                {e.label}
                                            </Option>
                                        );
                                    })}
                                </Select>
                            </Form.Item>
                        </Col>
                    </Row>

                    <Form.Item className="text-right">
                        <Button type="primary" htmlType="submit" className="text-white bg-primary">
                            {t("share.submit")}
                        </Button>
                    </Form.Item>
                </Form>
            </Content>
        </div>
    );
};

export default ClientCommopment;
