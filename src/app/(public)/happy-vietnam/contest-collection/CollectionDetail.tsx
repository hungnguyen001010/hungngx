"use client";

import { Col, Divider, Row, Segmented, Typography, Select, Badge, Button, Popover } from "antd";
import { useState, useEffect } from "react";
import { useAppDispatch, useAppSelector } from "@/store/store";
import { setPopupSubmission } from "@/action/happySlice";
import { IHpvnEvent } from "@/models/hpvn";
import { ICollection } from "@/models/collection";
import { useAuth } from "@/providers/auth";
import { getS3URL } from "@/utils/url-utils";
import collectionMockData from "@/mockData/collectionMockData.json";
import { fetchAllCollectionAsync, fetchAllSubmissionAsync } from "@/action/collectionSlice";
import Masonry, { ResponsiveMasonry } from "react-responsive-masonry";
import { ISubmission } from "@/models/submission";
import { TrophyOutlined } from "@ant-design/icons";
import AwardTooltip from "../contest-award/AwardTooltip";
interface Props {
    data: IHpvnEvent;
}

const CollectionDetail: React.FC<Props> = ({ data }) => {
    const { t, isMobile } = useAuth();
    const dispatch = useAppDispatch();

    const collections = useAppSelector(state => state.collection.collections || []);
    const [selectedCollection, setSelectedCollection] = useState<ICollection | null>(null);
    const [segment, setSegment] = useState("PHOTO");
    const submissions = useAppSelector(state => state.collection.submissions || []);
    const submissionsPage = useAppSelector(state => state.collection.submissionsPage || 0);
    const submissionsLimit = useAppSelector(state => state.collection.submissionsLimit || 20);
    const submissionsHasMore = useAppSelector(state => state.collection.submissionsHasMore);
    const submissionsIsLoadingMore = useAppSelector(state => state.collection.submissionsIsLoadingMore || false);

    const exhibitionOptions = collections.map(c => ({ label: c.name || `#${c.id}`, value: String(c.id) }));

    const segmentOptions = [
        { label: t("share.photo"), value: "PHOTO" },
        { label: "Video", value: "VIDEO" },
        { label: t("share.photo_album"), value: "PHOTO_ALBUM" },
    ];

    // load collections for the event on mount
    useEffect(() => {
        dispatch(fetchAllCollectionAsync({ eventId: String(data.eventId) }));
    }, [data?.eventId, dispatch]);

    // when collections in store update, pick the first as selected if none
    useEffect(() => {
        if (Array.isArray(collections) && collections.length > 0) {
            setSelectedCollection(prev => prev || collections[0]);
        } else setSelectedCollection(null);
    }, [collections]);

    // load submissions when selected collection or segment changes
    useEffect(() => {
        if (!selectedCollection) return;

        dispatch(
            fetchAllSubmissionAsync({
                collectionId: String(selectedCollection.id),
                type: String(segment),
                page: 0,
                append: false,
                limit: submissionsLimit,
            }),
        );
    }, [selectedCollection, segment, dispatch, submissionsLimit]);

    const handleSubmissionClick = (submission: any) => {
        dispatch(setPopupSubmission({ open: true, submission }));
    };

    const filteredSubmissions = submissions.filter(s => (segment === "ALL" ? true : s.type === segment));

    return (
        <div style={{ maxWidth: 1200, margin: "0 auto", padding: "32px 16px" }}>
            <Row justify="space-between" align="middle" style={{ marginBottom: 12 }}>
                <Col>
                    <Select
                        style={{ minWidth: 240 }}
                        disabled={collections.length === 0}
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
                <>
                    <ResponsiveMasonry columnsCountBreakPoints={{ 350: 1, 750: 2, 1000: 3 }}>
                        <Masonry gutter="12px">
                            {filteredSubmissions.map((s: ISubmission) => {
                                const count = s.data?.resources?.length || 0;
                                if (isMobile)
                                    return (
                                        <div key={s.submissionId} style={{ breakInside: "avoid" }}>
                                            <div style={{ position: "relative" }}>
                                                <img
                                                    key={s.submissionId}
                                                    src={getS3URL(s.data.resources?.[0]?.thumpId)}
                                                    loading="lazy"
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
                                else
                                    return (
                                        <Popover key={s.submissionId} trigger={"hover"} content={<AwardTooltip data={s} />}>
                                            <div key={s.submissionId} style={{ breakInside: "avoid" }}>
                                                <div style={{ position: "relative" }}>
                                                    <img
                                                        key={s.submissionId}
                                                        src={getS3URL(s.data.resources?.[0]?.thumpId)}
                                                        loading="lazy"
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
                                        </Popover>
                                    );
                            })}
                        </Masonry>
                    </ResponsiveMasonry>

                    {submissionsHasMore && (
                        <div style={{ textAlign: "center", marginTop: 30 }}>
                            <Button
                                onClick={() => {
                                    if (!selectedCollection) return;
                                    dispatch(
                                        fetchAllSubmissionAsync({
                                            collectionId: String(selectedCollection.id),
                                            type: String(segment),
                                            page: submissionsPage + 1,
                                            append: true,
                                            limit: submissionsLimit,
                                        }),
                                    );
                                }}
                                loading={submissionsIsLoadingMore}
                            >
                                {submissionsIsLoadingMore ? t("loading") : t("share.seen_more")}
                            </Button>
                        </div>
                    )}
                </>
            ) : (
                <div style={{ textAlign: "center", padding: "48px 16px", color: "#999" }}>
                    <TrophyOutlined style={{ fontSize: 48, marginBottom: 16 }} />
                    <p>{t("hpvn.noCollection")}</p>
                </div>
            )}
        </div>
    );
};

export default CollectionDetail;
