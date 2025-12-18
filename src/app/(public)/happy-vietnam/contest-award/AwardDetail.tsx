"use client";

import { CrownOutlined, TrophyOutlined } from "@ant-design/icons";
import { Badge, Card, Col, Row, Segmented } from "antd";
import { useState, useEffect } from "react";
import { useAppDispatch, useAppSelector } from "@/store/store";
import { fetchAllAwardAsync } from "@/action/awardSlice";
import { IHpvnEvent } from "@/models/hpvn";
import { useAuth } from "@/providers/auth";
import { setPopupSubmission } from "@/action/happySlice";
import { getS3URL } from "@/utils/url-utils";

interface Props {
    data: IHpvnEvent;
}

const AwardDetail: React.FC<Props> = ({ data }) => {
    const { t } = useAuth();
    const dispatch = useAppDispatch();
    const status = useAppSelector(state => state.award?.status);
    const awards = useAppSelector(state => state.award?.awards || []);

    const [segment, setSegment] = useState("PHOTO");

    // Filter mock data by segment type
    //const awards = awardMockData.filter(award => award.type === segment);

    console.log("awards", awards);

    const segmentOptions = [
        { label: t("share.photo"), value: "PHOTO" },
        { label: "Video", value: "VIDEO" },
        //{ label: t("share.photo_album"), value: "PHOTO_ALBUM" },
    ];

    useEffect(() => {
        dispatch(fetchAllAwardAsync({ type: segment, eventId: data.eventId }));
    }, [segment, dispatch, data]);

    return (
        <div style={{ maxWidth: 1200, margin: "0 auto", padding: "32px 16px" }}>
            <div style={{ display: "flex", flexDirection: "column", alignItems: "center", marginBottom: 32 }}>
                <Segmented
                    options={segmentOptions}
                    value={segment}
                    onChange={value => {
                        setSegment(value);
                    }}
                    style={{ background: "#f2f2f2", fontWeight: 500 }}
                />
            </div>
            <div>
                {awards.length > 0 ? (
                    <div style={{ padding: "0 24px" }}>
                        {/* Hàng đầu tiên: Giải nhất ở giữa và 2 giải nhì 2 bên */}
                        {awards.length > 0 && (
                            <div style={{ marginBottom: 48 }}>
                                <Row gutter={[24, 24]} justify="center" align="bottom">
                                    {/* Giải nhì trái */}
                                    {awards[1] && awards[1].submissions?.[0] && (
                                        <Col xs={24} sm={12} md={8} lg={7}>
                                            <div style={{ textAlign: "center" }}>
                                                <div style={{ position: "relative" }}>
                                                    {/* Runner-up label (left) */}
                                                    <div
                                                        style={{
                                                            position: "absolute",
                                                            top: 12,
                                                            left: 12,
                                                            zIndex: 3,
                                                            background: "linear-gradient(90deg, #C0C0C0 60%, #F5F5F5 100%)",
                                                            color: "#444",
                                                            padding: "6px 12px",
                                                            borderRadius: 10,
                                                            fontWeight: "bold",
                                                            boxShadow: "0 4px 12px rgba(0,0,0,0.12)",
                                                            display: "flex",
                                                            alignItems: "center",
                                                            gap: 8,
                                                            fontSize: 13,
                                                        }}
                                                    >
                                                        <TrophyOutlined style={{ color: "#444", fontSize: 16 }} />
                                                        Giải nhì
                                                    </div>
                                                    {awards[1].submissions[0].type === "PHOTO_ALBUM" &&
                                                        awards[1].submissions[0].data?.resources?.length > 1 && (
                                                            <div
                                                                style={{
                                                                    position: "absolute",
                                                                    top: 8,
                                                                    right: 8,
                                                                    zIndex: 2,
                                                                    background: "rgba(0,0,0,0.7)",
                                                                    color: "#fff",
                                                                    padding: "4px 8px",
                                                                    borderRadius: "50px",
                                                                    fontSize: 12,
                                                                    fontWeight: "bold",
                                                                }}
                                                            >
                                                                + {awards[1].submissions[0].data?.resources?.length}
                                                            </div>
                                                        )}
                                                    <Card
                                                        hoverable
                                                        cover={
                                                            <img
                                                                src={getS3URL(awards[1].submissions[0]?.data?.resources?.[0]?.thumpId)}
                                                                alt={awards[1].submissions[0].title}
                                                                style={{
                                                                    height: 200,
                                                                    objectFit: "cover",
                                                                    borderRadius: 8,
                                                                }}
                                                            />
                                                        }
                                                        onClick={() => {
                                                            dispatch(
                                                                setPopupSubmission({
                                                                    open: true,
                                                                    submission: awards[1].submissions[0],
                                                                    enablePhotoNavigation: false,
                                                                }),
                                                            );
                                                        }}
                                                        style={{
                                                            borderRadius: 12,
                                                            boxShadow: "0 4px 16px rgba(0,0,0,0.15)",
                                                            border: "2px solid #C0C0C0",
                                                            overflow: "hidden",
                                                        }}
                                                    >
                                                        <Card.Meta
                                                            title={<span style={{ fontSize: 16, fontWeight: 600 }}>{awards[1].submissions[0].title}</span>}
                                                            description={
                                                                <span style={{ fontSize: 14, color: "#666" }}>
                                                                    {awards[1].submissions[0].author?.displayName}
                                                                </span>
                                                            }
                                                        />
                                                    </Card>
                                                </div>
                                            </div>
                                        </Col>
                                    )}

                                    {/* Giải nhất ở giữa */}
                                    {awards[0] && (
                                        <Col xs={24} sm={12} md={12} lg={10}>
                                            <div style={{ textAlign: "center" }}>
                                                {awards[0].submissions?.slice(0, 1).map((submission, idx) => (
                                                    <div key={submission.submissionId || idx} style={{ position: "relative" }}>
                                                        <div
                                                            style={{
                                                                position: "absolute",
                                                                top: 12,
                                                                left: 12,
                                                                zIndex: 2,
                                                                background: "linear-gradient(90deg, #FFD700 60%, #FFFACD 100%)",
                                                                color: "#595959",
                                                                padding: "8px 16px",
                                                                borderRadius: 12,
                                                                fontWeight: "bold",
                                                                boxShadow: "0 4px 12px rgba(0,0,0,0.2)",
                                                                display: "flex",
                                                                alignItems: "center",
                                                                gap: 8,
                                                            }}
                                                        >
                                                            <CrownOutlined style={{ color: "#595959", fontSize: 20 }} />
                                                            WINNER
                                                        </div>
                                                        {submission.type === "PHOTO_ALBUM" && submission.data?.resources?.length > 1 && (
                                                            <div
                                                                style={{
                                                                    position: "absolute",
                                                                    top: 12,
                                                                    right: 12,
                                                                    zIndex: 2,
                                                                    background: "rgba(0,0,0,0.7)",
                                                                    color: "#fff",
                                                                    padding: "8px 12px",
                                                                    borderRadius: "50px",
                                                                    fontSize: 14,
                                                                    fontWeight: "bold",
                                                                }}
                                                            >
                                                                + {submission.data?.resources?.length}
                                                            </div>
                                                        )}
                                                        <Card
                                                            hoverable
                                                            cover={
                                                                <img
                                                                    src={getS3URL(submission?.data?.resources?.[0]?.thumpId)}
                                                                    alt={submission.title}
                                                                    style={{
                                                                        height: 320,
                                                                        objectFit: "cover",
                                                                        borderRadius: 12,
                                                                    }}
                                                                />
                                                            }
                                                            onClick={() => {
                                                                dispatch(
                                                                    setPopupSubmission({
                                                                        open: true,
                                                                        submission: submission,
                                                                        enablePhotoNavigation: false,
                                                                    }),
                                                                );
                                                            }}
                                                            style={{
                                                                borderRadius: 16,
                                                                boxShadow: "0 12px 40px rgba(255,215,0,0.3), 0 4px 16px rgba(0,0,0,0.15)",
                                                                border: "3px solid #FFD700",
                                                                overflow: "hidden",
                                                            }}
                                                            bodyStyle={{ padding: 20 }}
                                                        >
                                                            <Card.Meta
                                                                title={<span style={{ fontSize: 18, fontWeight: 700 }}>{submission.title}</span>}
                                                                description={
                                                                    <span style={{ fontSize: 16, color: "#666" }}>{submission.author?.displayName}</span>
                                                                }
                                                            />
                                                        </Card>
                                                    </div>
                                                ))}
                                            </div>
                                        </Col>
                                    )}

                                    {/* Giải nhì phải */}
                                    {awards[1] && awards[1].submissions?.[1] && (
                                        <Col xs={24} sm={12} md={8} lg={7}>
                                            <div style={{ textAlign: "center" }}>
                                                <div style={{ position: "relative" }}>
                                                    {/* Runner-up label (right) */}
                                                    <div
                                                        style={{
                                                            position: "absolute",
                                                            top: 12,
                                                            left: 12,
                                                            zIndex: 3,
                                                            background: "linear-gradient(90deg, #C0C0C0 60%, #F5F5F5 100%)",
                                                            color: "#444",
                                                            padding: "6px 12px",
                                                            borderRadius: 10,
                                                            fontWeight: "bold",
                                                            boxShadow: "0 4px 12px rgba(0,0,0,0.12)",
                                                            display: "flex",
                                                            alignItems: "center",
                                                            gap: 8,
                                                            fontSize: 13,
                                                        }}
                                                    >
                                                        <TrophyOutlined style={{ color: "#444", fontSize: 16 }} />
                                                        Giải nhì
                                                    </div>
                                                    {awards[1].submissions[1].type === "PHOTO_ALBUM" &&
                                                        awards[1].submissions[1].data?.resources?.length > 1 && (
                                                            <div
                                                                style={{
                                                                    position: "absolute",
                                                                    top: 8,
                                                                    right: 8,
                                                                    zIndex: 2,
                                                                    background: "rgba(0,0,0,0.7)",
                                                                    color: "#fff",
                                                                    padding: "4px 8px",
                                                                    borderRadius: "50px",
                                                                    fontSize: 12,
                                                                    fontWeight: "bold",
                                                                }}
                                                            >
                                                                + {awards[1].submissions[1].data?.resources?.length}
                                                            </div>
                                                        )}
                                                    <Card
                                                        hoverable
                                                        cover={
                                                            <img
                                                                src={getS3URL(awards[1].submissions[1]?.data?.resources?.[0]?.thumpId)}
                                                                alt={awards[1].submissions[1].title}
                                                                style={{
                                                                    height: 200,
                                                                    objectFit: "cover",
                                                                    borderRadius: 8,
                                                                }}
                                                            />
                                                        }
                                                        onClick={() => {
                                                            dispatch(
                                                                setPopupSubmission({
                                                                    open: true,
                                                                    submission: awards[1].submissions[1],
                                                                    enablePhotoNavigation: false,
                                                                }),
                                                            );
                                                        }}
                                                        style={{
                                                            borderRadius: 12,
                                                            boxShadow: "0 4px 16px rgba(0,0,0,0.15)",
                                                            border: "2px solid #C0C0C0",
                                                            overflow: "hidden",
                                                        }}
                                                    >
                                                        <Card.Meta
                                                            title={<span style={{ fontSize: 16, fontWeight: 600 }}>{awards[1].submissions[1].title}</span>}
                                                            description={
                                                                <span style={{ fontSize: 14, color: "#666" }}>
                                                                    {awards[1].submissions[1].author?.displayName}
                                                                </span>
                                                            }
                                                        />
                                                    </Card>
                                                </div>
                                            </div>
                                        </Col>
                                    )}
                                </Row>
                            </div>
                        )}

                        {/* Hàng thứ 2: 3 giải ba */}
                        {awards[2] && (
                            <div className="flex justify-center items-center flex-col" style={{ marginBottom: 48 }}>
                                <h3
                                    style={{
                                        fontSize: 24,
                                        fontWeight: 600,
                                        marginBottom: 24,
                                        color: "#CD7F32",
                                        textAlign: "center",
                                        display: "flex",
                                        alignItems: "center",
                                        justifyContent: "center",
                                        gap: 12,
                                    }}
                                >
                                    <TrophyOutlined style={{ color: "#CD7F32", fontSize: 28 }} />
                                    {awards[2].name}
                                    <Badge count={awards[2].submissions?.length || 0} style={{ background: "#CD7F32" }} />
                                </h3>
                                <Row gutter={[24, 24]} justify="center">
                                    {awards[2].submissions?.slice(0, 3).map((submission, idx) => (
                                        <Col key={submission.submissionId || idx} xs={24} sm={12} md={8} lg={8}>
                                            <div style={{ position: "relative" }}>
                                                {submission.type === "PHOTO_ALBUM" && submission.data?.resources?.length > 1 && (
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
                                                        }}
                                                    >
                                                        + {submission.data?.resources?.length}
                                                    </div>
                                                )}
                                                <Card
                                                    hoverable
                                                    cover={
                                                        <img
                                                            src={getS3URL(submission?.data?.resources?.[0]?.thumpId)}
                                                            alt={submission.title}
                                                            style={{
                                                                height: 200,
                                                                objectFit: "cover",
                                                                borderRadius: 8,
                                                            }}
                                                        />
                                                    }
                                                    onClick={() => {
                                                        dispatch(setPopupSubmission({ open: true, submission: submission, enablePhotoNavigation: false }));
                                                    }}
                                                    style={{
                                                        borderRadius: 12,
                                                        boxShadow: "0 6px 20px rgba(0,0,0,0.15)",
                                                        border: "2px solid #CD7F32",
                                                        overflow: "hidden",
                                                    }}
                                                >
                                                    <Card.Meta
                                                        title={<span style={{ fontSize: 16, fontWeight: 600 }}>{submission.title}</span>}
                                                        description={<span style={{ fontSize: 14, color: "#666" }}>{submission.author?.displayName}</span>}
                                                    />
                                                </Card>
                                            </div>
                                        </Col>
                                    ))}
                                </Row>
                            </div>
                        )}

                        {/* Render any remaining awards (encouragement, special, popular, style, etc.) as blocks */}
                        {awards.slice(3).map((award, awardIndex) => (
                            <div key={award.name || awardIndex} style={{ marginBottom: 48 }}>
                                <h3
                                    style={{
                                        fontSize: 20,
                                        fontWeight: 600,
                                        marginBottom: 24,
                                        color: "#8B4513",
                                        textAlign: "center",
                                        display: "flex",
                                        alignItems: "center",
                                        justifyContent: "center",
                                        gap: 12,
                                    }}
                                >
                                    <TrophyOutlined style={{ color: "#8B4513", fontSize: 24 }} />
                                    {award.name}
                                    <Badge count={award.submissions?.length || 0} style={{ background: "#8B4513" }} />
                                </h3>

                                <Row gutter={[20, 20]}>
                                    {award.submissions?.map((submission, idx) => (
                                        <Col key={submission.submissionId || idx} xs={24} sm={12} md={6} lg={6}>
                                            <div style={{ position: "relative" }}>
                                                {submission.type === "PHOTO_ALBUM" && submission.data?.resources?.length > 1 && (
                                                    <div
                                                        style={{
                                                            position: "absolute",
                                                            top: 8,
                                                            right: 8,
                                                            zIndex: 2,
                                                            background: "rgba(0,0,0,0.7)",
                                                            color: "#fff",
                                                            padding: "4px 8px",
                                                            borderRadius: "50px",
                                                            fontSize: 11,
                                                            fontWeight: "bold",
                                                        }}
                                                    >
                                                        + {submission.data?.resources?.length}
                                                    </div>
                                                )}

                                                <Card
                                                    hoverable
                                                    cover={
                                                        <img
                                                            src={getS3URL(submission?.data?.resources?.[0]?.thumpId)}
                                                            alt={submission.title}
                                                            style={{
                                                                height: 180,
                                                                objectFit: "cover",
                                                                borderRadius: 8,
                                                            }}
                                                        />
                                                    }
                                                    onClick={() => {
                                                        dispatch(setPopupSubmission({ open: true, submission: submission, enablePhotoNavigation: false }));
                                                    }}
                                                    style={{
                                                        borderRadius: 12,
                                                        boxShadow: "0 4px 16px rgba(0,0,0,0.1)",
                                                        border: "1px solid #8B4513",
                                                        overflow: "hidden",
                                                    }}
                                                >
                                                    <Card.Meta
                                                        title={
                                                            <span
                                                                style={{
                                                                    fontSize: 14,
                                                                    fontWeight: 600,
                                                                    display: "block",
                                                                    overflow: "hidden",
                                                                    textOverflow: "ellipsis",
                                                                    whiteSpace: "nowrap",
                                                                }}
                                                            >
                                                                {submission.title}
                                                            </span>
                                                        }
                                                        description={<span style={{ fontSize: 12, color: "#666" }}>{submission.author?.displayName}</span>}
                                                    />
                                                </Card>
                                            </div>
                                        </Col>
                                    ))}
                                </Row>
                            </div>
                        ))}
                    </div>
                ) : (
                    <div style={{ textAlign: "center", padding: "48px 16px", color: "#999" }}>
                        <TrophyOutlined style={{ fontSize: 48, marginBottom: 16 }} />
                        <p>{t("hpvn.noAward")}</p>
                    </div>
                )}
            </div>
        </div>
    );
};

export default AwardDetail;
