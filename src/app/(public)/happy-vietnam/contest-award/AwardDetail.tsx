"use client";

import { CrownOutlined, TrophyOutlined } from "@ant-design/icons";
import { Badge, Card, Col, Modal, Row, Segmented } from "antd";
import { useState, useEffect } from "react";
import { useAppDispatch, useAppSelector } from "@/store/store";
import { fetchAllAwardAsync, loadMockData } from "@/action/awardSlice";
import LoadingData from "@/components/LoadingData";
import { IHpvnEvent } from "@/models/hpvn";
import { useAuth } from "@/providers/auth";

interface Props {
    data: IHpvnEvent;
}

const AwardDetail: React.FC<Props> = ({ data }) => {
    const { t } = useAuth();
    const dispatch = useAppDispatch();
    const awards = useAppSelector(state => state.award?.awards || []);
    const status = useAppSelector(state => state.award?.status);

    const [modalOpen, setModalOpen] = useState(false);
    const [modalImg, setModalImg] = useState("");
    const [segment, setSegment] = useState("PHOTO");
    const [useMockData, setUseMockData] = useState(true);

    const segmentOptions = [
        { label: t("share.photo"), value: "PHOTO" },
        { label: "Video", value: "VIDEO" },
        { label: t("share.photo_album"), value: "PHOTO_ALBUM" },
    ];

    useEffect(() => {
        if (useMockData) {
            dispatch(loadMockData({ type: segment }));
        } else {
            dispatch(fetchAllAwardAsync({ type: segment }));
        }
    }, [segment, dispatch, data, useMockData]);

    return (
        <div style={{ maxWidth: 1200, margin: "0 auto", padding: "32px 16px" }}>
            <div style={{ display: "flex", flexDirection: "column", alignItems: "center", marginBottom: 32 }}>
                <div style={{ marginBottom: 16 }}>
                    <button
                        onClick={() => setUseMockData(!useMockData)}
                        style={{
                            padding: "8px 16px",
                            borderRadius: "6px",
                            border: "1px solid #d9d9d9",
                            background: useMockData ? "#1890ff" : "#fff",
                            color: useMockData ? "#fff" : "#000",
                            cursor: "pointer",
                            fontSize: "14px",
                        }}
                    >
                        {useMockData ? "🎭 Dùng Mock Data" : "🌐 Dùng API Data"}
                    </button>
                </div>
                <Segmented
                    options={segmentOptions}
                    value={segment}
                    onChange={value => {
                        setSegment(value);
                        if (useMockData) {
                            dispatch(loadMockData({ type: value }));
                        } else {
                            dispatch(fetchAllAwardAsync({ type: value }));
                        }
                    }}
                    style={{ background: "#f2f2f2", fontWeight: 500 }}
                />
            </div>
            {status === "loading" && !useMockData ? (
                <LoadingData />
            ) : (
                <div>
                    {awards.length > 0 ? (
                        awards.map((award, index) => (
                            <section
                                key={award.name || index}
                                style={{
                                    marginBottom: 48,
                                    borderRadius: 20,
                                    boxShadow: "0 4px 24px rgba(0,0,0,0.10)",
                                    padding: "32px 24px",
                                    transition: "background 0.3s",
                                }}
                            >
                                <h2
                                    style={{
                                        fontSize: 28,
                                        fontWeight: 700,
                                        marginBottom: 24,
                                        color: "#595959",
                                        display: "flex",
                                        alignItems: "center",
                                        gap: 12,
                                    }}
                                >
                                    {index === 0 && <CrownOutlined style={{ color: "#FFD700", fontSize: 32 }} />}
                                    {index === 1 && <TrophyOutlined style={{ color: "#C0C0C0", fontSize: 32 }} />}
                                    {index >= 2 && <TrophyOutlined style={{ color: "#CD7F32", fontSize: 32 }} />}
                                    {award.name}
                                    <Badge count={award.submissions?.length || 0} style={{ background: "#1890ff" }} />
                                </h2>
                                <Row gutter={[16, 16]}>
                                    {award.submissions?.map((submission, idx) => {
                                        // Kích thước card theo index giải
                                        let colProps = { xs: 24, sm: 12, md: 8, lg: 6 };
                                        let imgHeight = 200;
                                        let cardBorder = undefined;

                                        if (index === 0) {
                                            // Giải Nhất - To nhất
                                            colProps = { xs: 24, sm: 24, md: 12, lg: 8 };
                                            imgHeight = 280;
                                            cardBorder = "2px solid #FFD700";
                                        } else if (index === 1) {
                                            // Giải Nhì - To nhì
                                            colProps = { xs: 24, sm: 12, md: 8, lg: 6 };
                                            imgHeight = 240;
                                            cardBorder = "2px solid #C0C0C0";
                                        } else if (index === 2) {
                                            // Giải Ba
                                            colProps = { xs: 24, sm: 12, md: 8, lg: 6 };
                                            imgHeight = 200;
                                            cardBorder = "2px solid #CD7F32";
                                        }

                                        return (
                                            <Col key={submission.submissionId || idx} {...colProps}>
                                                <div style={{ position: "relative" }}>
                                                    {index === 0 && (
                                                        <div
                                                            style={{
                                                                position: "absolute",
                                                                top: 8,
                                                                left: 8,
                                                                zIndex: 2,
                                                                background: "linear-gradient(90deg, #FFD700 60%, #FFFACD 100%)",
                                                                color: "#595959",
                                                                padding: "4px 12px",
                                                                borderRadius: 8,
                                                                fontWeight: "bold",
                                                                boxShadow: "0 2px 8px rgba(0,0,0,0.12)",
                                                                display: "flex",
                                                                alignItems: "center",
                                                                gap: 6,
                                                            }}
                                                        >
                                                            <CrownOutlined style={{ color: "#595959", fontSize: 18 }} /> {award.name}
                                                        </div>
                                                    )}
                                                    {index === 1 && (
                                                        <div
                                                            style={{
                                                                position: "absolute",
                                                                top: 8,
                                                                left: 8,
                                                                zIndex: 2,
                                                                background: "linear-gradient(90deg, #C0C0C0 60%, #F5F5F5 100%)",
                                                                color: "#333",
                                                                padding: "4px 12px",
                                                                borderRadius: 8,
                                                                fontWeight: "bold",
                                                                boxShadow: "0 2px 8px rgba(0,0,0,0.12)",
                                                                display: "flex",
                                                                alignItems: "center",
                                                                gap: 6,
                                                            }}
                                                        >
                                                            <TrophyOutlined style={{ color: "#333", fontSize: 18 }} /> {award.name}
                                                        </div>
                                                    )}
                                                    {submission.type === "PHOTO" && submission.data?.resources?.length >= 1 && (
                                                        <div
                                                            style={{
                                                                position: "absolute",
                                                                top: 8,
                                                                right: 8,
                                                                zIndex: 2,
                                                                background: "rgba(0,0,0,0.7)",
                                                                color: "#fff",
                                                                padding: "6px 10px",
                                                                borderRadius: "50px",
                                                                fontSize: 12,
                                                                fontWeight: "bold",
                                                                boxShadow: "0 2px 8px rgba(0,0,0,0.3)",
                                                                display: "flex",
                                                                alignItems: "center",
                                                                gap: 4,
                                                                minWidth: "36px",
                                                                height: "24px",
                                                                justifyContent: "center",
                                                            }}
                                                        >
                                                            + {submission.data?.resources?.length}
                                                        </div>
                                                    )}

                                                    <Card
                                                        hoverable
                                                        cover={
                                                            <img
                                                                src={submission.data?.resources?.[0]?.resourceId || submission.author?.avatar}
                                                                alt={submission.title}
                                                                style={{
                                                                    height: imgHeight,
                                                                    objectFit: "cover",
                                                                    borderRadius: 8,
                                                                    cursor: "pointer",
                                                                }}
                                                                onClick={() => {
                                                                    setModalImg(submission.data?.resources?.[0]?.resourceId || submission.author?.avatar || "");
                                                                    setModalOpen(true);
                                                                }}
                                                            />
                                                        }
                                                        style={{
                                                            borderRadius: 12,
                                                            boxShadow: "0 6px 24px rgba(0,0,0,0.18), 0 1.5px 6px rgba(0,0,0,0.10)",
                                                            border: cardBorder,
                                                            transition: "box-shadow 0.3s",
                                                        }}
                                                    >
                                                        <Card.Meta
                                                            title={
                                                                <span
                                                                    style={{
                                                                        display: "block",
                                                                        overflow: "hidden",
                                                                        textOverflow: "ellipsis",
                                                                        whiteSpace: "nowrap",
                                                                        fontWeight: 600,
                                                                        fontSize: 16,
                                                                        maxWidth: "100%",
                                                                    }}
                                                                >
                                                                    {submission.title}
                                                                </span>
                                                            }
                                                            description={
                                                                <span
                                                                    style={{
                                                                        display: "-webkit-box",
                                                                        WebkitLineClamp: 2,
                                                                        WebkitBoxOrient: "vertical",
                                                                        overflow: "hidden",
                                                                        textOverflow: "ellipsis",
                                                                        fontSize: 14,
                                                                        color: "#555",
                                                                        maxWidth: "100%",
                                                                    }}
                                                                >
                                                                    {submission.author?.displayName || submission.content}
                                                                </span>
                                                            }
                                                        />
                                                    </Card>
                                                </div>
                                            </Col>
                                        );
                                    }) || []}
                                </Row>
                            </section>
                        ))
                    ) : (
                        <div style={{ textAlign: "center", padding: "48px 16px", color: "#999" }}>
                            <TrophyOutlined style={{ fontSize: 48, marginBottom: 16 }} />
                            <p>Chưa có dữ liệu giải thưởng</p>
                        </div>
                    )}
                </div>
            )}

            <Modal open={modalOpen} footer={null} onCancel={() => setModalOpen(false)} centered width={600}>
                <img src={modalImg} alt="Chi tiết giải" style={{ width: "100%", borderRadius: 12 }} />
            </Modal>
        </div>
    );
};

export default AwardDetail;
