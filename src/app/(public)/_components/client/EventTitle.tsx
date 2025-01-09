"use client";

import { ArrowRightOutlined, CalendarOutlined, StarOutlined } from "@ant-design/icons";
import { LocationEvent } from "./LocationEvent";
import { Button, ButtonProps, notification, Tabs, TabsProps, Typography } from "antd";
import { formatDate } from "@/lib/dayutils";
import { useState } from "react";
import { addFollowByAuthor, addInteractionsEventId, deleteFollowByAuthor, deleteInteractionsById } from "@/modules/interactions/get-follow-client";
import CommentEventSection from "./CommentEventSection";
import ButtonShare from "./ButtonShare";
import { useAuth } from "@/providers/auth";

interface StatisticProps {
    count: number;
    label: string;
}

const StatisticItem: React.FC<StatisticProps> = ({ count, label }) => (
    <div className="self-stretch my-auto" role="status" aria-live="polite">
        <span className="font-inter-body-2-trong text-gray-900">{count}</span> <span className="font-inter-body-2-trong text-gray-500">{label}</span>
    </div>
);

function DetailEvent({ event }) {
    const { useActionPermisson, usePopupShareLink, t } = useAuth();
    return (
        <div>
            <div>
                <div
                    style={{
                        fontFamily: "Merriweather",
                        fontSize: 15,
                        fontWeight: 700,
                        lineHeight: "23px",
                        letterSpacing: "0.5px",
                    }}
                >
                    {t("thaonk.time")}
                </div>
                <div
                    className="flex mt-2"
                    style={{
                        color: "#4B4C4E",
                        fontFamily: "Inter",
                        fontSize: 16,
                        fontWeight: 400,
                        lineHeight: "21px",
                        textAlign: "left",
                    }}
                >
                    <CalendarOutlined />
                    <div className="ml-2">Thứ Tư, ngày 28 tháng 08, 2023 vào lúc 18:00</div>
                </div>
            </div>
            <LocationEvent event={event} />
            <div>
                <div
                    className="mt-6"
                    style={{
                        fontFamily: "Merriweather",
                        fontSize: 15,
                        fontWeight: 700,
                        lineHeight: "23px",
                        letterSpacing: "0.5px",
                    }}
                >
                    
                    {t("thaonk.detail")}
                </div>
                <div
                    className="mt-2"
                    style={{
                        fontFamily: "Merriweather",
                        fontSize: 15,
                        fontWeight: 300,
                        lineHeight: "23px",
                        letterSpacing: "0.5px",
                        textAlign: "left",
                    }}
                >
                    <div
                        className="ql-editor"
                        dangerouslySetInnerHTML={{
                            __html: event?.content?.[0]?.blogContentFields?.richText?.[0].children[0].text.replaceAll(
                                "http://103.168.58.133:8000",
                                "https://vrviet.vn",
                            ),
                        }}
                    />
                </div>
            </div>
        </div>
    );
}

