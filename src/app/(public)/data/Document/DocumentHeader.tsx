"use client";

import React from "react";
import { Layout, Input, Button, Select, Row, Col, Typography } from "antd";
import { SearchOutlined } from "@ant-design/icons";
import { ArrowPathIcon } from "@heroicons/react/24/outline";
import { useAuth } from "@/providers/auth";

const { Header } = Layout;
const { Title } = Typography;

const DocumentHeader: React.FC = () => {
    const { isMobile } = useAuth();
    return (
        <Row justify="space-between" className={`${isMobile ? "gap-4" : ""}`}>
            <Col xs={24} sm={12} md={8} lg={6} className="px-0">
                <Title level={3} style={{ color: "#142A6C", margin: 0 }} className="font-merr-h1">
                    Tài liệu
                </Title>
            </Col>
            <Col xs={24} sm={12} md={16} lg={18} className="px-0">
                <Row justify="end" align="middle" gutter={[16, 16]}>
                    <Col xs={24} sm={12} md={8} lg={8}>
                        <Input prefix={<SearchOutlined />} placeholder="Tìm kiếm nội dung..." className="w-full" />
                    </Col>
                    <Col xs={16} sm={8} md={4} lg={4}>
                        <Select defaultValue="all" className="w-full">
                            <Select.Option value="all">Tất cả</Select.Option>
                            <Select.Option value="audio">Sản phẩm TTDN</Select.Option>
                            <Select.Option value="text">Chủ trương đường lối</Select.Option>
                            <Select.Option value="vr">Chính sách pháp luật</Select.Option>
                        </Select>
                    </Col>
                    <Col
                        xs={8}
                        sm={4}
                        md={4}
                        lg={4}
                        style={
                            isMobile
                                ? {}
                                : {
                                      flex: 0,
                                  }
                        }
                    >
                        <Button icon={<ArrowPathIcon className="w-4 h-4 text-gray-500" />} size="middle" type="default">
                            Đặt lại
                        </Button>
                    </Col>
                </Row>
            </Col>
        </Row>
    );
};

export default DocumentHeader;
