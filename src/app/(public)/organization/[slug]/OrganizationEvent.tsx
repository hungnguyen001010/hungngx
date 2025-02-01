"use client";

import { Button, Tabs, TabsProps } from "antd";
import { useState } from "react";
import { SectionCard3 } from "../../_components/client/SectionCard3";
import { getTimeStatus } from "@/utils/dayutils";
import { IEvent } from "@/models/event";
import { IPost } from "@/models/post";
import { useSelector } from "react-redux";
import { RootState, useAppDispatch } from "@/store/store";
import { PostAuthorSectionCard } from "@/components/PostAuthorSectionCard";
import { useAuth } from "@/providers/auth";
import { fetchMorePostsByAuthorAsync, fetchPostsByAuthorAsync } from "@/action/postAuthorSlice";
import { IAuthor } from "@/models/author";

function ItemEmpty(props) {
    return (
        <svg width={88} height={88} viewBox="0 0 88 88" fill="none" xmlns="http://www.w3.org/2000/svg" {...props}>
            <path
                d="M77.684 88H10.309C4.619 88-.004 83.376-.004 77.687V19.25c0-5.69 4.624-10.313 10.313-10.313h67.375c5.689 0 10.312 4.624 10.312 10.313v58.437c0 5.69-4.623 10.313-10.312 10.313z"
                fill="#F3F4F6"
            />
            <path d="M87.996 30.422h-88V19.25c0-5.69 4.624-10.313 10.313-10.313h67.375c5.689 0 10.312 4.624 10.312 10.313v11.172z" fill="#D1D5DB" />
            <path
                d="M65.652 17.187a4.298 4.298 0 01-4.297-4.297V4.297A4.298 4.298 0 0165.653 0a4.298 4.298 0 014.297 4.297v8.593a4.298 4.298 0 01-4.297 4.297zM22.34 17.187a4.298 4.298 0 01-4.297-4.297V4.297A4.298 4.298 0 0122.34 0a4.298 4.298 0 014.297 4.297v8.593a4.298 4.298 0 01-4.297 4.297z"
                fill="#F3F4F6"
            />
            <path
                d="M43.996 37.726c-11.866 0-21.484 9.619-21.484 21.485s9.618 21.484 21.484 21.484c11.866 0 21.485-9.618 21.485-21.484 0-11.866-9.619-21.485-21.485-21.485zm4.051 36.696h-8.15V66.65h8.15v7.772zm-.806-11.041H40.75L39.328 44h9.334l-1.42 19.38z"
                fill="#D1D5DB"
            />
        </svg>
    );
}

const ShowDetailEvent = ({ events, active, name }) => {
    if (!events || events.length == 0) {
        return (
            <div className={`flex-col flex-items-center gap-6 mt-10 ${active === true ? "flex" : "hidden"}`}>
                <ItemEmpty />
                <div className="finter-l4-normal color-[#808080]">Hiện tại không có sự kiện nào để hiển thị</div>
            </div>
        );
    }
    return (
        <div className={`grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 ${active === true ? "grid" : "hidden"}`}>
            {events.map((event, idx) => (
                <SectionCard3 key={idx} event={event} />
            ))}
        </div>
    );
};

const ShowDetailPost = ({ author }: { author: IAuthor }) => {
    const { t } = useAuth();
    const dispatch = useAppDispatch();
    const { posts, more, page, statusMore } = useSelector((state: RootState) => state.postAuthor);

    if (!posts || posts.length == 0) {
        return (
            <section className="container mx-auto">
                <div className={`flex-col flex-items-center gap-6 mt-10 flex`}>
                    <ItemEmpty />
                    <div className="finter-l4-normal color-[#808080]">Hiện tại không có tin tức nào để hiển thị</div>
                </div>
            </section>
        );
    }

    const handleFetchMoreItem = () => {
        dispatch(fetchMorePostsByAuthorAsync({ authorName: author?.userName, page: page, pageSize: 18 }));
    };

    return (
        <section className="flex flex-col w-full gap-[15px] md:gap-y-10 md:gap-x-3">
            <div className={"grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 md:gap-y-10 md:gap-x-3"}>
                {posts.map((post, idx) => {
                    return <PostAuthorSectionCard key={idx} post={post} />;
                })}
            </div>
            {more && statusMore != "init" && (
                <Button
                    color="primary"
                    variant="filled"
                    loading={statusMore == "loading"}
                    className="px-4 py-2 rounded-md flex mx-auto justify-center font-inter-button"
                    onClick={handleFetchMoreItem}
                >
                    {t("share.seen_more")}
                </Button>
            )}
        </section>
    );
};

