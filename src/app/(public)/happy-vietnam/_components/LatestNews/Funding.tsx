"use client";
import { useAuth } from "@/providers/auth";
import Image from "next/image";

export const DiaBanner = () => {
    const { getStatic } = useAuth();

    const banners = [
        {
            src: "images/funding/agribank-banner.png",
            alt: "Banner Agribank",
            href: "https://www.agribank.com.vn/vn/home",
        },
        {
            src: "images/funding/lpbank-banner.png",
            alt: "Banner LPBank",
            href: "https://lpbank.com.vn/ca-nhan/tai-khoan-thanh-toan/detail-tai-khoan-thanh-toan/1868",
        },
        {
            src: "images/funding/vnvc-banner.png",
            alt: "Banner VNVC",
            href: "https://vnvc.vn/tin-tuc-hoat-dong/vnvc-he-thong-trung-tam-tiem-chung-vac-xin-tot-nhat-viet-nam-2025/?utm_source=happy.vietnam.vn&utm_medium=ChuongTrinhVNHanhPhuc",
        },
    ];

    return (
        <div className="w-full bg-[#EFF6FF] ">
            <div className="flex flex-col max-w-[1224px] mx-auto gap-2 pt-2 px-4">
                {banners.map((banner, index) => (
                    <a key={index} href={banner.href} className="block" rel="nofollow noreferrer noopener" target="blank">
                        <div className="relative w-full aspect-[1188/226] overflow-hidden rounded-lg shadow">
                            <Image src={getStatic(banner.src)} alt={banner.alt} fill className="object-cover" priority={true} />
                        </div>
                    </a>
                ))}
            </div>
        </div>
    );
};

export const MBBankBanner = () => {
    const { getStatic } = useAuth();

    const banner = {
        src: "images/funding/mbbank-banner.png",
        alt: "Banner MBBank",
        href: "https://www.vietnam.vn/category/mb",
    };

    return (
        <div className="w-full bg-[#EFF6FF]">
            <a href={banner.href} target="_blank" className="block">
                <div className="max-w-[1224px] mx-auto px-4">
                    <div className="relative aspect-[1349/370] overflow-hidden rounded-lg shadow">
                        <Image src={getStatic(banner.src)} alt={banner.alt} fill className="object-cover" />
                    </div>
                </div>
            </a>
        </div>
    );
};

export const VNVCBanner = () => {
    const { getStatic } = useAuth();

    const banner = {
        src: "images/funding/vnvc-banner.png",
        alt: "Banner VNVC",
        href: "https://vnvc.vn/tin-tuc-hoat-dong/vnvc-he-thong-trung-tam-tiem-chung-vac-xin-tot-nhat-viet-nam-2025/?utm_source=happy.vietnam.vn&utm_medium=ChuongTrinhVNHanhPhuc",
    };

    return (
        <div className="w-full bg-[#EFF6FF] pt-2">
            <a href={banner.href} target="_blank" rel="nofollow noreferrer noopener" className="block">
                <div className="max-w-[1224px] mx-auto px-4">
                    <div className="relative aspect-[1188/226] overflow-hidden rounded-lg shadow">
                        <Image src={getStatic(banner.src)} alt={banner.alt} fill className="object-cover" />
                    </div>
                </div>
            </a>
        </div>
    );
};

export const BannerFooter = () => {
    const { getStatic, isMobile } = useAuth();

    const items = [
        {
            logoUrl: "images/funding/footer-agribank.png",
            label: "Footer Banner Agribank",
            linkUrl: "https://www.agribank.com.vn/vn/home",
        },
        {
            logoUrl: "images/funding/footer-lpbank.png",
            label: "Footer Banner LPBank",
            linkUrl: "https://lpbank.com.vn/ca-nhan/uu-dai/2065",
        },
        {
            logoUrl: "images/funding/footer-mbbank.png",
            label: "Footer Banner MBBank",
            linkUrl: "https://www.vietnam.vn/category/mb",
        },

        {
            logoUrl: "images/funding/footer-vnvc.png",
            label: "Footer Banner VNVC",
            linkUrl:
                "https://vnvc.vn/tin-tuc-hoat-dong/vnvc-he-thong-trung-tam-tiem-chung-vac-xin-tot-nhat-viet-nam-2025/?utm_source=happy.vietnam.vn&utm_medium=ChuongTrinhVNHanhPhuc",
        },
    ];

    const loopItems = [...items, ...items, ...items, ...items];

    return (
        <div className={`bg-white w-full text-sm ${!isMobile ? "flex-center pl-[80px]" : ""}`}>
            <div className="container mx-auto">
                <div className="marquee mt-8 mb-8 overflow-hidden">
                    <div className="marquee-content">
                        {loopItems.map((item, idx) => (
                            <div
                                key={idx}
                                className="inline-block mx-6 cursor-pointer"
                                onClick={() => window.open(item.linkUrl || "#", "_blank", "noopener,noreferrer")}
                            >
                                <div className="relative w-[220px] aspect-[16/9]">
                                    <Image src={getStatic(item.logoUrl)} alt={item.label} fill className="object-cover" sizes="220px" />
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </div>
        </div>
    );
};
