"use client";

import { CrownOutlined, TrophyOutlined } from "@ant-design/icons";
import { Badge, Card, Col, Popover, Row, Segmented } from "antd";
import { useState, useEffect } from "react";
import { useAppDispatch, useAppSelector } from "@/store/store";
import { fetchAllAwardAsync } from "@/action/awardSlice";
import { IHpvnEvent } from "@/models/hpvn";
import { useAuth } from "@/providers/auth";
import { setPopupSubmission } from "@/action/happySlice";
import { getS3URL } from "@/utils/url-utils";
import AwardTooltip from "./AwardTooltip";

interface Props {
    data: IHpvnEvent;
}

const AwardDetail: React.FC<Props> = ({ data }) => {
    const { t } = useAuth();
    const dispatch = useAppDispatch();
    const status = useAppSelector(state => state.award?.status);
    const awards = useAppSelector(state => state.award?.awards || []);

    const [segment, setSegment] = useState("PHOTO");

    // Return label styles (gradient background, text color, icon color) based on award rank or index
    const getLabelStyle = (award?: any, idx?: number) => {
        const rank = award && award.rank != null ? Number(award.rank) : NaN;

        const presets: Record<string, any> = {
            1: { bg: "linear-gradient(90deg, #FFD700 60%, #FFFACD 100%)", color: "#595959", icon: "#595959" }, // gold
            2: { bg: "linear-gradient(90deg, #C0C0C0 60%, #F5F5F5 100%)", color: "#444", icon: "#444" }, // silver
            3: { bg: "linear-gradient(90deg, #CD7F32 60%, #F5E6D4 100%)", color: "#5a3b20", icon: "#5a3b20" }, // bronze
        };

        const others = [
            { bg: "linear-gradient(90deg,#1E90FF 30%, #F3E7D9 100%)", color: "#3a240f", icon: "#3a240f" },
            { bg: "linear-gradient(90deg,#3CB371 60%, #E6F7EF 100%)", color: "#0b5a3b", icon: "#0b5a3b" },
            { bg: "linear-gradient(90deg,#6A5ACD 60%, #EFEAFF 100%)", color: "#2f2366", icon: "#2f2366" },
            { bg: "linear-gradient(90deg,#1E90FF 60%, #E6F2FF 100%)", color: "#083a66", icon: "#083a66" },
            { bg: "linear-gradient(90deg,#FF69B4 60%, #FFEAF6 100%)", color: "#5a1f44", icon: "#5a1f44" },
        ];

        if (!Number.isNaN(rank) && presets[String(rank)]) return presets[String(rank)];
        const i = typeof idx === "number" ? Math.abs(idx) % others.length : 0;
        return others[i];
    };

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
            <style>{`
                .award-grid-5 { display: grid; grid-template-columns: repeat(5, minmax(0, 1fr)); gap: 20px; }
                @media (max-width: 768px) {
                    .award-grid-5 { grid-template-columns: repeat(1, minmax(0, 1fr)); }
                    /* On mobile, move the winner column to the top of the row */
                    .winner-col { order: -1; }
                    .second-col-left, .second-col-right { order: 0; }
                }
                .award-card { border: none !important; box-shadow: 0 6px 18px rgba(0,0,0,0.06); transition: box-shadow .18s ease, transform .12s ease; overflow: hidden; }
                .award-card:hover { box-shadow: 0 18px 50px rgba(0,0,0,0.14); transform: translateY(-6px); }
            `}</style>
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
                                        <Col className="second-col-left" xs={24} sm={12} md={8} lg={7}>
                                            <div style={{ textAlign: "left" }}>
                                                <div title={awards[1].submissions[0].title} style={{ position: "relative" }}>
                                                    {/* Runner-up label (left) */}
                                                    <div
                                                        style={{
                                                            position: "absolute",
                                                            top: 12,
                                                            left: 12,
                                                            zIndex: 3,
                                                            background: getLabelStyle(awards[1], 1).bg,
                                                            color: getLabelStyle(awards[1], 1).color,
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
                                                        <TrophyOutlined style={{ color: getLabelStyle(awards[1], 1).icon, fontSize: 16 }} />
                                                        {awards[1].name}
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
                                                    <Popover content={<AwardTooltip data={awards[1].submissions[0]} />}>
                                                        <Card
                                                            className="award-card"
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
                                                            style={{ borderRadius: 12 }}
                                                        >
                                                            <Card.Meta
                                                                description={
                                                                    <span style={{ fontSize: 14, color: "#666" }}>
                                                                        {awards[1].submissions[0].author?.displayName}
                                                                    </span>
                                                                }
                                                            />
                                                        </Card>
                                                    </Popover>
                                                </div>
                                            </div>
                                        </Col>
                                    )}

                                    {/* Giải nhất ở giữa */}
                                    {awards[0] && (
                                        <Col className="winner-col" xs={24} sm={12} md={12} lg={10}>
                                            <div style={{ textAlign: "left" }}>
                                                {awards[0].submissions?.slice(0, 1).map((submission, idx) => (
                                                    <div key={submission.submissionId || idx} style={{ position: "relative" }}>
                                                        <div
                                                            style={{
                                                                position: "absolute",
                                                                top: 12,
                                                                left: 12,
                                                                zIndex: 2,
                                                                background: getLabelStyle(awards[0], 0).bg,
                                                                color: getLabelStyle(awards[0], 0).color,
                                                                padding: "8px 16px",
                                                                borderRadius: 12,
                                                                fontWeight: "bold",
                                                                boxShadow: "0 4px 12px rgba(0,0,0,0.2)",
                                                                display: "flex",
                                                                alignItems: "center",
                                                                gap: 8,
                                                            }}
                                                        >
                                                            <CrownOutlined style={{ color: getLabelStyle(awards[0], 0).icon, fontSize: 20 }} />
                                                            {awards[0].name}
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
                                                        <Popover trigger={"hover"} content={<AwardTooltip data={submission} />}>
                                                            <Card
                                                                className="award-card"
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
                                                                style={{ borderRadius: 16 }}
                                                                bodyStyle={{ padding: 20 }}
                                                            >
                                                                <Card.Meta
                                                                    title={
                                                                        <span title={submission.title} style={{ fontSize: 18, fontWeight: 700 }}>
                                                                            {submission.title}
                                                                        </span>
                                                                    }
                                                                    description={
                                                                        <span style={{ fontSize: 16, color: "#666" }}>{submission.author?.displayName}</span>
                                                                    }
                                                                />
                                                            </Card>
                                                        </Popover>
                                                    </div>
                                                ))}
                                            </div>
                                        </Col>
                                    )}

                                    {/* Giải nhì phải */}
                                    {awards[1] && awards[1].submissions?.[1] && (
                                        <Col className="second-col-right" xs={24} sm={12} md={8} lg={7}>
                                            <div style={{ textAlign: "left" }}>
                                                <div title={awards[1].submissions[1].title} style={{ position: "relative" }}>
                                                    {/* Runner-up label (right) */}
                                                    <div
                                                        style={{
                                                            position: "absolute",
                                                            top: 12,
                                                            left: 12,
                                                            zIndex: 3,
                                                            background: getLabelStyle(awards[1], 1).bg,
                                                            color: getLabelStyle(awards[1], 1).color,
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
                                                        <TrophyOutlined style={{ color: getLabelStyle(awards[1], 1).icon, fontSize: 16 }} />
                                                        {awards[1].name}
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
                                                    <Popover trigger={"hover"} content={<AwardTooltip data={awards[1].submissions[1]} />}>
                                                        <Card
                                                            className="award-card"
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
                                                            style={{ borderRadius: 12 }}
                                                        >
                                                            <Card.Meta
                                                                title={
                                                                    <span title={awards[1].submissions[1].title} style={{ fontSize: 16, fontWeight: 600 }}>
                                                                        {awards[1].submissions[1].title}
                                                                    </span>
                                                                }
                                                                description={
                                                                    <span style={{ fontSize: 14, color: "#666" }}>
                                                                        {awards[1].submissions[1].author?.displayName}
                                                                    </span>
                                                                }
                                                            />
                                                        </Card>
                                                    </Popover>
                                                </div>
                                            </div>
                                        </Col>
                                    )}
                                </Row>
                            </div>
                        )}

                        {/* Hàng thứ 2: 3 giải ba */}
                        {awards[2] && (
                            <div style={{ marginBottom: 48 }}>
                                <Row gutter={[24, 24]} justify="center">
                                    {awards[2].submissions?.slice(0, 3).map((submission, idx) => (
                                        <Col key={submission.submissionId || idx} xs={24} sm={12} md={8} lg={8}>
                                            <div title={submission.title} style={{ position: "relative" }}>
                                                {/* Award label for third place on each card */}
                                                <div
                                                    style={{
                                                        position: "absolute",
                                                        top: 12,
                                                        left: 12,
                                                        zIndex: 3,
                                                        background: getLabelStyle(awards[2], 2).bg,
                                                        color: getLabelStyle(awards[2], 2).color,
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
                                                    <TrophyOutlined style={{ color: getLabelStyle(awards[2], 2).icon, fontSize: 16 }} />
                                                    {awards[2].name}
                                                </div>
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
                                                <Popover trigger={"hover"} content={<AwardTooltip data={submission} />}>
                                                    <Card
                                                        className="award-card"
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
                                                        style={{ borderRadius: 12 }}
                                                    >
                                                        <Card.Meta
                                                            title={
                                                                <span title={submission.title} style={{ fontSize: 16, fontWeight: 600 }}>
                                                                    {submission.title}
                                                                </span>
                                                            }
                                                            description={<span style={{ fontSize: 14, color: "#666" }}>{submission.author?.displayName}</span>}
                                                        />
                                                    </Card>
                                                </Popover>
                                            </div>
                                        </Col>
                                    ))}
                                </Row>
                            </div>
                        )}

                        {/* Render any remaining awards (encouragement, special, popular, style, etc.) as blocks */}
                        {awards.slice(3).map((award, awardIndex) => (
                            <div key={award.name || awardIndex} style={{ marginBottom: 48 }}>
                                {/* Special layout for the 4th award (awardIndex === 0 in slice(3)) => 5 per row */}
                                {awardIndex === 0 ? (
                                    <div className="award-grid-5">
                                        {award.submissions?.map((submission, idx) => (
                                            <div key={submission.submissionId || idx} style={{ boxSizing: "border-box", width: "100%" }}>
                                                <div style={{ position: "relative" }}>
                                                    {/* Award label for this award on each card */}
                                                    <div
                                                        style={{
                                                            position: "absolute",
                                                            top: 12,
                                                            left: 12,
                                                            zIndex: 3,
                                                            background: getLabelStyle(award, awardIndex).bg,
                                                            color: getLabelStyle(award, awardIndex).color,
                                                            padding: "6px 12px",
                                                            borderRadius: 10,
                                                            fontWeight: "bold",
                                                            boxShadow: "0 4px 12px rgba(0,0,0,0.12)",
                                                            display: "flex",
                                                            alignItems: "center",
                                                            gap: 8,
                                                            fontSize: 12,
                                                        }}
                                                    >
                                                        <TrophyOutlined style={{ color: getLabelStyle(award, awardIndex).icon, fontSize: 14 }} />
                                                        {award.name}
                                                    </div>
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
                                                    <Popover trigger={"hover"} content={<AwardTooltip data={submission} />}>
                                                        <Card
                                                            className="award-card"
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
                                                                dispatch(
                                                                    setPopupSubmission({ open: true, submission: submission, enablePhotoNavigation: false }),
                                                                );
                                                            }}
                                                            style={{ borderRadius: 12 }}
                                                        >
                                                            <Card.Meta
                                                                title={
                                                                    <span
                                                                        title={submission.title}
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
                                                                description={
                                                                    <span style={{ fontSize: 12, color: "#666" }}>{submission.author?.displayName}</span>
                                                                }
                                                            />
                                                        </Card>
                                                    </Popover>
                                                </div>
                                            </div>
                                        ))}
                                    </div>
                                ) : (
                                    <Row gutter={[20, 20]} justify={awardIndex === 1 ? "center" : "start"}>
                                        {award.submissions?.map((submission, idx) => (
                                            <Col key={submission.submissionId || idx} xs={24} sm={12} md={6} lg={6}>
                                                <div title={submission.title} style={{ position: "relative" }}>
                                                    {/* Award label for this award on each card */}
                                                    <div
                                                        style={{
                                                            position: "absolute",
                                                            top: 12,
                                                            left: 12,
                                                            zIndex: 3,
                                                            background: getLabelStyle(award, awardIndex).bg,
                                                            color: getLabelStyle(award, awardIndex).color,
                                                            padding: "6px 12px",
                                                            borderRadius: 10,
                                                            fontWeight: "bold",
                                                            boxShadow: "0 4px 12px rgba(0,0,0,0.12)",
                                                            display: "flex",
                                                            alignItems: "center",
                                                            gap: 8,
                                                            fontSize: 12,
                                                        }}
                                                    >
                                                        <TrophyOutlined style={{ color: getLabelStyle(award, awardIndex).icon, fontSize: 14 }} />
                                                        {award.name}
                                                    </div>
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

                                                    <Popover trigger={"hover"} content={<AwardTooltip data={submission} />}>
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
                                                                dispatch(
                                                                    setPopupSubmission({ open: true, submission: submission, enablePhotoNavigation: false }),
                                                                );
                                                            }}
                                                            style={{
                                                                borderRadius: 12,
                                                                boxShadow: "0 4px 16px rgba(0,0,0,0.1)",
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
                                                                description={
                                                                    <span style={{ fontSize: 12, color: "#666" }}>{submission.author?.displayName}</span>
                                                                }
                                                            />
                                                        </Card>
                                                    </Popover>
                                                </div>
                                            </Col>
                                        ))}
                                    </Row>
                                )}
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
