"use client";

import React, { useMemo, useState } from "react";
import { Form, Input, Button, Upload, Select, Row, Typography, Col, message, Checkbox } from "antd";
import { Content } from "antd/es/layout/layout";
import { postContestEntryClient } from "@/modules/hpvn/post-contest-entry-client";
import { COUNTRY_OPTIONS, LOCATION_OPTIONS, useOrgTypeOptions } from "@/common/options";
import { useAuth } from "@/providers/auth";
import { IHpvnEvent } from "@/models/hpvn";
import { textIncludes } from "@/utils/common-utils";
import { PROVINCE_OPTIONS } from "@/common/location";
import { getCountryList } from "@/utils/dayutils";
import { MAP_WEB_DOMAIN } from "@/common/constant";
import { usePathname } from "next/navigation";

const { TextArea } = Input;
const { Option } = Select;
const { Text } = Typography;

interface ContestEntryLayoutProps {
    title: string;
    imgLabel?: string;
    children: React.ReactNode;
    happyEvent: IHpvnEvent;
    initProvince?: string;
    disable?: boolean;
}

const ContestEntryLayout: React.FC<ContestEntryLayoutProps> = ({ title, imgLabel, happyEvent, children, initProvince, disable }) => {
    const [form] = Form.useForm();
    const country = Form.useWatch("country", form);
    const province = Form.useWatch("province", form);
    const [loading, setLoading] = useState(false);

    const defaultCountry = "vn";
    const ORG_TYPE_OPTIONS = useOrgTypeOptions();

    const isVN = !country || country === defaultCountry;

    const { t, lang, getLink } = useAuth();

    const pathname = usePathname();
    const subPath = pathname?.split("/")?.[1] || "happy-vietnam";

    const domainMap = subPath === "happy-nghean" ? MAP_WEB_DOMAIN.NGHEAN : MAP_WEB_DOMAIN.HAPPY;

    const contestRuleUrl = getLink(domainMap, "/contest-rules", "_blank");
    const onFinish = async (values: any) => {
        try {
            setLoading(true);
            if (
                !values.resources ||
                !values.resources[0] ||
                values.resources.length > 1 ||
                !values.resources[0].resource ||
                !values.resources[0].thump ||
                !values.resources[0].resource.resourceId ||
                !values.resources[0].thump.resourceId
            ) {
                throw new Error(t("tund.select_upload"));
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
                    location: values.country && values.country != defaultCountry ? values.country : values.province,
                    country: values.country,
                    province: values.province,
                    district: values.district,
                    address: values.address,
                    orgType: values.unit,
                },
                happyEvent.slug,
            );

            // Kiểm tra nếu phản hồi lỗi
            if (!response) {
                throw new Error(t("tund.upload_error"));
            }

            message.success(t("tund.upload_success"));
            form.resetFields();
        } catch (error) {
            // Hiển thị thông báo lỗi
            message.error(error.message || t("tund.upload_error"));
            console.error("Error:", error);
        } finally {
            setLoading(false);
        }
    };

    const onFinishFailed = (errorInfo: any) => {
        console.log("Failed:", errorInfo);
    };

    const countryMap = useMemo(() => {
        const list = getCountryList("en");
        return list.map(item => (item.value === "vn" ? { ...item, label: "Việt Nam" } : item));
    }, []);

    return (
        <div className="w-full flex-center max-w-[792px] p-4">
            <Content className="w-full m-auto">
                <Typography.Title level={2} style={{ color: "#142A6C", textAlign: "center" }}>
                    {title}
                </Typography.Title>
                <Form
                    name="photo_contest"
                    layout="vertical"
                    form={form}
                    initialValues={{
                        title: "",
                        introduction: "",
                        resources: [],
                        unit: ORG_TYPE_OPTIONS[0].value,
                        location: undefined,
                        country: defaultCountry,
                        province: undefined,
                        district: undefined,
                        address: undefined,
                        checkbox: undefined,
                    }}
                    onFinish={onFinish}
                    onFinishFailed={onFinishFailed}
                >
                    {children}
                    <Form.Item
                        name="title"
                        label={<span className="text-gray-700 font-inter-menu">{imgLabel || "Tên ảnh"}</span>}
                        rules={[{ required: true, message: t("thaonk.noti_name_title") }]}
                    >
                        <Input />
                    </Form.Item>

                    <div className="flex flex-col">
                        <Form.Item
                            name="introduction"
                            label={<span className="text-gray-700 font-inter-menu">{t("thaonk.intro")}</span>}
                            rules={[{ required: true, message: t("thaonk.noti_intro") }]}
                        >
                            <TextArea rows={4} />
                        </Form.Item>
                        <Text className="text-gray-500 finter-left mt-[-10px] mb-6">{t("thaonk.write_brief")}</Text>
                    </div>

                    <Row gutter={[16, 16]}>
                        <Col span={24}>
                            <Form.Item
                                name="unit"
                                label={<span className="text-gray-700 font-inter-menu">{t("thaonk.division")}</span>}
                                rules={[{ required: true, message: t("thaonk.noti_division") }]}
                            >
                                <Select placeholder={t("thaonk.choose_division")} defaultValue={ORG_TYPE_OPTIONS[1].value}>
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
                    </Row>
                    <Row gutter={[16, 16]} className="mb-2">
                        <Col span={24}>
                            <span className="text-gray-700 font-inter-menu">{t("share.location")}</span>
                        </Col>
                    </Row>

                    <Row gutter={[16, 16]}>
                        <Col md={8} sm={24} xs={24}>
                            <Form.Item
                                className="mb-0"
                                label={<span className="text-gray-500 finter-left">{t("tund.country")}</span>}
                                name="country"
                                rules={[{ required: true, message: t("tund.select_country") }]}
                            >
                                <Select
                                    disabled={disable}
                                    placeholder={t("thaonk.choose")}
                                    showSearch
                                    filterOption={(input, option) => textIncludes(option.label, input) || textIncludes(option.value, input)}
                                    defaultValue={defaultCountry}
                                    options={countryMap.filter(e => e.value != "all")}
                                />
                            </Form.Item>
                        </Col>
                        {isVN && (
                            <Col md={8} sm={24} xs={24}>
                                <Form.Item
                                    className="mb-0"
                                    name="province"
                                    label={<span className="text-gray-500 finter-left">{t("tund.province")}</span>}
                                    initialValue={initProvince}
                                    rules={[
                                        {
                                            validator: async (_, value) => {
                                                const country = form.getFieldValue("country");
                                                if ((!country || country === "vi") && !value) {
                                                    throw new Error(t("tund.select_province"));
                                                }
                                            },
                                        },
                                    ]}
                                >
                                    <Select
                                        disabled={disable}
                                        placeholder={t("thaonk.choose")}
                                        showSearch
                                        filterOption={(input, option) => textIncludes(option.label, input) || textIncludes(option.value, input)}
                                        options={LOCATION_OPTIONS.filter(e => e.value != "all")}
                                    />
                                </Form.Item>
                            </Col>
                        )}
                        {isVN && (
                            <Col md={8} sm={24} xs={24}>
                                <Form.Item
                                    className="mb-0"
                                    name="district"
                                    label={<span className="text-gray-500 finter-left">{t("tund.commune")}</span>}
                                    rules={[
                                        {
                                            validator: async (_, value) => {
                                                const country = form.getFieldValue("country");
                                                if ((!country || country === "vi") && !value) {
                                                    throw new Error(t("tund.select_commune"));
                                                }
                                            },
                                        },
                                    ]}
                                >
                                    <Select
                                        placeholder={t("thaonk.choose")}
                                        showSearch
                                        filterOption={(input, option) => textIncludes(option.label, input) || textIncludes(option.value, input)}
                                        options={PROVINCE_OPTIONS.find(e => e.value == province)
                                            ?.districts?.sort((a, b) => a?.name?.localeCompare(b?.name))
                                            .map(e => ({
                                                label: e.name,
                                                value: e.codename,
                                            }))}
                                    />
                                </Form.Item>
                            </Col>
                        )}
                        <Col span={24}>
                            <Form.Item
                                name="address"
                                label={<span className="text-gray-500 finter-left">{t("share.address")}</span>}
                                rules={[{ required: false }]}
                            >
                                <TextArea rows={2} />
                            </Form.Item>
                        </Col>
                    </Row>
                    <Form.Item name="checkbox" valuePropName="checked" rules={[{ required: true, message: t("tund.plesae_agree") }]}>
                        <Checkbox>
                            {t("tund.read_agree")}{" "}
                            <a className="text-gray-700 font-inter-menu underline hover:text-primary/80" href={contestRuleUrl}>
                                {t("tund.constest_rule")}
                            </a>{" "}
                            {t("tund.and")}{" "}
                            <a
                                href={getLink(MAP_WEB_DOMAIN.VIETNAM, "/privacy-policy", "_blank")}
                                className="text-gray-700 font-inter-menu underline hover:text-primary/80"
                            >
                                {t("tund.privacy_policy")}
                            </a>
                        </Checkbox>
                    </Form.Item>
                    <Form.Item className="text-right">
                        <Button type="primary" htmlType="submit" className="text-white bg-primary" loading={loading}>
                            {t("share.submit")}
                        </Button>
                    </Form.Item>
                </Form>
            </Content>
        </div>
    );
};

export default ContestEntryLayout;
