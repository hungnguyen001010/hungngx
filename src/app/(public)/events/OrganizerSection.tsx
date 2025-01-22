"use client";

import { fetchRelationAuthorEventAsync, postRelationFollowByAuthorIdAsync, postRelationUnfollowByAuthorIdAsync } from "@/action/relationAuthorSlice";
import { MAP_WEB_DOMAIN } from "@/common/constant";
import LoadingData from "@/components/LoadingData";
import { IAuthor, IRelation } from "@/models/author";
import { useAuth } from "@/providers/auth";
import { RootState, useAppDispatch } from "@/store/store";
import { getS3URL } from "@/utils/url-utils";
import { Row, Col, Button, Flex, notification } from "antd";
import { useEffect } from "react";
import { useSelector } from "react-redux";

const OrganizerItem = ({ organizer }: { organizer: IAuthor }) => {
    const { profile, statusUser, t, useOpen } = useAuth();
    const dispatch = useAppDispatch();

    const { relations, status: statusRelationAuthor } = useSelector((state: RootState) => state.relation);
    useEffect(() => {
        if (statusUser == "init" || statusUser == "loading") {
            return;
        }
        if (profile) {
            dispatch(fetchRelationAuthorEventAsync({ id: organizer?.userId }));
        }
    }, [statusUser, profile, dispatch, organizer]);

    const relation: IRelation = relations[organizer?.userId] || { followerCount: 0, followingCount: 0, followed: false };

    return (
        <div className="w-full">
            <div
                style={{
                    // width:'216px',
                    display: "flex",
                    flexDirection: "column",
                    justifyContent: "space-between",
                    alignItems: "center",
                    height: "100%",
                    backgroundColor: "#fff",
                    borderRadius: "8px",
                    padding: "16px",
                    boxShadow: "0 2px 8px rgba(0, 0, 0, 0.1)",
                }}
            >
                <img
                    src={getS3URL(organizer.avatarUrl)}
                    alt={organizer.displayName}
                    style={{
                        width: "80px",
                        height: "80px",
                        marginBottom: "12px",
                        borderRadius: "50%",
                        backgroundColor: "#fff",
                        padding: "8px",
                    }}
                    className="cp-hover"
                    onClick={() => {
                        useOpen(MAP_WEB_DOMAIN.ORGANIZATION, organizer?.userName, "_self");
                    }}
                />
                <div style={{ textAlign: "center", flex: "1" }}>
                    <h4
                        style={{ margin: "0 0 8px", fontSize: "16px" }}
                        className="cp-hover"
                        onClick={() => {
                            useOpen(MAP_WEB_DOMAIN.ORGANIZATION, organizer?.userName, "_self");
                        }}
                    >
                        {organizer.displayName}
                    </h4>
                    <div className="text-sm text-gray-500 mt-3 flex-center gap-1">
                        <svg width={17} height={17} viewBox="0 0 17 17" fill="none" xmlns="http://www.w3.org/2000/svg">
                            <path
                                d="M8.4999 7.27131C9.82539 7.27131 10.8999 6.1968 10.8999 4.87131C10.8999 3.54583 9.82539 2.47131 8.4999 2.47131C7.17442 2.47131 6.0999 3.54583 6.0999 4.87131C6.0999 6.1968 7.17442 7.27131 8.4999 7.27131Z"
                                fill="#6B7280"
                            />
                            <path
                                d="M2.8999 14.4713C2.8999 11.3785 5.40711 8.87131 8.4999 8.87131C11.5927 8.87131 14.0999 11.3785 14.0999 14.4713H2.8999Z"
                                fill="#6B7280"
                            />
                        </svg>
                        <div className="flex-center lowercase">
                            {relation?.followerCount} {t("layout.event.follower")}
                        </div>
                    </div>
                </div>
                {profile && profile.displayName && relation.followed ? (
                    <Button
                        color="primary"
                        variant="outlined"
                        disabled={statusRelationAuthor == "init"}
                        loading={statusRelationAuthor == "loading"}
                        style={{ width: "120px" }}
                        size="middle"
                        className="mt-3"
                        onClick={() => {
                            dispatch(postRelationUnfollowByAuthorIdAsync({ id: organizer?.userId })).then(action => {
                                if (!postRelationUnfollowByAuthorIdAsync.fulfilled.match(action)) {
                                    notification.error({
                                        message: "Error",
                                        description: `Theo dõi thất bại. Vui lòng thử lại`,
                                    });
                                }
                            });
                        }}
                    >
                        {t('thaonk.following')}
                    </Button>
                ) : (
                    <Button
                        type="link"
                        style={{ width: "100px", background: "#DBEAFE" }}
                        disabled={statusRelationAuthor == "init"}
                        loading={statusRelationAuthor == "loading"}
                        size="middle"
                        className="mt-3"
                        onClick={() => {
                            if (!profile || !profile.displayName) {
                                notification.error({
                                    message: "Error",
                                    description: `Vui lòng đăng nhập`,
                                });
                                return;
                            }
                            dispatch(postRelationFollowByAuthorIdAsync({ id: organizer?.userId })).then(action => {
                                if (!postRelationFollowByAuthorIdAsync.fulfilled.match(action)) {
                                    notification.error({
                                        message: "Error",
                                        description: `Theo dõi thất bại. Vui lòng thử lại`,
                                    });
                                }
                            });
                        }}
                    >
                        {t('share.follow')} 
                    </Button>
                )}
            </div>
        </div>
    );
};

const OrganizerSection = ({ topOrganization }: { topOrganization: IAuthor[] }) => {
    const { profile, statusUser, t } = useAuth();
    return (
        <Flex
            justify="space-between"
            style={{ backgroundColor: "#f8faff", borderRadius: "16px" }}
            className="max-w-[1188px] w-full p-4 bg-custom-light-blue flex-col "
        >
            <div style={{ textAlign: "left", marginBottom: "16px" }}>
                <h3 style={{ margin: "0 0 8px", color: "#142A6C" }} className="font-merr-H2">
                    {t('thaonk.notable_org')}
                </h3>
                <p style={{ color: "#888" }} className="finter-body2">
                {t('thaonk.ev_follow')}
                </p>
            </div>
            <div className="w-full grid grid-cols-1 md:grid-cols-5 gap-4" style={{ width: "100%", margin: "0 auto" }}>
                {topOrganization.map((organizer, index) => (
                    <OrganizerItem organizer={organizer} key={index} />
                ))}
            </div>
        </Flex>
    );
};

export default OrganizerSection;
