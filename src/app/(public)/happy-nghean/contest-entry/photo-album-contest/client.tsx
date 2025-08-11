"use client";

import React, { useEffect, useMemo } from "react";
import { Form, Input, Button, Select, Row, Typography, Col, message, Checkbox } from "antd";
import { Content } from "antd/es/layout/layout";

import { postContestEntryClient } from "@/modules/hpvn/post-contest-entry-client";
import { COUNTRY_OPTIONS, LOCATION_OPTIONS, useOrgTypeOptions } from "@/common/options";
import { useAuth } from "@/providers/auth";
import { IHpvnEvent } from "@/models/hpvn";
import { textIncludes } from "@/utils/common-utils";
import { PROVINCE_OPTIONS } from "@/common/location";
import { getCountryList } from "@/utils/dayutils";
import { MAP_WEB_DOMAIN } from "@/common/constant";
import { TuneRounded } from "@mui/icons-material";
import UploadPhotoCollection from "@/app/(public)/happy-vietnam/contest-entry/photo-album-contest/UploadPhotoCollection";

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
    const country = Form.useWatch("country", form);
    const province = Form.useWatch("province", form);

    const [resetPhotoCollection, setResetPhotoCollection] = React.useState(false);
    const [loading, setLoading] = React.useState(false);

    const { t, lang, getLink } = useAuth();

    const defaultCountry = "vn";
    const ORG_TYPE_OPTIONS = useOrgTypeOptions();
    console.log(ORG_TYPE_OPTIONS);

    const isVN = !country || country === defaultCountry;

    const onFinish = async (values: any) => {
        try {
            setLoading(true);
            console.log("Success:", values);
            if (values.resources?.length < 2 || !values.resources?.[0]?.resource || !values.resources?.[1]?.resource) {
                message.error(t("tund.album_error_at_least"));
                throw new Error(t("tund.album_error_at_least"));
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

            // form.resetFields();
            // setResetPhotoCollection(true);
            // setTimeout(() => setResetPhotoCollection(false), 0);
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
        message.error(t("tund.upload_error"));
    };

    const countryMap = useMemo(() => {
        const list = getCountryList("en");
        return list.map(item => (item.value === "vn" ? { ...item, label: "Việt Nam" } : item));
    }, []);

    return (
        <div className="w-full flex-center max-w-[792px] p-4">
            <Content className="w-full">
                <Title level={2} style={{ color: "#142A6C", textAlign: "center" }}>
                    {t("tund.photo_album_nghean") + " " + happyEvent.title}
                </Title>
                <Form
                    form={form}
                    name="photo_contest"
                    layout="vertical"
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
                    <Form.Item name="type" initialValue="PHOTO_ALBUM" hidden>
                        <Input />
                    </Form.Item>
                    <Form.Item
                        name="title"
                        label={<span className="text-gray-700 font-inter-menu">{t("thaonk.album_title")}</span>}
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

                    <Form.Item
                        name="resources"
                        label={<span className="text-gray-700 font-inter-menu">{t("thaonk.photo_sub")}</span>}
                        valuePropName="fileList"
                        required
                    >
                        <UploadPhotoCollection resetPhotoCollection={resetPhotoCollection} happyEvent={happyEvent}></UploadPhotoCollection>
                    </Form.Item>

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
                                initialValue={"vn"}
                                rules={[{ required: true, message: t("tund.select_country") }]}
                            >
                                <Select
                                    disabled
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
                                    initialValue={"nghe-an"}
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
                                        disabled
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
                            <Form.Item name="address" label={<span className="text-gray-500 finter-left">{"Địa chỉ"}</span>} rules={[{ required: false }]}>
                                <TextArea rows={2} />
                            </Form.Item>
                        </Col>
                    </Row>
                    <Form.Item name="checkbox" valuePropName="checked" rules={[{ required: true, message: t("tund.please_agree") }]}>
                        <Checkbox>
                            {t("tund.read_agree")}{" "}
                            <a
                                href={getLink(MAP_WEB_DOMAIN.NGHEAN, "/contest-rules", "_blank")}
                                className="text-gray-700 font-inter-menu underline hover:text-primary/80"
                            >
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

export default ClientCommopment;
