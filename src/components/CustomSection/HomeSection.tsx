import React from "react";
import { CustomBanner } from "./CustomBanner";
import CustomSection, { CustomSectionConfig } from "./CustomSection";
import { ItemBanner, ItemPost, CustomItem, TemplateCustom } from "@/models/customSection";

export function isBanner(item: CustomItem): item is ItemBanner {
    return item.typeSection === "banner";
}

export function isPost(item: CustomItem): item is ItemPost {
    return item.typeSection === "post";
}

export default function HomeSections({ templateHome }: { templateHome: TemplateCustom }) {
    const home = templateHome?.home ?? [];
    if (!home.length) return null;

    return (
        <>
            {home.map((item: CustomItem, idx) => {
                if (isBanner(item)) {
                    const bannerItems = [
                        {
                            type: item.type,
                            src: item.src,
                            alt: item.label,
                            slug: item.slug,
                            target: item.target,
                            only: item.only ?? "all",
                        },
                    ];
                    const key = `banner-${item.slug ?? idx}`;
                    return <CustomBanner key={key} items={bannerItems} />;
                }

                if (isPost(item)) {
                    const cfg: CustomSectionConfig = {
                        type: item.type,
                        id: item.id,
                        customName: item.label,
                        target: item.target || "_self",
                        tick: item.tick || 0,
                        child: item.child || 1,
                    };
                    return <CustomSection key={`post-${item.id}-${idx}`} configs={[cfg]} customPage="home" />;
                }

                return null;
            })}
        </>
    );
}
