"use client";

import { IHpvnEvent } from "@/models/hpvn";
import HappyVietNamNews from "./HappyVietNamNews";
import HighlightPhotosSection from "./HighlightPhotoSection";
import PhotoCollectionHappyVNContest from "./PhotoCollectionHappyVNContest";
import PhotoHappyVietNamContest from "./PhotoHappyVietNamContest";
import VideoHappyVietNamContest from "./VideoHappyVietNamContest";
import React, { useEffect } from "react";
import PhotoNewHappy from "./PhotoNewHappy";
import HappyFest from "./HappyFest";
import { BannerFooter, DualBanner, MBBankBanner, VNVCBanner } from "./Funding";

const LatestNews = ({ happyEvent }: { happyEvent: IHpvnEvent }) => {
    const is2025 = happyEvent.name == "2025";

    return (
        <React.Fragment>
            {!is2025 && (
                <React.Fragment>
                    <HighlightPhotosSection happyEvent={happyEvent} />
                </React.Fragment>
            )}
            {is2025 && (
                <>
                    <DualBanner />
                    <HappyFest />
                    <MBBankBanner />
                </>
            )}
            <HappyVietNamNews happyEvent={happyEvent}></HappyVietNamNews>
            <PhotoNewHappy happyEvent={happyEvent} />
            <PhotoCollectionHappyVNContest happyEvent={happyEvent}></PhotoCollectionHappyVNContest>
            <PhotoHappyVietNamContest happyEvent={happyEvent}></PhotoHappyVietNamContest>
            {is2025 && <VNVCBanner />}
            <VideoHappyVietNamContest happyEvent={happyEvent}></VideoHappyVietNamContest>
            <BannerFooter />
        </React.Fragment>
    );
};

export default LatestNews;
