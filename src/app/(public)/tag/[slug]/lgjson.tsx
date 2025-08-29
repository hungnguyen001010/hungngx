"use client";

import { MAP_WEB_DOMAIN, PUBLIC_DOMAIN_WEB } from "@/common/constant";
import { ITag } from "@/models/tag";
import { useAuth } from "@/providers/auth";
import { useServerInsertedHTML } from "next/navigation";
import React from "react";

const LDJson = ({ tag }: { tag: ITag }) => {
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
            name: tag?.meta?.title || tag.label,
            description: tag?.meta?.description || tag.description,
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
                    name: tag.label,
                    "@id": getLink(MAP_WEB_DOMAIN.TAG, tag.slug, "_blank"),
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
                <link rel="canonical" href={getLink(MAP_WEB_DOMAIN.TAG, tag.slug, "_blank")} />
                <link rel="alternate" hrefLang="vi" href={PUBLIC_DOMAIN_WEB + "/tag/" + tag.slug} />
                <link rel="alternate" hrefLang="en" href={PUBLIC_DOMAIN_WEB + "/en" + "/tag/" + tag.slug} />
                <link rel="alternate" hrefLang="ar" href={PUBLIC_DOMAIN_WEB + "/ar" + "/tag/" + tag.slug} />
                <link rel="alternate" hrefLang="de" href={PUBLIC_DOMAIN_WEB + "/de" + "/tag/" + tag.slug} />
                <link rel="alternate" hrefLang="es" href={PUBLIC_DOMAIN_WEB + "/es" + "/tag/" + tag.slug} />
                <link rel="alternate" hrefLang="fr" href={PUBLIC_DOMAIN_WEB + "/fr" + "/tag/" + tag.slug} />
                <link rel="alternate" hrefLang="ja" href={PUBLIC_DOMAIN_WEB + "/ja" + "/tag/" + tag.slug} />
                <link rel="alternate" hrefLang="km" href={PUBLIC_DOMAIN_WEB + "/km" + "/tag/" + tag.slug} />
                <link rel="alternate" hrefLang="ko" href={PUBLIC_DOMAIN_WEB + "/ko" + "/tag/" + tag.slug} />
                <link rel="alternate" hrefLang="ru" href={PUBLIC_DOMAIN_WEB + "/ru" + "/tag/" + tag.slug} />
                <link rel="alternate" hrefLang="th" href={PUBLIC_DOMAIN_WEB + "/th" + "/tag/" + tag.slug} />
                <link rel="alternate" hrefLang="id" href={PUBLIC_DOMAIN_WEB + "/id/" + "/tag/" + tag.slug} />
                <link rel="alternate" hrefLang="pt" href={PUBLIC_DOMAIN_WEB + "/pt/" + "/tag/" + tag.slug} />
                <link rel="alternate" hrefLang="hi" href={PUBLIC_DOMAIN_WEB + "/hi/" + "/tag/" + tag.slug} />
                <link rel="alternate" hrefLang="ur" href={PUBLIC_DOMAIN_WEB + "/ur/" + "/tag/" + tag.slug} />
                {/* <link rel="alternate" hrefLang="tr" href={PUBLIC_DOMAIN_WEB + "/tr/" + "/tag/" + tag.slug} />
                <link rel="alternate" hrefLang="bn" href={PUBLIC_DOMAIN_WEB + "/bn/" + "/tag/" + tag.slug} />
                <link rel="alternate" hrefLang="fa" href={PUBLIC_DOMAIN_WEB + "/fa/" + "/tag/" + tag.slug} />
                <link rel="alternate" hrefLang="pl" href={PUBLIC_DOMAIN_WEB + "/pl/" + "/tag/" + tag.slug} />
                <link rel="alternate" hrefLang="ms" href={PUBLIC_DOMAIN_WEB + "/ms/" + "/tag/" + tag.slug} />
                <link rel="alternate" hrefLang="uk" href={PUBLIC_DOMAIN_WEB + "/uk/" + "/tag/" + tag.slug} />
                <link rel="alternate" hrefLang="nl" href={PUBLIC_DOMAIN_WEB + "/nl/" + "/tag/" + tag.slug} />
                <link rel="alternate" hrefLang="ro" href={PUBLIC_DOMAIN_WEB + "/ro/" + "/tag/" + tag.slug} />
                <link rel="alternate" hrefLang="el" href={PUBLIC_DOMAIN_WEB + "/el/" + "/tag/" + tag.slug} />
                <link rel="alternate" hrefLang="hu" href={PUBLIC_DOMAIN_WEB + "/hu/" + "/tag/" + tag.slug} />
                <link rel="alternate" hrefLang="sv" href={PUBLIC_DOMAIN_WEB + "/sv/" + "/tag/" + tag.slug} />
                <link rel="alternate" hrefLang="cs" href={PUBLIC_DOMAIN_WEB + "/cs/" + "/tag/" + tag.slug} />
                <link rel="alternate" hrefLang="he" href={PUBLIC_DOMAIN_WEB + "/he/" + "/tag/" + tag.slug} />
                <link rel="alternate" hrefLang="no" href={PUBLIC_DOMAIN_WEB + "/no/" + "/tag/" + tag.slug} /> */}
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
