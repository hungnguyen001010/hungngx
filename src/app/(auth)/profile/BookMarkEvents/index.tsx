"use client";

import React, { useEffect } from "react";
import { RootState, useAppDispatch } from "@/store/store";
import { useSelector } from "react-redux";
import { fetchEventsByBookmarkAsync, fetchPostByBookmarkAsync } from "@/action/bookmarkSlice";
import { useAuth } from "@/providers/auth";
import ListCard from "@/components/ListCard";
import ListCardEvents from "@/components/ListCardEvents";

const BookMarkEvents = () => {
    const dispatch = useAppDispatch();
    const events = useSelector((state: RootState) => state.bookmark.events);
    const status = useSelector((state: RootState) => state.bookmark.eventStatus);

    const { statusUser, profile } = useAuth();

    useEffect(() => {
        if (statusUser == "init" || statusUser == "loading") {
            return;
        }
        dispatch(fetchEventsByBookmarkAsync({ type: "EVENT" }));
    }, [statusUser, dispatch]);

    const loading = status == "init" || status == "loading";

    return (
        <ListCardEvents
            events={events}
            listTitle={"Sự kiện đang theo dõi"}
            loading={loading}
            type="POST"
            // more={true}
            // onLoadMore={() => {
            //     console.log("asda");
            // }}
        />
    );
};

export default BookMarkEvents;
