"use client";
import React, { useEffect } from "react";
import { SectionCard2 } from "../../_components/client/SectionCard2";
import EmptyData from "@/components/EmptyData";
import { RootState, useAppDispatch } from "@/store/store";
import { IAuthor } from "@/models/author";
import { useSelector } from "react-redux";
import { fetchEventsByAuthorAsync } from "@/action/eventAuthorSlice";
import { useAuth } from "@/providers/auth";

const EventRecomendSection = ({ author }: { author?: IAuthor }) => {
    const dispatch = useAppDispatch();
    const { t } = useAuth();
    useEffect(() => {
        if (!author || !author?.userId) {
            return;
        }
        dispatch(fetchEventsByAuthorAsync({ authorId: author?.userId, page: 0, pageSize: 4 }));
    }, [author, dispatch]);

    const events = useSelector((state: RootState) => state.eventAuthor.events);

    if (!events || events.length == 0) {
        return (
            <section className="section-container container mx-auto p-4 max-w-[1192px] bg-[#142A6C]">
                <h2 className="text-2xl font-bold mb-4" style={{ color: "white" }}>
                    {t("thaonk.related_events")}
                </h2>
                <div className="w-full">
                    <EmptyData text={"Không có sự kiện nào"} />
                </div>
            </section>
        );
    }
    return (
        <section className="section-container container mx-auto p-4 max-w-[1192px] bg-[#142A6C]">
            <h2 className="text-2xl font-bold mb-4" style={{ color: "white" }}>
            {t("thaonk.related_events")}
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
                {events.map((event, idx) => {
                    return <SectionCard2 key={idx} event={event} height={58} />;
                })}
            </div>
        </section>
    );
};

export default EventRecomendSection;
