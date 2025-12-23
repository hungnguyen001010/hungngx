"use client";

import { BookOutlined, CameraOutlined, EyeOutlined, HeartOutlined, PlayCircleOutlined, ShareAltOutlined } from "@ant-design/icons";
import { Card, Col, Divider, Row, Segmented, Typography, Select, Badge } from "antd";
import { useState, useEffect } from "react";
import { useAppDispatch } from "@/store/store";
import { setPopupSubmission } from "@/action/happySlice";
import { IHpvnEvent } from "@/models/hpvn";
import { ICollection } from "@/models/collection";
import { useAuth } from "@/providers/auth";
import { formatDate } from "@/utils/dayutils";
import { getS3URL } from "@/utils/url-utils";
import collectionMockData from "@/mockData/collectionMockData.json";
import Masonry, { ResponsiveMasonry } from "react-responsive-masonry";
import { ISubmission } from "@/models/submission";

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

    const exhibitionOptions = collections.map(c => ({ label: c.name || `#${c.id}`, value: String(c.id) }));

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

    const filterSubmissionsByType = (submissions: any[], type: string) => {
        if (type === "ALL") return submissions;
        return submissions.filter(sub => sub.type === type);
    };

    const filteredSubmissions = selectedCollection ? filterSubmissionsByType(selectedCollection.submissions || [], segment) : [];

    return (
        <div style={{ maxWidth: 1200, margin: "0 auto", padding: "32px 16px" }}>
            <Row justify="space-between" align="middle" style={{ marginBottom: 12 }}>
                <Col>
                    <Select
                        style={{ minWidth: 240 }}
                        placeholder={t("happy.select_exhibition") || "Chọn cuộc triển lãm"}
                        options={exhibitionOptions}
                        value={selectedCollection ? String(selectedCollection.id) : undefined}
                        onChange={val => {
                            const found = collections.find(c => String(c.id) === String(val)) || null;
                            setSelectedCollection(found);
                        }}
                    />
                </Col>
                <Col>
                    <Segmented options={segmentOptions} value={segment} onChange={v => setSegment(String(v))} />
                </Col>
            </Row>

            <Divider />

            {selectedCollection ? (
                <ResponsiveMasonry columnsCountBreakPoints={{ 350: 1, 750: 2, 1000: 3 }}>
                    <Masonry gutter="12px">
                        {filteredSubmissions.map((s: ISubmission) => {
                            const count = s.data?.resources?.length || 0;
                            return (
                                <div key={s.submissionId} style={{ breakInside: "avoid" }}>
                                    <div style={{ position: "relative" }}>
                                        <img
                                            key={s.submissionId}
                                            src={getS3URL(s.data.resources?.[0]?.thumpId)}
                                            alt={s.title}
                                            style={{
                                                width: "100%",
                                                borderRadius: 8,
                                                cursor: "pointer",
                                                display: "block",
                                            }}
                                            onClick={() => handleSubmissionClick(s)}
                                        />

                                        {s.type === "PHOTO_ALBUM" && (
                                            <div style={{ position: "absolute", top: 8, right: 8 }}>
                                                <Badge count={`+${count}`} overflowCount={999} style={{ backgroundColor: "rgba(0,0,0,0.65)" }} />
                                            </div>
                                        )}
                                    </div>
                                </div>
                            );
                        })}
                    </Masonry>
                </ResponsiveMasonry>
            ) : (
                <div>{t("happy.no_exhibition") || "Không có triển lãm"}</div>
            )}
        </div>
    );
};

export default CollectionDetail;
