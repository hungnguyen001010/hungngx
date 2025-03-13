"use client";
import { sendMailContact } from "@/modules/auth/get-me";
import { useAuth } from "@/providers/auth";
import { CheckCircleFilled, CheckCircleOutlined, CloseCircleFilled, EnvironmentOutlined, MailOutlined, PhoneOutlined } from "@ant-design/icons";
import { FaxOutlined } from "@mui/icons-material";
import { Button, Col, Form, Input, Modal, Row, Space } from "antd";
import { useEffect, useState } from "react";

const ClientCommopment = () => {
    const [open, setOpen] = useState<boolean>(false);
    const [msg, setMsg] = useState<string>("Failed to send email");
    const { t, lang } = useAuth();
    const onFinish = async values => {
        console.log("Received values from form: ", values);
        try {
            const response = await sendMailContact({
                email: values.email,
                name: values.name,
                type: "contact-us",
                text: values.message,
            });
            if (response.error == 0) {
                console.log("Email sent successfully");
                setMsg("");
            } else {
                console.error("Failed to send email");
                setMsg("Failed to send email");
            }
            setOpen(true);
        } catch (error) {
            console.error("Error sending email:", error);
            setMsg("Failed to send email");
            setOpen(true);
        }
    };
    const handleCancel = () => {
        setOpen(false);
    };

    const currentLang = lang ? lang : "vi";

    return (
        <div className="container mt-8 mx-auto w-full px-4 sm:px-6 lg:px-8">
            <Row gutter={[24, 24]} className="flex-col lg:flex-row">
                {/* <Col span={3}></Col> */}
                <Col span={24} lg={11} className="order-1">
                    <h2 className="font-merr-hp text-primary">{t("thaonk.connect_us")}</h2>
                    <Form layout="vertical" onFinish={onFinish}>
                        <Form.Item name="name" label={t("thaonk.full_name")} rules={[{ required: true, message: t("thaonk.enter_full_name") }]}>
                            <Input placeholder={t("thaonk.enter_full_name")} />
                        </Form.Item>
                        <Form.Item name="email" label="Email" rules={[{ required: true, message: t("thaonk.enter_email") }]}>
                            <Input placeholder={t("thaonk.enter_email")} />
                        </Form.Item>
                        <Form.Item name="message" label={t("thaonk.message")} rules={[{ required: true, message: t("thaonk.enter_message") }]}>
                            <Input.TextArea rows={4} placeholder={t("thaonk.enter_message")} />
                        </Form.Item>
                        <Form.Item className="absolute right-3">
                            <Button type="default" className="text-[#1D4ED8] bold bg-[#DBEAFE]" htmlType="submit">
                                {t("thaonk.save")}
                            </Button>
                        </Form.Item>
                    </Form>
                </Col>
                <Col span={2} className="order-2 flex justify-center">
                    <div className="border-l-2 border-gray-300 h-full w-5"></div>
                </Col>
                <Col span={24} lg={11} className="order-3">
                    <h2 className="font-merr-hp text-primary">
                        {t("thaonk.dep_foreign_inf")} - {t("thaonk.MIC")}
                    </h2>
                    <div>
                        <p>
                            <span className="font-semibold">{t("thaonk.phone")}: </span> (024) 3824 5850
                        </p>
                        <p>
                            <span className="font-semibold">Fax: </span> (024) 3825 3954
                        </p>
                        <p>
                            <span className="font-semibold">Email: </span> info@vietnam.vn
                        </p>
                    </div>
                    <div>
                        {/* Embed the map here, e.g., using Google Maps iframe */}
                        <iframe
                            src={`https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3724.4142251255653!2d105.80341107751887!3d21.01610558820859!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3135ab60a00d6f63%3A0x453c33d0aae206b0!2zMTE1IMSQLiBUcuG6p24gRHV5IEjGsG5nLCBUcnVuZyBIb8OgLCBD4bqndSBHaeG6pXksIEjDoCBO4buZaSwgVmnhu4d0IE5hbQ!5e0!3m2!1s${currentLang}!2s!4v1737515326729!5m2!1s${currentLang}!2s`}
                            width="100%"
                            height="450"
                            style={{ border: 0 }}
                            // width="100%"
                            // height="400"
                            //allowFullScreen=""
                            loading="lazy"
                        ></iframe>
                    </div>
                </Col>
            </Row>
            <Modal title={t("share.share")} open={open} onClose={handleCancel} onCancel={handleCancel} footer={null}>
                <Space
                    style={{
                        display: "flex",
                        justifyContent: "center",
                        marginBottom: 16,
                        flexDirection: "column",
                        gap: "24px",
                    }}
                    wrap
                >
                    {!msg && (
                        <CheckCircleFilled
                            width={48}
                            height={48}
                            style={{
                                fontSize: "48px",
                                color: "#D1FAE5",
                            }}
                        />
                    )}
                    {msg && (
                        <CloseCircleFilled
                            width={48}
                            height={48}
                            style={{
                                fontSize: "48px",
                                color: "red",
                            }}
                        />
                    )}
                    <div className="finter-6-mediun text-gray-900">{msg && msg.length > 0 ? msg : t("thaonk.succ_sent_contact")}</div>
                </Space>
            </Modal>
        </div>
    );
};

export default ClientCommopment;
