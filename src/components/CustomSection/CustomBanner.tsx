"use client";

import { MAP_WEB_DOMAIN } from "@/common/constant";
import { useAuth } from "@/providers/auth";

type BannerType = "image" | "video";

interface BannerItem {
    type: BannerType;
    src: string;
    alt?: string;
    slug?: string;
    target?: "_self" | "_blank";
    only?: "all" | "mobile" | "desktop";
}

interface Props {
    items: BannerItem[];
}

export const CustomBanner = ({ items }: Props) => {
    const { isMobile, getStatic } = useAuth();

    const visibleItems = items.filter(item => {
        if (item.only === "mobile") return isMobile;
        if (item.only === "desktop") return !isMobile;
        return true;
    });

    if (!visibleItems.length) return null;

    const handleClick = (item: BannerItem) => {
        if (!item.slug) return;

        if (item.slug.startsWith("http")) {
            window.open(item.slug, item.target || "_blank");
        } else {
            window.location.href = item.slug;
        }
    };

    return (
        <section className="container mx-auto p-4 grid gap-4">
            {visibleItems.map((item, index) =>
                item.type === "image" ? (
                    <img
                        key={index}
                        src={getStatic(item.src)}
                        alt={item.alt || "banner"}
                        onClick={() => handleClick(item)}
                        className="cursor-pointer w-full rounded-xl"
                        loading="lazy"
                    />
                ) : (
                    <video key={index} autoPlay loop muted playsInline onClick={() => handleClick(item)} className="cursor-pointer w-full rounded-xl">
                        <source src={getStatic(item.src)} type="video/mp4" />
                    </video>
                ),
            )}
        </section>
    );
};
