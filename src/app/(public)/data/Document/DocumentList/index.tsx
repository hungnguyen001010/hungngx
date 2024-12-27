"use client";

import React from "react";
import { Layout, Input, Row, Col, Collapse, List, Card, Button, Typography } from "antd";
import { DownloadOutlined, PlusOutlined } from "@ant-design/icons";
import ProductTTDNCard from "./ProductTTDNCard";
import AdvocateCard from "./AdvocateCard";
import PolicyCard from "./PolicyCard";
import ProgramCard from "./ProgramCard";
import ExpertiseCard from "./ExpertiseCard";
import SectorDataCard from "./SectorDataCard";
import OrganizationCard from "./OrganizationCard";

const { Content } = Layout;
const { Panel } = Collapse;
const { Title } = Typography;

const data = [
    {
        title: "Báo cáo HVPN 2023",
        description: "Kế hoạch 2024_gửi Hướng dẫn...",
        fileSize: "19.9KB",
    },
    {
        title: "Kế hoạch tổ chức HVPN 2024",
        fileSize: "19.9KB",
    },
];

const DocumentList = () => {
    return (
        <Layout className="bg-white shadow">
            <Content style={{ padding: "40px" }}>
                <Row gutter={[16, 16]}>
                    {/* Sản phẩm TTĐN */}
                    <Col xs={24} sm={12} md={12}>
                        <ProductTTDNCard />
                    </Col>
                    {/* Chủ trương, đường lối */}
                    <Col xs={24} sm={12} md={12}>
                        <AdvocateCard />
                    </Col>
                    {/* Chính sách, pháp luật */}
                    <Col xs={24} sm={12} md={12}>
                        <PolicyCard />
                    </Col>
                    {/* Chương trình, đề án, dự án, quy hoạch, kế hoạch */}
                    <Col xs={24} sm={12} md={12}>
                        <ProgramCard />
                    </Col>
                    {/* Nghiệp vụ */}
                    <Col xs={24} sm={12} md={12}>
                        <ExpertiseCard />
                    </Col>
                    {/* Số liệu lĩnh vực */}
                    <Col xs={24} sm={12} md={12}>
                        <SectorDataCard />
                    </Col>
                    {/* Tổ chức thực hiện, hoạt động TTĐN*/}
                    <Col xs={24} sm={12} md={12}>
                        <OrganizationCard />
                    </Col>
                </Row>
            </Content>
        </Layout>
    );
};

export default DocumentList;
