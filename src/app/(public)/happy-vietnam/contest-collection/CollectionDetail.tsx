"use client";

import { BookOutlined, CameraOutlined, EyeOutlined, HeartOutlined, PlayCircleOutlined, ShareAltOutlined, UserOutlined } from "@ant-design/icons";
import { Badge, Button, Card, Col, Divider, Row, Segmented, Typography } from "antd";
import { useState, useEffect } from "react";
import { useAppDispatch, useAppSelector } from "@/store/store";
import { setPopupSubmission } from "@/action/happySlice";
import LoadingData from "@/components/LoadingData";
import { IHpvnEvent } from "@/models/hpvn";
import { ICollection } from "@/models/collection";
import { useAuth } from "@/providers/auth";
import { formatDate } from "@/utils/dayutils";
import { getS3URL } from "@/utils/url-utils";
import collectionMockData from "@/mockData/collectionMockData.json";

const { Title, Paragraph, Text } = Typography;

interface Props {
    data: IHpvnEvent;
}

const CollectionDetail: React.FC<Props> = ({ data }) => {
    const { t } = useAuth();
    const dispatch = useAppDispatch();

    const [collections] = useState<ICollection[]>(collectionMockData as unknown as ICollection[]);
    const [selectedCollection, setSelectedCollection] = useState<ICollection | null>(null);
    const [segment, setSegment] = useState("PHOTO");

    const segmentOptions = [
        { label: t("share.photo"), value: "PHOTO" },
        { label: "Video", value: "VIDEO" },
        { label: t("share.photo_album"), value: "PHOTO_ALBUM" },
    ];

    useEffect(() => {
        if (collections.length > 0) {
            setSelectedCollection(collections[0]);
        }
    }, [collections]);

    const handleSubmissionClick = (submission: any) => {
        dispatch(setPopupSubmission({ open: true, submission }));
    };

    const getTypeIcon = (type: string) => {
        switch (type) {
            case "VIDEO":
                return <PlayCircleOutlined style={{ color: "#ff4d4f" }} />;
            case "PHOTO_ALBUM":
                return <BookOutlined style={{ color: "#1890ff" }} />;
            default:
                return <CameraOutlined style={{ color: "#52c41a" }} />;
        }
    };

    const filterSubmissionsByType = (submissions: any[], type: string) => {
        if (type === "ALL") return submissions;
        return submissions.filter(sub => sub.type === type);
    };

    const filteredSubmissions = selectedCollection ? filterSubmissionsByType(selectedCollection.submissions, segment) : [];

    return (
        <div style={{ maxWidth: 1200, margin: "0 auto", padding: "32px 16px" }}>
            {/* Header */}
            <div style={{ textAlign: "center", marginBottom: 48 }}>
                <Paragraph style={{ fontSize: 18, color: "#666", maxWidth: 600, margin: "0 auto" }}>
                    Khám phá những bộ sưu tập ảnh đẹp nhất được tuyển chọn từ cuộc thi Happy Vietnam
                </Paragraph>
            </div>

            {/* Collection Grid */}
            <Row gutter={[24, 24]} style={{ marginBottom: 48 }}>
                {collections.map((collection, index) => (
                    <Col xs={24} sm={12} lg={8} key={index}>
                        <Card
                            hoverable
                            onClick={() => setSelectedCollection(collection)}
                            style={{
                                borderRadius: 16,
                                overflow: "hidden",
                                border: selectedCollection?.name === collection.name ? "2px solid #1890ff" : "1px solid #f0f0f0",
                                boxShadow:
                                    selectedCollection?.name === collection.name ? "0 8px 32px rgba(24, 144, 255, 0.3)" : "0 4px 16px rgba(0, 0, 0, 0.08)",
                                transition: "all 0.3s ease",
                            }}
                            cover={
                                <div
                                    style={{
                                        position: "relative",
                                        height: 200,
                                        background: "linear-gradient(45deg, #667eea 0%, #764ba2 100%)",
                                        display: "flex",
                                        alignItems: "center",
                                        justifyContent: "center",
                                    }}
                                >
                                    {collection.submissions[0]?.data?.resources?.[0] ? (
                                        <img
                                            src={getS3URL(collection.submissions[0].data.resources[0].thumpId) || collection.thumbnail}
                                            alt={collection.name}
                                            style={{
                                                width: "100%",
                                                height: "100%",
                                                objectFit: "cover",
                                            }}
                                        />
                                    ) : (
                                        <div
                                            style={{
                                                fontSize: 48,
                                                color: "rgba(255,255,255,0.8)",
                                                textAlign: "center",
                                            }}
                                        >
                                            📸
                                        </div>
                                    )}
                                    <div
                                        style={{
                                            position: "absolute",
                                            top: 12,
                                            right: 12,
                                            background: "rgba(0,0,0,0.7)",
                                            color: "#fff",
                                            padding: "4px 8px",
                                            borderRadius: 12,
                                            fontSize: 12,
                                            fontWeight: "bold",
                                        }}
                                    >
                                        {collection.totalSubmissions || collection.submissions.length} tác phẩm
                                    </div>
                                </div>
                            }
                        >
                            <div style={{ padding: "16px 0 8px 0" }}>
                                <Title
                                    level={4}
                                    style={{
                                        margin: "0 0 8px 0",
                                        fontSize: 18,
                                        fontWeight: 600,
                                        color: selectedCollection?.name === collection.name ? "#1890ff" : "#333",
                                    }}
                                >
                                    {collection.name}
                                </Title>
                                <Paragraph
                                    style={{
                                        margin: 0,
                                        color: "#666",
                                        fontSize: 14,
                                        lineHeight: 1.5,
                                    }}
                                    ellipsis={{ rows: 2 }}
                                >
                                    {collection.description}
                                </Paragraph>
                            </div>
                        </Card>
                    </Col>
                ))}
            </Row>

            {/* Selected Collection Details */}
            {selectedCollection && (
                <div>
                    <Divider />

                    {/* Collection Header */}
                    <div
                        style={{
                            background: "linear-gradient(135deg, #f5f7fa 0%, #c3cfe2 100%)",
                            padding: "32px 24px",
                            borderRadius: 16,
                            marginBottom: 32,
                        }}
                    >
                        <Title
                            level={2}
                            style={{
                                margin: "0 0 16px 0",
                                color: "#333",
                                fontSize: 32,
                                fontWeight: 700,
                            }}
                        >
                            {selectedCollection.name}
                        </Title>
                        <Paragraph
                            style={{
                                fontSize: 16,
                                color: "#666",
                                margin: "0 0 24px 0",
                                maxWidth: 800,
                            }}
                        >
                            {selectedCollection.description}
                        </Paragraph>

                        {/* Filter Tabs */}
                        <Segmented
                            options={[
                                { label: "Tất cả", value: "ALL", icon: <EyeOutlined /> },
                                ...segmentOptions.map(opt => ({ ...opt, icon: getTypeIcon(opt.value) })),
                            ]}
                            value={segment}
                            onChange={setSegment}
                            style={{
                                background: "rgba(255,255,255,0.9)",
                                fontWeight: 500,
                                padding: 4,
                                borderRadius: 8,
                            }}
                        />
                    </div>

                    {/* Submissions Grid */}
                    <Row gutter={[24, 24]}>
                        {filteredSubmissions.map((submission, idx) => (
                            <Col xs={24} sm={12} md={8} lg={6} key={submission.submissionId || idx}>
                                <Card
                                    hoverable
                                    onClick={() => handleSubmissionClick(submission)}
                                    style={{
                                        borderRadius: 12,
                                        overflow: "hidden",
                                        boxShadow: "0 4px 16px rgba(0,0,0,0.1)",
                                        transition: "all 0.3s ease",
                                    }}
                                    cover={
                                        <div style={{ position: "relative" }}>
                                            <img
                                                src={getS3URL(submission.data?.resources?.[0]?.thumpId)}
                                                alt={submission.title}
                                                style={{
                                                    height: 200,
                                                    width: "100%",
                                                    objectFit: "cover",
                                                }}
                                            />

                                            {/* Type Badge */}
                                            <div
                                                style={{
                                                    position: "absolute",
                                                    top: 8,
                                                    left: 8,
                                                    background: "rgba(0,0,0,0.8)",
                                                    color: "#fff",
                                                    padding: "4px 8px",
                                                    borderRadius: 6,
                                                    fontSize: 12,
                                                    fontWeight: "bold",
                                                    display: "flex",
                                                    alignItems: "center",
                                                    gap: 4,
                                                }}
                                            >
                                                {getTypeIcon(submission.type)}
                                                {submission.type === "PHOTO_ALBUM"
                                                    ? `${submission.data?.resources?.length} ảnh`
                                                    : submission.type === "VIDEO"
                                                    ? "Video"
                                                    : "Ảnh"}
                                            </div>

                                            {/* Vote Badge */}
                                            {submission.voteCounter > 0 && (
                                                <div
                                                    style={{
                                                        position: "absolute",
                                                        top: 8,
                                                        right: 8,
                                                        background: submission.voted ? "#ff4d4f" : "rgba(0,0,0,0.8)",
                                                        color: "#fff",
                                                        padding: "4px 8px",
                                                        borderRadius: 6,
                                                        fontSize: 12,
                                                        fontWeight: "bold",
                                                        display: "flex",
                                                        alignItems: "center",
                                                        gap: 4,
                                                    }}
                                                >
                                                    <HeartOutlined />
                                                    {submission.voteCounter}
                                                </div>
                                            )}
                                        </div>
                                    }
                                >
                                    <div style={{ padding: "8px 0" }}>
                                        <Title
                                            level={5}
                                            style={{
                                                margin: "0 0 8px 0",
                                                fontSize: 16,
                                                fontWeight: 600,
                                            }}
                                            ellipsis
                                        >
                                            {submission.title}
                                        </Title>

                                        {/* Author */}
                                        <div
                                            style={{
                                                display: "flex",
                                                alignItems: "center",
                                                gap: 8,
                                                marginBottom: 8,
                                            }}
                                        >
                                            <img
                                                src={getS3URL(submission.author?.avatar)}
                                                alt={submission.author?.displayName}
                                                style={{
                                                    width: 20,
                                                    height: 20,
                                                    borderRadius: "50%",
                                                    objectFit: "cover",
                                                }}
                                            />
                                            <Text style={{ fontSize: 12, color: "#666" }}>{submission.author?.displayName}</Text>
                                        </div>

                                        {/* Stats */}
                                        <div
                                            style={{
                                                display: "flex",
                                                justifyContent: "space-between",
                                                alignItems: "center",
                                                fontSize: 12,
                                                color: "#999",
                                            }}
                                        >
                                            <span>{formatDate(submission.tsPublished)}</span>
                                            <div style={{ display: "flex", gap: 12 }}>
                                                <span>
                                                    <HeartOutlined /> {submission.voteCounter}
                                                </span>
                                                <span>
                                                    <ShareAltOutlined /> {submission.sharedCounter}
                                                </span>
                                            </div>
                                        </div>
                                    </div>
                                </Card>
                            </Col>
                        ))}
                    </Row>

                    {filteredSubmissions.length === 0 && (
                        <div
                            style={{
                                textAlign: "center",
                                padding: "64px 16px",
                                color: "#999",
                            }}
                        >
                            <div style={{ fontSize: 48, marginBottom: 16 }}>📸</div>
                            <Title level={4} style={{ color: "#999" }}>
                                Chưa có {segment === "ALL" ? "ảnh" : segment.toLowerCase()} nào trong bộ sưu tập này
                            </Title>
                        </div>
                    )}
                </div>
            )}
        </div>
    );
};

export default CollectionDetail;
