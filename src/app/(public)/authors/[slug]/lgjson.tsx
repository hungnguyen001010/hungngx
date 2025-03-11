"use client";

import { MAP_WEB_DOMAIN, META_DATA, PUBLIC_DOMAIN_BASE, PUBLIC_DOMAIN_WEB } from "@/common/constant";
import LinkHref from "@/components/LinkHref";
import { IAuthor } from "@/models/author";
import { IPostDetail } from "@/models/post";
import { useAuth } from "@/providers/auth";
import { getS3URL } from "@/utils/url-utils";
import { useServerInsertedHTML } from "next/navigation";
import React from "react";

const LDJson = ({ author }: { author: IAuthor }) => {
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
            name: author?.meta?.title || author.displayName,
            description: author?.meta?.description || author.displayName,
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
                    name: author?.meta?.title,
                    "@id": getLink(MAP_WEB_DOMAIN.AUTHOR, author.userName, "_blank"),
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
                <link rel="canonical" href={getLink(MAP_WEB_DOMAIN.AUTHOR, author.userName, "_blank")} />
                <link rel="alternate" hrefLang="vi" href={PUBLIC_DOMAIN_WEB + "/authors/" + author.userName} />
                <link rel="alternate" hrefLang="en" href={PUBLIC_DOMAIN_WEB + "/en" + "/authors/" + author.userName} />
                <link rel="alternate" hrefLang="ar" href={PUBLIC_DOMAIN_WEB + "/ar" + "/authors/" + author.userName} />
                <link rel="alternate" hrefLang="de" href={PUBLIC_DOMAIN_WEB + "/de" + "/authors/" + author.userName} />
                <link rel="alternate" hrefLang="es" href={PUBLIC_DOMAIN_WEB + "/es" + "/authors/" + author.userName} />
                <link rel="alternate" hrefLang="fr" href={PUBLIC_DOMAIN_WEB + "/fr" + "/authors/" + author.userName} />
                <link rel="alternate" hrefLang="ja" href={PUBLIC_DOMAIN_WEB + "/ja" + "/authors/" + author.userName} />
                <link rel="alternate" hrefLang="km" href={PUBLIC_DOMAIN_WEB + "/km" + "/authors/" + author.userName} />
                <link rel="alternate" hrefLang="ko" href={PUBLIC_DOMAIN_WEB + "/ko" + "/authors/" + author.userName} />
                <link rel="alternate" hrefLang="ru" href={PUBLIC_DOMAIN_WEB + "/ru" + "/authors/" + author.userName} />
                <link rel="alternate" hrefLang="th" href={PUBLIC_DOMAIN_WEB + "/th" + "/authors/" + author.userName} />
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
