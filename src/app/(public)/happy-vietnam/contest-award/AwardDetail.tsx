"use client";

import { CrownOutlined, TrophyOutlined } from "@ant-design/icons";
import { Badge, Card, Col, Modal, Row, Segmented } from "antd";
import { useState, useEffect, useCallback } from "react";
import { useAppDispatch, useAppSelector } from "@/store/store";
import { fetchAllAwardAsync } from "@/action/awardSlice";
import LoadingData from "@/components/LoadingData";

interface IPrize {
    id: number;
    name: string;
    description: string;
    image: string;
    submissions: Array<{
        image: string;
        title: string;
        subtitle: string;
    }>;
}

const prizes: IPrize[] = [
    {
        id: 1,
        name: "Giải Nhất",
        description: "Giải thưởng cao nhất dành cho người xuất sắc nhất.",
        image: "https://images.unsplash.com/photo-1506744038136-46273834b3fb",
        submissions: [
            {
                image: "https://images.unsplash.com/photo-1465101046530-73398c7f28ca",
                title: "Nguyễn Văn A",
                subtitle: "Về đích với thành tích ấn tượng.",
            },
            {
                image: "https://images.unsplash.com/photo-1519125323398-675f0ddb6308",
                title: "Trần Thị B",
                subtitle: "Tinh thần thi đấu tuyệt vời.",
            },
        ],
    },
    {
        id: 2,
        name: "Giải Nhì",
        description: "Giải thưởng cho người về nhì với thành tích xuất sắc.",
        image: "https://images.unsplash.com/photo-1529626455594-4ff0802cfb7e",
        submissions: [
            {
                image: "https://images.unsplash.com/photo-1508672019048-805c876b67e2",
                title: "Phạm Văn C",
                subtitle: "Nỗ lực vượt qua thử thách.",
            },
            {
                image: "https://images.unsplash.com/photo-1506744038136-46273834b3fb",
                title: "Lê Thị D",
                subtitle: "Tinh thần đồng đội cao.",
            },
        ],
    },
    {
        id: 3,
        name: "Giải Ba",
        description: "Giải thưởng cho người về ba.",
        image: "https://images.unsplash.com/photo-1465101046530-73398c7f28ca",
        submissions: [
            {
                image: "https://images.unsplash.com/photo-1519125323398-675f0ddb6308",
                title: "Ngô Văn E",
                subtitle: "Bền bỉ và kiên trì.",
            },
            {
                image: "https://images.unsplash.com/photo-1529626455594-4ff0802cfb7e",
                title: "Đặng Thị F",
                subtitle: "Vượt qua chính mình.",
            },
            {
                image: "https://images.unsplash.com/photo-1508672019048-805c876b67e2",
                title: "Vũ Văn G",
                subtitle: "Luôn giữ vững phong độ.",
            },
            {
                image: "https://images.unsplash.com/photo-1506744038136-46273834b3fb",
                title: "Phan Thị H",
                subtitle: "Cố gắng đến phút cuối.",
            },
        ],
    },
    {
        id: 4,
        name: "Giải Khuyến Khích",
        description: "Giải thưởng động viên cho các thí sinh tham gia.",
        image: "https://images.unsplash.com/photo-1508672019048-805c876b67e2",
        submissions: [
            {
                image: "https://images.unsplash.com/photo-1519125323398-675f0ddb6308",
                title: "Ngô Văn E",
                subtitle: "Bền bỉ và kiên trì.",
            },
            {
                image: "https://images.unsplash.com/photo-1529626455594-4ff0802cfb7e",
                title: "Đặng Thị F",
                subtitle: "Vượt qua chính mình.",
            },
            {
                image: "https://images.unsplash.com/photo-1508672019048-805c876b67e2",
                title: "Vũ Văn G",
                subtitle: "Luôn giữ vững phong độ.",
            },
            {
                image: "https://images.unsplash.com/photo-1506744038136-46273834b3fb",
                title: "Phan Thị H",
                subtitle: "Cố gắng đến phút cuối.",
            },
            {
                image: "https://images.unsplash.com/photo-1519125323398-675f0ddb6308",
                title: "Ngô Văn E",
                subtitle: "Bền bỉ và kiên trì.",
            },
            {
                image: "https://images.unsplash.com/photo-1529626455594-4ff0802cfb7e",
                title: "Đặng Thị F",
                subtitle: "Vượt qua chính mình.",
            },
            {
                image: "https://images.unsplash.com/photo-1508672019048-805c876b67e2",
                title: "Vũ Văn G",
                subtitle: "Luôn giữ vững phong độ.",
            },
            {
                image: "https://images.unsplash.com/photo-1506744038136-46273834b3fb",
                title: "Phan Thị H",
                subtitle: "Cố gắng đến phút cuối.",
            },
        ],
    },
];

