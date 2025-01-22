"use client";
import { EnvironmentOutlined, MailOutlined, PhoneOutlined } from "@ant-design/icons";
import { FaxOutlined } from "@mui/icons-material";
import { Button, Col, Form, Input, Row } from "antd";

const Page = () => {
    const onFinish = async values => {
        console.log("Received values from form: ", values);
        try {
            const response = await fetch("/api/send-email", {
                method: "POST",
                headers: {
                    "Content-Type": "application/json",
                },
                body: JSON.stringify({
                    to: "info@vietnam.com",
                    subject: "Contact Us Form Submission",
                    text: `Name: ${values.name}\nEmail: ${values.email}\nMessage: ${values.message}`,
                }),
            });
            if (response.ok) {
                console.log("Email sent successfully");
            } else {
                console.error("Failed to send email");
            }
        } catch (error) {
            console.error("Error sending email:", error);
        }
    };

    return (
        <div className="container mt-8 mx-10 w-full">
            <Row gutter={24}>
                <Col span={3}></Col>
                <Col span={8}>
                    <h2 className="font-merr-hp text-primary">Kết nối với chúng tôi</h2>
                    <Form layout="vertical" onFinish={onFinish}>
                        <Form.Item name="name" label="Họ tên" rules={[{ required: true, message: "Nhập họ và tên" }]}>
                            <Input placeholder="Nhập họ và tên" />
                        </Form.Item>
                        <Form.Item name="email" label="Email" rules={[{ required: true, message: "Nhập email" }]}>
                            <Input placeholder="Nhập email" />
                        </Form.Item>
                        <Form.Item name="message" label="Lời nhắn" rules={[{ required: true, message: "Nhập lời nhắn" }]}>
                            <Input.TextArea rows={4} placeholder="Nhập lời nhắn" />
                        </Form.Item>
                        <Form.Item className="absolute right-3">
                            <Button type="default" className="text-[#1D4ED8] bold bg-[#DBEAFE]" htmlType="submit">
                                Lưu
                            </Button>
                        </Form.Item>
                    </Form>
                </Col>
                <Col span={2}>
                    <div className="border-l-2 border-gray-300 h-full my-8 w-5"></div>
                </Col>
                <Col span={8}>
                    <h2 className="font-merr-hp text-primary">CỤC THÔNG TIN ĐỐI NGOẠI BỘ THÔNG TIN VÀ TRUYỀN THÔNG</h2>
                    <div>
                        <p>
                            <span className="font-semibold">Điện thoại: </span> (024) 3824 5850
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
                            src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3724.4142251255653!2d105.80341107751887!3d21.01610558820859!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3135ab60a00d6f63%3A0x453c33d0aae206b0!2zMTE1IMSQLiBUcuG6p24gRHV5IEjGsG5nLCBUcnVuZyBIb8OgLCBD4bqndSBHaeG6pXksIEjDoCBO4buZaSwgVmnhu4d0IE5hbQ!5e0!3m2!1svi!2s!4v1737515326729!5m2!1svi!2s"
                            width="600"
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
        </div>
    );
};

export default Page;
