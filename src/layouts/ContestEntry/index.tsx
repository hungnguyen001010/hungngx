import React from "react";
import { Form, Input, Button, Upload, Select, Row, Typography, Col, message } from "antd";
import { Content } from "antd/es/layout/layout";
import { postContestEntryClient } from "@/modules/hpvn/post-contest-entry-client";
import { LOCATION_OPTIONS, ORG_TYPE_OPTIONS } from "@/common/options";
import { useAuth } from "@/providers/auth";
import { IHpvnEvent } from "@/models/hpvn";

const { TextArea } = Input;
const { Option } = Select;

interface ContestEntryLayoutProps {
    title: string;
    imgLabel?: string;
    locationLabel?: string;
    children: React.ReactNode;
    happyEvent: IHpvnEvent;
}

const ContestEntryLayout: React.FC<ContestEntryLayoutProps> = ({ title, imgLabel, locationLabel, happyEvent, children }) => {
    const [form] = Form.useForm();
    const { t } = useAuth();
    const onFinish = async (values: any) => {
        try {
            if (
                !values.resources ||
                !values.resources[0] ||
                values.resources.length > 1 ||
                !values.resources[0].resource ||
                !values.resources[0].thump ||
                !values.resources[0].resource.resourceId ||
                !values.resources[0].thump.resourceId
            ) {
                throw new Error("Vui lòng chọn ảnh upload!");
            }
            // Gửi dữ liệu lên server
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

            message.success("Gửi thành công!");
            form.resetFields();
        } catch (error) {
            // Hiển thị thông báo lỗi
            message.error(error.message || "Có lỗi xảy ra trong quá trình gửi!");
            console.error("Error:", error);
        }
    };

    const onFinishFailed = (errorInfo: any) => {
        console.log("Failed:", errorInfo);
    };

    return (
        <div className="w-full flex-center max-w-[792px] p-4">
            <Content className="w-full m-auto">
                <Typography.Title level={2} style={{ color: "#142A6C", textAlign: "center" }}>
                    {title}
                </Typography.Title>
                <Form name="photo_contest" layout="vertical" form={form} onFinish={onFinish} onFinishFailed={onFinishFailed}>
                    {children}
                    <Form.Item name="title" label={imgLabel || "Tên ảnh"} rules={[{ required: true, message: t("thaonk.noti_name_title") }]}>
                        <Input />
                    </Form.Item>

                    <Form.Item
                        name="introduction"
                        label={t("thaonk.intro")}
                        rules={[{ required: true, message: t("thaonk.noti_intro") }]}
                        extra={<Typography.Text className="text-[#6B7280]">{t("thaonk.write_brief")}</Typography.Text>}
                    >
                        <TextArea rows={4} />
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
                            <Form.Item
                                name="location"
                                label={locationLabel || "Địa điểm chụp"}
                                rules={[{ required: true, message: t("thaonk.noti_shoot_loca") }]}
                            >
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

export default ContestEntryLayout;
