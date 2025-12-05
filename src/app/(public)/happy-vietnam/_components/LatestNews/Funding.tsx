import { useAuth } from "@/providers/auth";
import Image from "next/image";

export const DualBanner = () => {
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
            href: "https://lpbank.com.vn/ca-nhan",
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
                <div className="relative max-w-[1224px] mx-auto aspect-[1349/370] overflow-hidden rounded-lg shadow">
                    <Image src={getStatic(banner.src)} alt={banner.alt} fill className="object-cover" />
                </div>
            </a>
        </div>
    );
};

export const BannerFooter = () => {
    const { getStatic } = useAuth();

    const items = [
        {
            logoUrl: "images/funding/footer-agribank.png",
            label: "Footer Banner Agribank",
            linkUrl: "https://www.agribank.com.vn/vn/home8",
        },
        {
            logoUrl: "images/funding/footer-lpbank.png",
            label: "Footer Banner LPBank",
            linkUrl: "https://lpbank.com.vn/ca-nhan",
        },
        {
            logoUrl: "images/funding/footer-mbbank.png",
            label: "Footer Banner MBBank",
            linkUrl: "https://www.vietnam.vn/category/mb",
        },
    ];

    const loopItems = [...items, ...items, ...items, ...items];

    return (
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
    );
};