export default function EventTitle({ event, user, author, interactions, authorFollows }) {
    const [loading, setLoading] = useState<boolean>(false);
    const follows = interactions?.filter(e => e.populateBy == "follow") || [];
    const joins = interactions?.filter(e => e.populateBy == "join") || [];
    const { t } = useAuth();

    const is_theodoi = authorFollows.find(e => e.doc.value.id == author?.id && e.user.id == user?.id);
    const is_follow = follows?.find(e => e.user.id == user?.id);
    const is_join = joins?.find(e => e.user.id == user?.id);

    const items: TabsProps["items"] = [
        {
            key: "1",
            label: t("thaonk.intro"),
            children: <DetailEvent event={event} />,
        },
        {
            key: "2",
            label: t("thaonk.discussion"),
            children: <CommentEventSection />,
        },
    ];

    return (
        <div className="event-page-width">
            <h1
                className="font-merr-title color-title"
                style={{
                    marginTop: "20px",
                    marginBottom: "20px",
                    textAlign: "left",
                }}
            >
                {event.title}
            </h1>
            <div className="mb-6 flex justify-between">
                <div className="flex">
                    <img
                        src={"https://vrviet.vn" + event.authors[0].photo.url}
                        style={{ width: "32px", height: "32px", marginRight: "4px", borderRadius: "200px" }}
                        alt={event.authors[0].photo.alt}
                        className={`h-[222px] w-full object-cover cp-hover`}
                        onClick={() => {
                            window.open("/organization/" + event.authors[0].id, "_self");
                        }}
                    />
                    <div className={`flex items-center gap-event`}>
                        <span className="font-inter-body-2-trong sm-basis-full text-gray-500">{t("thaonk.organized")}</span>
                        <span className="font-inter-body-2-trong sm-basis-full text-gray-900">{event.authors[0].firstName}</span>
                        <span className="cicon sm-hidden">•</span>
                        <span className="font-inter-body-caption font sm-basis-full lowercase">
                            {authorFollows?.length || 0} {t("layout.event.follower")}
                        </span>
                    </div>
                </div>
                {user && is_theodoi ? (
                    <Button
                        type="default"
                        disabled={loading}
                        style={{ width: "100px" }}
                        onClick={() => {
                            setLoading(true);
                            deleteFollowByAuthor(is_theodoi.id)
                                .then(data => {
                                    if (window) {
                                        window.location.reload();
                                    }
                                })
                                .catch(err => {
                                    setLoading(false);
                                });
                        }}
                    >
                        Bỏ theo dõi
                    </Button>
                ) : (
                    <Button
                        type="primary"
                        style={{ width: "100px" }}
                        disabled={loading}
                        onClick={() => {
                            if (!user) {
                                notification.error({
                                    message: "Error",
                                    description: `Vui lòng đăng nhập`,
                                });
                                return;
                            }
                            setLoading(true);
                            addFollowByAuthor({
                                doc: {
                                    relationTo: "users",
                                    value: author.id,
                                },
                                user: user.id,
                                _status: "published",
                                populateBy: "follow",
                                collectionBy: "users",
                            })
                                .then(data => {
                                    if (window) {
                                        window.location.reload();
                                    }
                                })
                                .catch(err => {
                                    setLoading(false);
                                });
                        }}
                    >
                        Theo dõi
                    </Button>
                )}
            </div>
            <div className="flex flex-wrap gap-4 items-center self-stretch p-4 bg-gray-50 rounded-lg max-w-[760px]">
                <div className="flex flex-1 shrink gap-3 items-center self-stretch my-auto text-sm font-semibold leading-none text-gray-500 basis-0 min-w-[240px]">
                    <StatisticItem count={joins.length} label={t("thaonk.participant")} />
                    <span className="text-gray-500">•</span>
                    <StatisticItem count={follows.length} label={t("layout.event.follower")} />
                </div>
                <div className="flex gap-2 items-start self-stretch my-auto min-w-[240px]">
                    <div className={`flex flex-col text-sm font-medium leading-none text-gray-500 min-h-[42px] w-[122px]`}>
                        {user && is_join ? (
                            <Button
                                disabled={loading}
                                shape="round"
                                type="primary"
                                className="flex overflow-hidden flex-1 gap-2 justify-center items-center py-2.5 px-4 bg-white border border-gray-100"
                                icon={<div className={`flex shrink-0 self-stretch my-auto bg-white rounded-3xl border border-gray-300 w-5 h-5`} />}
                                onClick={() => {
                                    setLoading(true);
                                    deleteInteractionsById(is_join.id)
                                        .then(data => {
                                            if (window) {
                                                window.location.reload();
                                            }
                                        })
                                        .catch(err => {
                                            setLoading(false);
                                        });
                                }}
                            >
                                {t("thaonk.disjoin")}
                            </Button>
                        ) : (
                            <Button
                                disabled={loading}
                                shape="round"
                                className="flex overflow-hidden flex-1 gap-2 justify-center items-center py-2.5 px-4 bg-white border border-gray-100"
                                icon={<div className={`flex shrink-0 self-stretch my-auto bg-white rounded-3xl border border-gray-300 w-5 h-5`} />}
                                onClick={() => {
                                    if (!user) {
                                        notification.error({
                                            message: "Error",
                                            description: `Vui lòng đăng nhập`,
                                        });
                                        return;
                                    }
                                    setLoading(true);
                                    addInteractionsEventId({
                                        doc: {
                                            relationTo: "events",
                                            value: event.id,
                                        },
                                        user: user.id,
                                        _status: "published",
                                        populateBy: "join",
                                        collectionBy: "events",
                                    })
                                        .then(data => {
                                            if (window) {
                                                window.location.reload();
                                            }
                                        })
                                        .catch(err => {
                                            setLoading(false);
                                        });
                                }}
                            >
                                {t("thaonk.join")}
                            </Button>
                        )}
                    </div>
                    <div className={`flex flex-col text-sm font-medium leading-none text-gray-500 min-h-[42px] w-[125px]`}>
                        {user && is_follow ? (
                            <Button
                                disabled={loading}
                                shape="round"
                                type="primary"
                                className="flex overflow-hidden flex-1 gap-2 justify-center items-center py-2.5 px-4 bg-white border border-gray-100"
                                icon={
                                    <StarOutlined
                                        style={{ width: "1.25rem", height: "1.25rem" }}
                                        className={`object-contain shrink-0 self-stretch my-auto aspect-square`}
                                    />
                                }
                                onClick={() => {
                                    setLoading(true);
                                    deleteInteractionsById(is_follow.id)
                                        .then(data => {
                                            if (window) {
                                                window.location.reload();
                                            }
                                        })
                                        .catch(err => {
                                            setLoading(false);
                                        });
                                }}
                            >
                                {"Bỏ Quan tâm"}
                            </Button>
                        ) : (
                            <Button
                                disabled={loading}
                                shape="round"
                                className="flex overflow-hidden flex-1 gap-2 justify-center items-center py-2.5 px-4 bg-white border border-gray-100"
                                icon={
                                    <StarOutlined
                                        style={{ width: "1.25rem", height: "1.25rem" }}
                                        className={`object-contain shrink-0 self-stretch my-auto aspect-square`}
                                    />
                                }
                                onClick={() => {
                                    if (!user) {
                                        notification.error({
                                            message: "Error",
                                            description: `Vui lòng đăng nhập`,
                                        });
                                        return;
                                    }
                                    setLoading(true);
                                    addInteractionsEventId({
                                        doc: {
                                            relationTo: "events",
                                            value: event.id,
                                        },
                                        user: user.id,
                                        _status: "published",
                                        populateBy: "follow",
                                        collectionBy: "events",
                                    })
                                        .then(data => {
                                            if (window) {
                                                window.location.reload();
                                            }
                                        })
                                        .catch(err => {
                                            setLoading(false);
                                        });
                                }}
                            >
                                {"Quan tâm"}
                            </Button>
                        )}
                    </div>

                    <ButtonShare shareLink={`https://vrviet.vn/events/${event.slug}`} />
                </div>
            </div>
            <div className="mb-10">
                <Tabs defaultActiveKey="1" items={items} size="large" />
            </div>
        </div>
    );
}
