"use client";

import { IHpvnEvent } from "@/models/hpvn";
import HappyVietNamNews from "./HappyVietNamNews";
import HighlightPhotosSection from "./HighlightPhotoSection";
import PhotoCollectionHappyVNContest from "./PhotoCollectionHappyVNContest";
import PhotoHappyVietNamContest from "./PhotoHappyVietNamContest";
import VideoHappyVietNamContest from "./VideoHappyVietNamContest";
import React, { useEffect } from "react";
import PhotoNewHappy from "./PhotoNewHappy";

const LatestNews = ({ happyEvent }: { happyEvent: IHpvnEvent }) => {
    const is2025 = happyEvent.name == "2025";

    if (is2025) {
        return (
            <React.Fragment>
                <HappyVietNamNews happyEvent={happyEvent}></HappyVietNamNews>
                <PhotoNewHappy happyEvent={happyEvent} />
                <PhotoCollectionHappyVNContest happyEvent={happyEvent}></PhotoCollectionHappyVNContest>
            </React.Fragment>
        );
    }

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

    // return (
    //     <React.Fragment>
    //         <HighlightPhotosSection happyEvent={happyEvent} />
    //         <HappyVietNamNews happyEvent={happyEvent}></HappyVietNamNews>
    //         <PhotoNewHappy happyEvent={happyEvent} />
    //         {!is2025 && (
    //             <React.Fragment>
    //                 <PhotoCollectionHappyVNContest happyEvent={happyEvent}></PhotoCollectionHappyVNContest>
    //                 <PhotoHappyVietNamContest happyEvent={happyEvent}></PhotoHappyVietNamContest>
    //                 <VideoHappyVietNamContest happyEvent={happyEvent}></VideoHappyVietNamContest>
    //             </React.Fragment>
    //         )}
    //     </React.Fragment>
    // );
};

export default LatestNews;
