"use client";

import { IHpvnEvent } from "@/models/hpvn";
import HappyVietNamNews from "./HappyVietNamNews";
import HighlightPhotosSection from "./HighlightPhotoSection";
import PhotoCollectionHappyVNContest from "./PhotoCollectionHappyVNContest";
import PhotoHappyVietNamContest from "./PhotoHappyVietNamContest";
import PostPage from "./PostPageNews";
import VideoHappyVietNamContest from "./VideoHappyVietNamContest";
import { RootState, useAppDispatch } from "@/store/store";
import { useSelector } from "react-redux";
import { useAuth } from "@/providers/auth";
import { useEffect } from "react";
import { fetchSubmissionsAsync, fetchSubmissionsHomeAsync } from "@/action/happySlice";
import EmptyData from "@/components/EmptyData";
import React from "react";
import LoadingData from "@/components/LoadingData";
import PhotoNewHappy from "./PhotoNewHappy";

const LatestNews = ({ happyEvent }: { happyEvent: IHpvnEvent }) => {
    return (
        <React.Fragment>
            <HighlightPhotosSection happyEvent={happyEvent} />
            {/* <HappyVietNamNews happyEvent={happyEvent}></HappyVietNamNews>
            <PhotoNewHappy happyEvent={happyEvent} />
            <PhotoCollectionHappyVNContest name={happyEvent.name}></PhotoCollectionHappyVNContest>
            <PhotoHappyVietNamContest name={happyEvent.name}></PhotoHappyVietNamContest>
            <VideoHappyVietNamContest name={happyEvent.name}></VideoHappyVietNamContest> */}
        </React.Fragment>
    );
};

export default LatestNews;
