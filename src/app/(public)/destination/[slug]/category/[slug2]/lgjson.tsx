"use client";

import { MAP_WEB_DOMAIN, META_DATA, PUBLIC_DOMAIN_BASE, PUBLIC_DOMAIN_WEB } from "@/common/constant";
import LinkHref from "@/components/LinkHref";
import { IAuthor } from "@/models/author";
import { ICategory } from "@/models/category";
import { IPostDetail } from "@/models/post";
import { useAuth } from "@/providers/auth";
import { getS3URL } from "@/utils/url-utils";
import { useServerInsertedHTML } from "next/navigation";
import React from "react";

const LDJson = ({ category, destination = null }: { category: ICategory; destination?: IAuthor }) => {
    const { getLink } = useAuth();
    const isServer = typeof window === "undefined";
    const styleInserted = React.useRef(false);

    // innsert cache style on the server
    useServerInsertedHTML(() => {
        if (!isServer || styleInserted.current) {
            return null;
        }
        styleInserted.current = true;
        const mainEntity = {
            "@context": "http://schema.org",
            "@type": "WebPage",
            name: destination?.meta?.title || destination.displayName,
            description: destination?.meta?.description || destination.displayName,
        };
        const itemListElement = [
            {
                position: 1,
                item: {
                    name: "Việt nam",
                    "@id": getLink(MAP_WEB_DOMAIN.VIETNAM, "/", "_blank"),
                },
                "@type": "ListItem",
            },
            {
                position: 1,
                item: {
                    name: destination.displayName,
                    "@id": getLink(MAP_WEB_DOMAIN.VIETNAM, "/destination/" + destination.slug, "_blank"),
                },
                "@type": "ListItem",
            },
            {
                position: 2,
                item: {
                    name: category.label,
                    "@id": getLink(MAP_WEB_DOMAIN.VIETNAM, "/destination/" + destination.slug + "/category/" + category.slug, "_blank"),
                },
                "@type": "ListItem",
            },
        ];

        const BreadcrumbList = {
            "@context": "http://schema.org",
            "@type": "BreadcrumbList",
            itemListElement: itemListElement,
        };
        return (
            <React.Fragment>
                <link rel="canonical" href={getLink(MAP_WEB_DOMAIN.VIETNAM, "/destination/" + destination.slug + "/category/" + category.slug, "_blank")} />
                <link rel="alternate" hrefLang="vi" href={PUBLIC_DOMAIN_WEB + "/destination/" + destination.slug + "/category/" + category.slug} />
                <link rel="alternate" hrefLang="en" href={PUBLIC_DOMAIN_WEB + "/en" + "/destination/" + destination.slug + "/category/" + category.slug} />
                <link rel="alternate" hrefLang="ar" href={PUBLIC_DOMAIN_WEB + "/ar" + "/destination/" + destination.slug + "/category/" + category.slug} />
                <link rel="alternate" hrefLang="de" href={PUBLIC_DOMAIN_WEB + "/de" + "/destination/" + destination.slug + "/category/" + category.slug} />
                <link rel="alternate" hrefLang="es" href={PUBLIC_DOMAIN_WEB + "/es" + "/destination/" + destination.slug + "/category/" + category.slug} />
                <link rel="alternate" hrefLang="fr" href={PUBLIC_DOMAIN_WEB + "/fr" + "/destination/" + destination.slug + "/category/" + category.slug} />
                <link rel="alternate" hrefLang="ja" href={PUBLIC_DOMAIN_WEB + "/ja" + "/destination/" + destination.slug + "/category/" + category.slug} />
                <link rel="alternate" hrefLang="km" href={PUBLIC_DOMAIN_WEB + "/km" + "/destination/" + destination.slug + "/category/" + category.slug} />
                <link rel="alternate" hrefLang="ko" href={PUBLIC_DOMAIN_WEB + "/ko" + "/destination/" + destination.slug + "/category/" + category.slug} />
                <link rel="alternate" hrefLang="ru" href={PUBLIC_DOMAIN_WEB + "/ru" + "/destination/" + destination.slug + "/category/" + category.slug} />
                <link rel="alternate" hrefLang="th" href={PUBLIC_DOMAIN_WEB + "/th" + "/destination/" + destination.slug + "/category/" + category.slug} />
                <script
                    type="application/ld+json"
                    dangerouslySetInnerHTML={{
                        __html: JSON.stringify(mainEntity),
                    }}
                />
                {itemListElement && itemListElement.length > 0 && (
                    <script
                        type="application/ld+json"
                        dangerouslySetInnerHTML={{
                            __html: JSON.stringify(BreadcrumbList),
                        }}
                    />
                )}
            </React.Fragment>
        );
    });
    return <React.Fragment />;
};

export default LDJson;
