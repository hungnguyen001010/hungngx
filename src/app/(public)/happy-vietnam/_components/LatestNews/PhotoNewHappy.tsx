"use client";

import React, { useEffect } from "react";
import { Layout, Typography, Row, Col, Card, Button } from "antd";
import { IHpvnEvent } from "@/models/hpvn";
import { RootState, useAppDispatch } from "@/store/store";
import { useSelector } from "react-redux";
import { useAuth } from "@/providers/auth";
import { fetchSubmissionsHomeAsync } from "@/action/happySlice";
import PostPage from "./PostPageNews";

const { Header, Content } = Layout;
const { Title, Paragraph } = Typography;
const { Meta } = Card;

const PhotoNewHappy = ({ happyEvent }: { happyEvent: IHpvnEvent }) => {
    const dispatch = useAppDispatch();

    const { statusUser, t, useOpen } = useAuth();
    const submissions = useSelector((state: RootState) => state.happy.home["NEW"])?.submissions;
    const status = useSelector((state: RootState) => state.happy.home["NEW"])?.status;

    useEffect(() => {
        if (statusUser == "init" || statusUser == "loading") {
            return;
        }
        dispatch(fetchSubmissionsHomeAsync({ type: "NEW", pageSize: 4, eventId: happyEvent?.eventId }));
    }, [statusUser, dispatch, happyEvent]);

    if (status == "loading" || status == "init") {
        return <React.Fragment></React.Fragment>;
    }

    return (
        <Content className="mt-10">
            {submissions?.slice(2)?.map(submission => {
                return <PostPage key={submission.submissionId} contentClassName="p-4 happy-vote-content m-auto" submission={submission}></PostPage>;
            })}
        </Content>
    );
};

export default PhotoNewHappy;
