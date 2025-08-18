"use client";

import { MAP_WEB_DOMAIN } from "@/common/constant";
import { useAuth } from "@/providers/auth";

export const BannerHappy = () => {
    const { isMobile, getStatic, useRedirectPermisson } = useAuth();
    const handleJoin = () => {
        useRedirectPermisson(MAP_WEB_DOMAIN.HAPPY, "contest-entry/photo-contest");
    };

    if (isMobile) {
        return (
            <section className="container mx-auto p-4">
                <img className="cursor-pointer" src={getStatic("/images/banner-happy-mobile.png")} alt="banner-happy" onClick={handleJoin} loading="lazy" />
            </section>
        );
    }

    return (
        <section className="container mx-auto p-4">
            <img className="cursor-pointer w-full" src={getStatic("/images/banner-happy-desktop.png")} alt="banner-happy" onClick={handleJoin} loading="lazy" />
        </section>
    );
};

export const BannerHappyNgheAn = () => {
    const { isMobile, getStatic, useRedirectPermisson } = useAuth();
    const handleJoin = () => {
        useRedirectPermisson(MAP_WEB_DOMAIN.NGHEAN, "contest-entry/photo-contest");
    };

    return (
        <section className="container mx-auto p-4">
            <img className="cursor-pointer w-full" src={getStatic("/images/banner-happy-nghean.png")} alt="banner-happy" onClick={handleJoin} loading="lazy" />
        </section>
    );
};
