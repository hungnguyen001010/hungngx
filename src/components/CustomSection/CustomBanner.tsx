"use client";

import { useAuth } from "@/providers/auth";

type BannerType = "image" | "video" | "iframe";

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

    console.log("items", items);

    const visibleItems = items.filter(item => {
        if (item.only === "mobile") return isMobile;
        if (item.only === "desktop") return !isMobile;
        return true;
    });

    if (!visibleItems.length) return null;

    const handleClick = (item: BannerItem) => {
        if (!item.slug) return;

        const target = item.target || "_self";

        if (target === "_blank") {
            window.open(item.slug, "_blank");
        } else {
            window.location.href = item.slug;
        }
    };

    return (
        <section className="container mx-auto p-4 grid gap-4">
            {visibleItems.map((item, index) => {
                if (item.type === "image") {
                    return (
                        <img
                            key={index}
                            src={getStatic(item.src)}
                            alt={item.alt || "banner"}
                            onClick={() => handleClick(item)}
                            className="cursor-pointer w-full rounded-xl"
                            loading="lazy"
                        />
                    );
                }

                if (item.type === "video") {
                    return (
                        <video
                            key={index}
                            autoPlay
                            loop
                            muted
                            playsInline
                            onClick={() => handleClick(item)}
                            className="cursor-pointer w-full rounded-xl "
                            aria-hidden="true"
                        >
                            <source src={getStatic(item.src)} type="video/mp4" />
                        </video>
                    );
                }

                if (item.type === "iframe") {
                    return (
                        <div key={index} className="relative w-full overflow-hidden rounded-xl aspect-video">
                            <iframe src={item.src} title={item.alt || "iframe-banner"} loading="lazy" className="w-full h-full border-none" allowFullScreen />
                        </div>
                    );
                }

                return null;
            })}
        </section>
    );
};
