"use client";

import { IHpvnEvent } from "@/models/hpvn";
import HappyVietNamNews from "./HappyVietNamNews";
import HighlightPhotosSection from "./HighlightPhotoSection";
import PhotoCollectionHappyVNContest from "./PhotoCollectionHappyVNContest";
import PhotoHappyVietNamContest from "./PhotoHappyVietNamContest";
import VideoHappyVietNamContest from "./VideoHappyVietNamContest";
import React from "react";
import PhotoNewHappy from "./PhotoNewHappy";

const LatestNews = ({ happyEvent }: { happyEvent: IHpvnEvent }) => {
    const is2025 = happyEvent.name == "2025";

    if (is2025) {
        return (
            <React.Fragment>
                <HighlightPhotosSection happyEvent={happyEvent} />
                <HappyVietNamNews happyEvent={happyEvent}></HappyVietNamNews>
                <PhotoNewHappy happyEvent={happyEvent} />
            </React.Fragment>
        );
    } else {
        return (
            <React.Fragment>
                <HighlightPhotosSection happyEvent={happyEvent} />
                <HappyVietNamNews happyEvent={happyEvent}></HappyVietNamNews>
                <PhotoNewHappy happyEvent={happyEvent} />
                <PhotoCollectionHappyVNContest happyEvent={happyEvent}></PhotoCollectionHappyVNContest>
                <PhotoHappyVietNamContest happyEvent={happyEvent}></PhotoHappyVietNamContest>
                <VideoHappyVietNamContest happyEvent={happyEvent}></VideoHappyVietNamContest>
            </React.Fragment>
        );
    }
};

export default LatestNews;
