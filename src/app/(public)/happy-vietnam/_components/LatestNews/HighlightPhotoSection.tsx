"use client";

import React from "react";
import { Layout, Menu, Row, Col, Card, Button, Typography } from "antd";
import { IHpvnEvent } from "@/models/hpvn";
import { getLinkHpvnEnry, getLinkHpvnVote, getS3URL } from "@/utils/url-utils";
import { useAuth } from "@/providers/auth";
import { MAP_WEB_DOMAIN } from "@/common/constant";

const { Header, Content } = Layout;
const { Title } = Typography;
const { Meta } = Card;

// Section: Ảnh nổi bật 2024
const HighlightPhotosSection = ({ happyEvent }: { happyEvent: IHpvnEvent }) => {
    const { useRedirectPermisson } = useAuth();

    const handleVote = () => {
        useRedirectPermisson(MAP_WEB_DOMAIN.HAPPY, "vote");
    };

    const handleJoin = () => {
        useRedirectPermisson(MAP_WEB_DOMAIN.HAPPY, "contest-entry/photo-contest");
    };

    const outstands = happyEvent.outstands;

    return (
        <Layout>
            <Content className="p-5">
                <Title level={2} style={{ color: "#142a6c " }}>
                    Ảnh nổi bật {happyEvent.name}
                </Title>
                <Row gutter={[16, 16]}>
                    <Col span={24}>
                        <Card
                            hoverable
                            cover={<img alt={outstands?.[0]?.title} src={getS3URL(outstands?.[0]?.data?.resources?.[0]?.thumpId)} />}
                            className="shadow-lg bg-transparent"
                            styles={{
                                body: {
                                    padding: 0,
                                },
                            }}
                        >
                            <Button className="absolute top-0 m-5 text-primary text-xl bg-opacity-50 p-5 bg-white">{"🥇 Giải Nhất"}</Button>
                        </Card>
                    </Col>
                </Row>
                <Row gutter={[16, 16]} className="min-h-[100px]">
                    <Col span={12}>
                        <Card
                            hoverable
                            cover={<img alt="Giải Nhì" src={getS3URL(outstands?.[1]?.data?.resources?.[0]?.thumpId)} />}
                            className="shadow-lg bg-transparent"
                            styles={{
                                body: {
                                    padding: 0,
                                },
                            }}
                        >
                            <Button className="absolute top-0 m-5 ml-1 text-primary text-xl bg-opacity-50 p-5 bg-white">{"🥈 Giải Nhì"}</Button>
                        </Card>
                    </Col>
                    <Col span={12}>
                        <Row gutter={[16, 16]}>
                            <Col span={12}>
                                <Card
                                    hoverable
                                    cover={<img alt={outstands?.[2]?.title} src={getS3URL(outstands?.[2]?.data?.resources?.[0]?.thumpId)} />}
                                    className="shadow-lg bg-transparent"
                                    styles={{
                                        body: {
                                            padding: 0,
                                        },
                                    }}
                                >
                                    <Button className="absolute top-0 m-5 text-primary text-xl bg-opacity-50 p-5 bg-white">{"🥉 Giải Ba"}</Button>
                                </Card>
                            </Col>
                            {outstands.slice(3).map((outstand, index) => (
                                <Col span={12} key={index}>
                                    <Card
                                        hoverable
                                        cover={<img alt={outstand.title} src={getS3URL(outstand.data?.resources?.[0]?.thumpId)} />}
                                        className="shadow-lg bg-transparent"
                                        styles={{
                                            body: {
                                                padding: 0,
                                            },
                                        }}
                                    ></Card>
                                </Col>
                            ))}
                        </Row>
                    </Col>
                </Row>

                {happyEvent.running && (
                    <div className="flex justify-center mt-4 gap-4">
                        <Button color="primary" variant="filled" onClick={handleVote}>
                            Bình chọn
                        </Button>
                        <Button type="primary" onClick={handleJoin}>
                            Tham gia thi ảnh
                        </Button>
                    </div>
                )}
            </Content>
        </Layout>
    );
};

export default HighlightPhotosSection;
