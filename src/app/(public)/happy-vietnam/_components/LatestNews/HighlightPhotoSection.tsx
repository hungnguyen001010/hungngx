"use client";

import React from "react";
import { Layout, Menu, Row, Col, Card, Button, Typography } from "antd";
import { IHpvnEvent } from "@/models/hpvn";
import { getLinkHpvnEnry, getLinkHpvnVote, getS3URL } from "@/utils/url-utils";
import { useAuth } from "@/providers/auth";
import { MAP_WEB_DOMAIN } from "@/common/constant";
import { setPopupSubmission } from "@/action/happySlice";
import { useAppDispatch } from "@/store/store";

const { Header, Content } = Layout;
const { Title } = Typography;
const { Meta } = Card;

// Section: Ảnh nổi bật 2024
const HighlightPhotosSection = ({ happyEvent }: { happyEvent: IHpvnEvent }) => {
    const { useRedirectPermisson, useOpen, isMobile, t } = useAuth();
    const dispatch = useAppDispatch();
    const is2025 = happyEvent.name == "2025";
    const handleVote = () => {
        useOpen(MAP_WEB_DOMAIN.HAPPY, "vote/#" + happyEvent.slug);
    };

    const handleJoin = () => {
        useRedirectPermisson(MAP_WEB_DOMAIN.HAPPY, "contest-entry/photo-contest");
    };

    const outstands = happyEvent.outstands;

    return (
        <Layout>
            <Content className="p-4 flex flex-col gap-4">
                <Title level={2} style={{ color: "#142a6c " }}>
                    {is2025 ? "Ảnh nổi bật 2024" : `Ảnh nổi bật ${happyEvent.name}`}
                </Title>
                <Row gutter={[16, 16]}>
                    <Col span={24}>
                        <Card
                            hoverable
                            cover={
                                <img
                                    alt={outstands?.[0]?.title}
                                    src={getS3URL(outstands?.[0]?.data?.resources?.[0]?.resourceId)}
                                    className={`w-full object-cover cursor-pointer rounded-[4px] ${isMobile ? "h-[250px]" : "h-auto"} `}
                                />
                            }
                            onClick={() => dispatch(setPopupSubmission({ open: true, submission: outstands?.[0] }))}
                            className="shadow-lg bg-transparent rounded-[4px]"
                            styles={{
                                body: {
                                    padding: 0,
                                },
                            }}
                        >
                            <div
                                className="absolute bottom-0 m-4 font-inter-body-2-trong text-[#142A6C]"
                                style={{
                                    border: "1px solid #FFFFFF",
                                    background: "#FFFFFFCC",
                                    width: "110px",
                                    height: "40px",
                                    gap: "10px",
                                    display: "flex",
                                    borderRadius: "8px",
                                    padding: "10px",
                                }}
                            >
                                {"🥇 Giải Nhất"}
                            </div>
                        </Card>
                    </Col>
                </Row>
                <Row gutter={[16, 16]} className="min-h-[100px]">
                    <Col span={isMobile ? 24 : 12}>
                        <Card
                            hoverable
                            cover={
                                <img
                                    alt="Giải Nhì"
                                    src={getS3URL(outstands?.[1]?.data?.resources?.[0]?.thumpId)}
                                    className={`w-full object-cover cursor-pointer rounded-[4px] ${isMobile ? "h-[250px]" : "h-auto"} `}
                                />
                            }
                            onClick={() => dispatch(setPopupSubmission({ open: true, submission: outstands?.[1] }))}
                            className="shadow-lg bg-transparent rounded-[4px]"
                            styles={{
                                body: {
                                    padding: 0,
                                },
                            }}
                        >
                            <div
                                className="absolute bottom-0 m-4 font-inter-body-2-trong text-[#142A6C]"
                                style={{
                                    border: "1px solid #FFFFFF",
                                    background: "#FFFFFFCC",
                                    width: "110px",
                                    height: "40px",
                                    gap: "10px",
                                    display: "flex",
                                    borderRadius: "8px",
                                    padding: "10px",
                                }}
                            >
                                {"🥈 Giải Nhì"}
                            </div>
                        </Card>
                    </Col>
                    <Col span={isMobile ? 24 : 12}>
                        <Row gutter={[16, 16]}>
                            <Col span={isMobile ? 24 : 12}>
                                <Card
                                    hoverable
                                    cover={
                                        <img
                                            alt={outstands?.[2]?.title}
                                            src={getS3URL(outstands?.[2]?.data?.resources?.[0]?.thumpId)}
                                            className={`w-full object-cover cursor-pointer rounded-[4px] ${isMobile ? "h-[250px]" : "h-auto"} `}
                                        />
                                    }
                                    onClick={() => dispatch(setPopupSubmission({ open: true, submission: outstands?.[2] }))}
                                    className="shadow-lg bg-transparent rounded-[4px]"
                                    styles={{
                                        body: {
                                            padding: 0,
                                        },
                                    }}
                                >
                                    <div
                                        className="absolute bottom-0 m-4 font-inter-body-2-trong text-[#142A6C]"
                                        style={{
                                            border: "1px solid #FFFFFF",
                                            background: "#FFFFFFCC",
                                            width: "110px",
                                            height: "40px",
                                            gap: "10px",
                                            display: "flex",
                                            borderRadius: "8px",
                                            padding: "10px",
                                        }}
                                    >
                                        {"🥉 Giải Ba"}
                                    </div>
                                </Card>
                            </Col>
                            {outstands?.slice(3).map((outstand, index) => (
                                <Col span={isMobile ? 24 : 12} key={index}>
                                    <Card
                                        hoverable
                                        cover={
                                            <img
                                                alt={outstand?.title}
                                                src={getS3URL(outstand.data?.resources?.[0]?.thumpId)}
                                                className={`w-full object-cover cursor-pointer rounded-[4px] ${isMobile ? "h-[250px]" : "h-auto"} `}
                                            />
                                        }
                                        onClick={() => dispatch(setPopupSubmission({ open: true, submission: outstand }))}
                                        className="shadow-lg bg-transparent rounded-[4px]"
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

                <div className="flex justify-center mt-4 gap-4">
                    <Button color="primary" variant="filled" onClick={handleVote}>
                        {t("share.seen_more")}
                    </Button>
                    {happyEvent.running && (
                        <Button type="primary" onClick={handleJoin}>
                            Tham gia thi ảnh
                        </Button>
                    )}
                </div>
            </Content>
        </Layout>
    );
};

export default HighlightPhotosSection;