export default function AwardDetail() {
    const dispatch = useAppDispatch();
    const awards = useAppSelector(state => state.award?.figures || []);
    const status = useAppSelector(state => state.award?.status);

    const [modalOpen, setModalOpen] = useState(false);
    const [modalImg, setModalImg] = useState("");
    const [segment, setSegment] = useState(0);

    const segmentOptions = [
        { label: "Ảnh", value: 0 },
        { label: "Video", value: 1 },
        { label: "Bộ ảnh", value: 2 },
    ];

    useEffect(() => {
        dispatch(fetchAllAwardAsync({ type: segment }));
    }, [segment, dispatch]);

    const sortedPrizes = [...prizes.filter(p => p.id === 1 || p.id === 2), ...prizes.filter(p => p.id !== 1 && p.id !== 2)];

    return (
        <div style={{ maxWidth: 1200, margin: "0 auto", padding: "32px 16px" }}>
            <div style={{ display: "flex", flexDirection: "column", alignItems: "center", marginBottom: 32 }}>
                <Segmented
                    options={segmentOptions}
                    value={segment}
                    onChange={value => {
                        const numValue = Number(value);
                        setSegment(numValue);
                        dispatch(fetchAllAwardAsync({ type: numValue }));
                    }}
                    style={{ background: "#f2f2f2", fontWeight: 500 }}
                />
            </div>
            {status === "loading" ? (
                <LoadingData />
            ) : (
                <>
                    {sortedPrizes.map(prize => (
                        <section
                            key={prize.id}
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
                                {prize.id === 1 && <CrownOutlined style={{ color: "#595959", fontSize: 32 }} />}
                                {prize.id === 2 && <TrophyOutlined style={{ color: "#595959", fontSize: 32 }} />}
                                {(prize.id === 3 || prize.id === 4) && <TrophyOutlined style={{ color: "#595959", fontSize: 32 }} />}
                                {prize.name}
                                <Badge count={prize.submissions.length} style={{ background: "#1890ff" }} />
                            </h2>
                            <Row gutter={[16, 16]}>
                                {prize.submissions.map((img, idx) => {
                                    // Kích thước card theo loại giải
                                    let colProps = { xs: 24, sm: 24, md: 12, lg: 8 };
                                    let imgHeight = 180;
                                    if (prize.id === 1) {
                                        colProps = { xs: 24, sm: 24, md: 24, lg: 12 };
                                        imgHeight = 280;
                                    } else if (prize.id === 2) {
                                        colProps = { xs: 24, sm: 24, md: 12, lg: 8 };
                                        imgHeight = 220;
                                    } else if (prize.id === 3) {
                                        colProps = { xs: 24, sm: 12, md: 8, lg: 6 };
                                        imgHeight = 180;
                                    } else if (prize.id === 4) {
                                        colProps = { xs: 24, sm: 12, md: 8, lg: 4 };
                                        imgHeight = 180;
                                    }

                                    return (
                                        <Col key={img.title} {...colProps}>
                                            <div style={{ position: "relative" }}>
                                                {prize.id === 1 && (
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
                                                        <CrownOutlined style={{ color: "#595959", fontSize: 18 }} /> {prize.name}
                                                    </div>
                                                )}
                                                {prize.id === 2 && (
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
                                                        <TrophyOutlined style={{ color: "#333", fontSize: 18 }} /> {prize.name}
                                                    </div>
                                                )}
                                                <Card
                                                    hoverable
                                                    cover={
                                                        <img
                                                            src={img.image}
                                                            alt={`Hình nhận giải ${prize.name} #${idx + 1}`}
                                                            style={{
                                                                height: imgHeight,
                                                                objectFit: "cover",
                                                                borderRadius: 8,
                                                                cursor: "pointer",
                                                            }}
                                                            onClick={() => {
                                                                setModalImg(img.image);
                                                                setModalOpen(true);
                                                            }}
                                                        />
                                                    }
                                                    style={{
                                                        borderRadius: 12,
                                                        boxShadow: "0 6px 24px rgba(0,0,0,0.18), 0 1.5px 6px rgba(0,0,0,0.10)",
                                                        border:
                                                            prize.id === 1
                                                                ? "2px solid #FFD700"
                                                                : prize.id === 2
                                                                ? "2px solid #C0C0C0"
                                                                : prize.id === 3
                                                                ? "2px solid #CD7F32"
                                                                : undefined,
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
                                                                {img.title}
                                                            </span>
                                                        }
                                                        description={
                                                            <span
                                                                style={{
                                                                    display: "-webkit-box",
                                                                    WebkitLineClamp: 1,
                                                                    WebkitBoxOrient: "vertical",
                                                                    overflow: "hidden",
                                                                    textOverflow: "ellipsis",
                                                                    fontSize: 14,
                                                                    color: "#555",
                                                                    maxWidth: "100%",
                                                                }}
                                                            >
                                                                {img.subtitle}
                                                            </span>
                                                        }
                                                    />
                                                </Card>
                                            </div>
                                        </Col>
                                    );
                                })}
                            </Row>
                        </section>
                    ))}
                </>
            )}

            <Modal open={modalOpen} footer={null} onCancel={() => setModalOpen(false)} centered width={600}>
                <img src={modalImg} alt="Chi tiết giải" style={{ width: "100%", borderRadius: 12 }} />
            </Modal>
        </div>
    );
}