function DetailPost({ author }: { author: IAuthor }) {
    const { t } = useAuth();

    return (
        <div className="flex flex-col gap-[15px] w-full">
            <div className="font-merr-slice text-[#142A6C]">{t("share.postnews")}</div>
            <ShowDetailPost author={author} />
        </div>
    );
}

function DetailEvent({ events }: { events: IEvent[] }) {
    const [active, setActive] = useState<string>("all");
    const { t } = useAuth();

    // Chuyển chuỗi thành ngày và lọc danh sách
    const eventsPrev = events.filter(event => getTimeStatus(event.tsStart, event.tsEnd).type == 0);
    const eventsRunning = events.filter(event => getTimeStatus(event.tsStart, event.tsEnd).type == 1);
    const eventsPost = events.filter(event => getTimeStatus(event.tsStart, event.tsEnd).type > 1);

    return (
        <div className="flex flex-col gap-[15px] w-full">
            <div className="font-merr-slice text-[#142A6C]">Events</div>
            {/* border: 1px solid #9CA3AF */}
            <div className="flex gap-4 font-inter-text-xs-leading-4-font-medium text-blue-900">
                <div
                    onClick={() => setActive("all")}
                    className={`shadow border p-[7px_13px] rounded-[15px] shadow-[0px_1px_2px_0px_#0000000D] cp-hover ${
                        active == "all" ? "event-org-active" : "event-org"
                    } `}
                >
                    {t("share.all")} ({events.length})
                </div>
                <div
                    onClick={() => setActive("running")}
                    className={`shadow border p-[7px_13px] rounded-[15px] shadow-[0px_1px_2px_0px_#0000000D] cp-hover ${
                        active == "running" ? "event-org-active" : "event-org"
                    } `}
                >
                    {t("new.in_progress")} ({eventsRunning.length})
                </div>
                <div
                    onClick={() => setActive("prev")}
                    className={`shadow border p-[7px_13px] rounded-[15px] shadow-[0px_1px_2px_0px_#0000000D] cp-hover ${
                        active == "prev" ? "event-org-active" : "event-org"
                    } `}
                >
                    {t("new.upcoming")} ({eventsPrev.length})
                </div>
                <div
                    onClick={() => setActive("post")}
                    className={`shadow border p-[7px_13px] rounded-[15px] shadow-[0px_1px_2px_0px_#0000000D] cp-hover ${
                        active == "post" ? "event-org-active" : "event-org"
                    } `}
                >
                    {t("new.has_taken_place")} ({eventsPost.length})
                </div>
            </div>
            <section className="container mx-auto">
                <ShowDetailEvent events={events} name={"all"} active={active == "all"} />
                <ShowDetailEvent events={eventsRunning} name={"running"} active={active == "running"} />
                <ShowDetailEvent events={eventsPrev} name={"prev"} active={active == "prev"} />
                <ShowDetailEvent events={eventsPost} name={"post"} active={active == "post"} />
            </section>
        </div>
    );
}

export default function OrganizationEvent({ events, author }: { events: IEvent[]; author: IAuthor }) {
    const { t } = useAuth();

    const items: TabsProps["items"] = [
        {
            key: "1",
            label: t("new.event"),
            children: <DetailEvent events={events} />,
        },
        {
            key: "2",
            label: t("share.postnews"),
            children: <DetailPost author={author} />,
        },
    ];
    return <Tabs defaultActiveKey="1" items={items} size="large" className="w-full" />;
}
