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
import EmptyData from "@/components/EmptyData";

const ShowDetailEvent = ({ events, active, name }) => {
    if (!events || events.length == 0) {
        return (
            <section className={`flex-col w-full gap-4 md:gap-y-10 md:gap-x-3 ${active === true ? "flex" : "hidden"}`}>
                <EmptyData text="Hiện tại không có sự kiện nào để hiển thị" />
            </section>
        );
    }
    return (
        <section className={`flex-col w-full gap-4 md:gap-y-10 md:gap-x-3 ${active === true ? "flex" : "hidden"}`}>
            <div className={`grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 md:gap-y-10 md:gap-x-3`}>
                {events.map((event, idx) => (
                    <SectionCard3 key={idx} event={event} />
                ))}
            </div>
        </section>
    );
};

const ShowDetailPost = ({ author }: { author: IAuthor }) => {
    const { t } = useAuth();
    const dispatch = useAppDispatch();
    const { posts, more, page, statusMore } = useSelector((state: RootState) => state.postAuthor);

    if (!posts || posts.length == 0) {
        return (
            <section className="flex flex-col w-full gap-4 md:gap-y-10 md:gap-x-3">
                <div className={`flex-col flex-items-center gap-6 mt-10 flex`}>
                    <EmptyData text="Hiện tại không có tin tức nào để hiển thị" />
                </div>
            </section>
        );
    }

    const handleFetchMoreItem = () => {
        dispatch(fetchMorePostsByAuthorAsync({ authorName: author?.userName, page: page, pageSize: 18 }));
    };

    return (
        <section className="flex flex-col w-full gap-4 md:gap-y-10 md:gap-x-3">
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
        <div className="flex flex-col gap-4 w-full">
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
                    onClick={() => setActive("post")}
                    className={`shadow border p-[7px_13px] rounded-[15px] shadow-[0px_1px_2px_0px_#0000000D] cp-hover ${
                        active == "post" ? "event-org-active" : "event-org"
                    } `}
                >
                    {t("new.upcoming")} ({eventsPost.length})
                </div>
                <div
                    onClick={() => setActive("prev")}
                    className={`shadow border p-[7px_13px] rounded-[15px] shadow-[0px_1px_2px_0px_#0000000D] cp-hover ${
                        active == "prev" ? "event-org-active" : "event-org"
                    } `}
                >
                    {t("new.has_taken_place")} ({eventsPrev.length})
                </div>
            </div>
            <div className="w-full flex flex-col">
                <ShowDetailEvent events={events} name={"all"} active={active == "all"} />
                <ShowDetailEvent events={eventsRunning} name={"running"} active={active == "running"} />
                <ShowDetailEvent events={eventsPost} name={"post"} active={active == "post"} />
                <ShowDetailEvent events={eventsPrev} name={"prev"} active={active == "prev"} />
            </div>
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
