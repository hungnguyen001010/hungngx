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

const LDJson = ({ destination }: { destination: IAuthor }) => {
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
                position: 2,
                item: {
                    name: destination.displayName,
                    "@id": getLink(MAP_WEB_DOMAIN.VIETNAM, "/destination/" + destination.slug, "_blank"),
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
                <link rel="canonical" href={getLink(MAP_WEB_DOMAIN.VIETNAM, "/destination/" + destination.slug, "_blank")} />
                <link rel="alternate" hrefLang="vi" href={PUBLIC_DOMAIN_WEB + "/destination/" + destination.slug} />
                <link rel="alternate" hrefLang="en" href={PUBLIC_DOMAIN_WEB + "/en" + "/destination/" + destination.slug} />
                <link rel="alternate" hrefLang="ar" href={PUBLIC_DOMAIN_WEB + "/ar" + "/destination/" + destination.slug} />
                <link rel="alternate" hrefLang="de" href={PUBLIC_DOMAIN_WEB + "/de" + "/destination/" + destination.slug} />
                <link rel="alternate" hrefLang="es" href={PUBLIC_DOMAIN_WEB + "/es" + "/destination/" + destination.slug} />
                <link rel="alternate" hrefLang="fr" href={PUBLIC_DOMAIN_WEB + "/fr" + "/destination/" + destination.slug} />
                <link rel="alternate" hrefLang="ja" href={PUBLIC_DOMAIN_WEB + "/ja" + "/destination/" + destination.slug} />
                <link rel="alternate" hrefLang="km" href={PUBLIC_DOMAIN_WEB + "/km" + "/destination/" + destination.slug} />
                <link rel="alternate" hrefLang="ko" href={PUBLIC_DOMAIN_WEB + "/ko" + "/destination/" + destination.slug} />
                <link rel="alternate" hrefLang="ru" href={PUBLIC_DOMAIN_WEB + "/ru" + "/destination/" + destination.slug} />
                <link rel="alternate" hrefLang="th" href={PUBLIC_DOMAIN_WEB + "/th" + "/destination/" + destination.slug} />
                <link rel="alternate" hrefLang="id" href={PUBLIC_DOMAIN_WEB + "/id" + "/destination/" + destination.slug} />
                <link rel="alternate" hrefLang="pt" href={PUBLIC_DOMAIN_WEB + "/pt" + "/destination/" + destination.slug} />
                <link rel="alternate" hrefLang="hi" href={PUBLIC_DOMAIN_WEB + "/hi" + "/destination/" + destination.slug} />
                <link rel="alternate" hrefLang="ur" href={PUBLIC_DOMAIN_WEB + "/ur" + "/destination/" + destination.slug} />
                <link rel="alternate" hrefLang="tr" href={PUBLIC_DOMAIN_WEB + "/tr" + "/destination/" + destination.slug} />
                <link rel="alternate" hrefLang="bn" href={PUBLIC_DOMAIN_WEB + "/bn" + "/destination/" + destination.slug} />
                <link rel="alternate" hrefLang="fa" href={PUBLIC_DOMAIN_WEB + "/fa" + "/destination/" + destination.slug} />
                <link rel="alternate" hrefLang="pl" href={PUBLIC_DOMAIN_WEB + "/pl" + "/destination/" + destination.slug} />
                <link rel="alternate" hrefLang="ms" href={PUBLIC_DOMAIN_WEB + "/ms" + "/destination/" + destination.slug} />
                <link rel="alternate" hrefLang="uk" href={PUBLIC_DOMAIN_WEB + "/uk" + "/destination/" + destination.slug} />
                <link rel="alternate" hrefLang="nl" href={PUBLIC_DOMAIN_WEB + "/nl" + "/destination/" + destination.slug} />
                <link rel="alternate" hrefLang="ro" href={PUBLIC_DOMAIN_WEB + "/ro" + "/destination/" + destination.slug} />
                <link rel="alternate" hrefLang="el" href={PUBLIC_DOMAIN_WEB + "/el" + "/destination/" + destination.slug} />
                <link rel="alternate" hrefLang="hu" href={PUBLIC_DOMAIN_WEB + "/hu" + "/destination/" + destination.slug} />
                <link rel="alternate" hrefLang="sv" href={PUBLIC_DOMAIN_WEB + "/sv" + "/destination/" + destination.slug} />
                <link rel="alternate" hrefLang="cs" href={PUBLIC_DOMAIN_WEB + "/cs" + "/destination/" + destination.slug} />
                <link rel="alternate" hrefLang="he" href={PUBLIC_DOMAIN_WEB + "/he" + "/destination/" + destination.slug} />
                <link rel="alternate" hrefLang="no" href={PUBLIC_DOMAIN_WEB + "/no" + "/destination/" + destination.slug} />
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
