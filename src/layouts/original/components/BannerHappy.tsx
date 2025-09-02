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

export const BannerTLS = () => {
    const { getStatic, useRedirectPermisson } = useAuth();

    const handleClick = () => {
        useRedirectPermisson(MAP_WEB_DOMAIN.VIETNAM, "trien-lam-so-thanh-tuu-kinh-te-xa-hoi-nhan-dip-ky-niem-80-nam-quoc-khanh-2-9");
    };

    return (
        <section className="container mx-auto p-4">
            <video autoPlay loop muted playsInline onClick={handleClick} className="cursor-pointer w-full rounded-xl">
                <source src={getStatic("/videos/banner-tls.mp4")} type="video/mp4" />
            </video>
        </section>
    );
};
