// components/CustomSection.tsx
import React from "react";
import NewsSectionHome from "@/layouts/original/components/NewsSectionHome";
import { getPostByCategoryAndChild, getPostByTagAndChild } from "@/modules/pages/get-post";
import { promiseResultOject } from "@/utils/promise-utils";

type SectionType = "tag" | "category" | "page";

export interface CustomSectionConfig {
    type: SectionType;
    id: string;
    limit?: number;
    child?: number;
    tick?: number;
    page?: number;
    customName?: string;
    target?: "_self" | "_blank";
}

export interface CustomSectionProps {
    configs: CustomSectionConfig[];
    customPage?: string;
}

export default async function CustomSection({ configs, customPage }: CustomSectionProps) {
    if (!configs?.length) return null;
    const defaultLimit = customPage === "topics" ? 18 : 30;

    const requests = configs.map(cfg => {
        if (cfg.type === "tag") {
            return getPostByTagAndChild(cfg.id, cfg.limit ?? defaultLimit);
        }
        return getPostByCategoryAndChild(cfg.id, cfg.limit ?? defaultLimit, cfg.child ?? 1, cfg.tick ?? 0, cfg.page ?? 0);
    });

    const settled = await Promise.allSettled(requests);

    return (
        <>
            {settled.map((res, i) => {
                const data: any = promiseResultOject(res);
                const cfg = configs[i];

                const posts = data?.listNewsPage ?? [];
                const categoryInfo = cfg.type === "tag" ? data?.tag ?? null : data?.category ?? null;

                if (!posts?.length) return null;

                return (
                    <NewsSectionHome
                        key={`${cfg.type}-${cfg.id}-${i}`}
                        type={cfg.type}
                        categoryInfo={categoryInfo}
                        posts={posts}
                        customName={cfg.customName || ""}
                        target={cfg.target || "_self"}
                    />
                );
            })}
        </>
    );
}
