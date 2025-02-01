"use client";

import { fetchRelationAuthorEventAsync, postRelationFollowByAuthorIdAsync, postRelationUnfollowByAuthorIdAsync } from "@/action/relationAuthorSlice";
import { MAP_WEB_DOMAIN } from "@/common/constant";
import EmptyData from "@/components/EmptyData";
import LoadingData from "@/components/LoadingData";
import { IAuthor, IRelation } from "@/models/author";
import { useAuth } from "@/providers/auth";
import { RootState, useAppDispatch } from "@/store/store";
import { getLinkAuthor, getS3URL } from "@/utils/url-utils";
import { UserIcon } from "@heroicons/react/24/solid";
import { Row, Col, Button, Flex, notification } from "antd";
import { useEffect } from "react";
import { useSelector } from "react-redux";
import Slider from "react-slick";

const OrganizerItem = ({ organizer }: { organizer: IAuthor }) => {
    const { profile, statusUser, t, useOpen, getLink } = useAuth();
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
        <div className="w-full min-w-[192px] md:min-w-[216px] max-w-[192px] md:max-w-[216px]">
            <div
                className="flex flex-col flex-items-center justify-between bg-white rounded-[12px] px-4 py-6 gap-3"
                // style={{
                //     // width:'216px',
                //     display: "flex",
                //     flexDirection: "column",
                //     justifyContent: "space-between",
                //     alignItems: "center",
                //     height: "100%",
                //     backgroundColor: "#fff",
                //     borderRadius: "8px",
                //     padding: "16px",
                //     boxShadow: "0 2px 8px rgba(0, 0, 0, 0.1)",
                // }}
            >
                <picture>
                    <source srcSet={getS3URL(organizer.avatarUrl)} />
                    <img
                        src={getS3URL(organizer.avatarUrl)}
                        alt={organizer.displayName}
                        className="v-link bg-white border-[#EBEBEB] rounded-[88px] md:rounded-[120px] w-[88px] h-[88px] md:w-[120px] md:h-[120px] border-[0.73px] md:border-[1px]"
                        onClick={() => {
                            useOpen(MAP_WEB_DOMAIN.ORGANIZATION, organizer?.userName, "_self");
                        }}
                    />
                </picture>
                <div className="flex flex-col gap-[2px] flex-items-center text-center">
                    <h4 className="v-link-title font-inter-body-2-trong">
                        <a className="v-link-title" title={organizer.displayName} href={getLink(MAP_WEB_DOMAIN.ORGANIZATION, organizer?.userName)}>
                            {organizer.displayName}
                        </a>
                    </h4>
                    <div className="font-inter-body-2 flex-items-center gap-1 text-gray-500" style={{ display: "flex", alignItems: "center" }}>
                        <UserIcon className="w-4 h-4 min-w-4 min-h-4 text-gray-500" />
                        <div className="lowercase">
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
                        {t("thaonk.following")}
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
                        {t("share.follow")}
                    </Button>
                )}
            </div>
        </div>
    );
};

const OrganizerSection = ({ topOrganization }: { topOrganization: IAuthor[] }) => {
    const { t, isMobile } = useAuth();
    const settings = {
        dots: false,
        infinite: false,
        speed: 500,
        slidesToShow: isMobile ? 1 : 5,
        slidesToScroll: isMobile ? 1 : 5,
        autoplay: false,
        autoplaySpeed: 10000,
    };

    return (
        <Flex
            justify="space-between"
            style={{ backgroundColor: "#f8faff", borderRadius: "16px" }}
            className="max-w-[1188px] w-full p-4 md:p-6 bg-custom-light-blue flex-col "
        >
            <div style={{ textAlign: "left" }} className="flex flex-col gap-1 mb-6">
                <h3 className="font-merr-title text-blue-900 mb-0">{t("thaonk.notable_org")}</h3>
                <p style={{ color: "#888" }} className="finter-body-2 mb-0">
                    {t("thaonk.ev_follow")}
                </p>
            </div>
            <section className="w-full organizer-calendar slider-container">
                <Slider {...settings} className="event-setting">
                    {topOrganization?.length > 0 ? (
                        topOrganization?.map((organizer, index) => <OrganizerItem organizer={organizer} key={index} />)
                    ) : (
                       <EmptyData text=""/>
                    )}
                </Slider>
            </section>
            {/* {topOrganization.map((organizer, index) => (
                    <OrganizerItem organizer={organizer} key={index} />
                ))} */}
        </Flex>
    );
};

export default OrganizerSection;
