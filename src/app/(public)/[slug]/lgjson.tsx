"use client";

import { MAP_WEB_DOMAIN, META_DATA, PUBLIC_DOMAIN_BASE, PUBLIC_DOMAIN_WEB } from "@/common/constant";
import LinkHref from "@/components/LinkHref";
import { IPostDetail } from "@/models/post";
import { useAuth } from "@/providers/auth";
import { getS3URL } from "@/utils/url-utils";
import { useServerInsertedHTML } from "next/navigation";
import React from "react";

const LDJson = ({ postDetail }: { postDetail: IPostDetail }) => {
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
            mainEntityOfPage: {
                "@context": "http://schema.org",
                "@type": "WebPage",
                "@id": getLink(MAP_WEB_DOMAIN.POST, postDetail.slug, "_blank"),
            },
            headline: postDetail.title,
            image: {
                url: getS3URL(postDetail.thumbUrl, "640x360"),
                "@context": "http://schema.org",
                "@type": "ImageObject",
            },
            datePublished: new Date(postDetail.tsPublished).toISOString(),
            dateModified: new Date(postDetail.tsUpdated).toISOString(),
            author: {
                name: postDetail?.author?.displayName,
                url: getS3URL(postDetail?.author?.avatar || postDetail?.author?.avatarUrl, "24x24"),
                "@context": "http://schema.org",
                "@type": "Organization",
            },
            publisher: {
                name: META_DATA.siteName,
                logo: {
                    url: META_DATA.icon,
                    "@context": "http://schema.org",
                    "@type": "ImageObject",
                },
                "@context": "http://schema.org",
                "@type": "Organization",
            },
            description:
                postDetail?.meta?.description ||
                postDetail.description ||
                postDetail.layout?.content?.slice(0, 200) ||
                postDetail?.meta?.title ||
                postDetail?.title,
            "@context": "http://schema.org",
            "@type": "NewsArticle",
        };

        const itemListElement = postDetail?.categories?.map((e, idx) => {
            return {
                position: idx + 1,
                item: {
                    name: e.label,
                    "@id": getLink(MAP_WEB_DOMAIN.CATEGORY, e.slug, "_blank"),
                },
                "@type": "ListItem",
            };
        });

        const BreadcrumbList = {
            "@context": "http://schema.org",
            "@type": "BreadcrumbList",
            itemListElement: itemListElement,
        };

        return (
            <React.Fragment>
                <link rel="canonical" href={getLink(MAP_WEB_DOMAIN.POST, postDetail.slug, "_blank")} />
                <link rel="alternate" hrefLang="vi" href={PUBLIC_DOMAIN_WEB + "/" + postDetail.slug} />
                <link rel="alternate" hrefLang="en" href={PUBLIC_DOMAIN_WEB + "/en/" + postDetail.slug} />
                <link rel="alternate" hrefLang="ar" href={PUBLIC_DOMAIN_WEB + "/ar/" + postDetail.slug} />
                <link rel="alternate" hrefLang="de" href={PUBLIC_DOMAIN_WEB + "/de/" + postDetail.slug} />
                <link rel="alternate" hrefLang="es" href={PUBLIC_DOMAIN_WEB + "/es/" + postDetail.slug} />
                <link rel="alternate" hrefLang="fr" href={PUBLIC_DOMAIN_WEB + "/fr/" + postDetail.slug} />
                <link rel="alternate" hrefLang="ja" href={PUBLIC_DOMAIN_WEB + "/ja/" + postDetail.slug} />
                <link rel="alternate" hrefLang="km" href={PUBLIC_DOMAIN_WEB + "/km/" + postDetail.slug} />
                <link rel="alternate" hrefLang="ko" href={PUBLIC_DOMAIN_WEB + "/ko/" + postDetail.slug} />
                <link rel="alternate" hrefLang="ru" href={PUBLIC_DOMAIN_WEB + "/ru/" + postDetail.slug} />
                <link rel="alternate" hrefLang="th" href={PUBLIC_DOMAIN_WEB + "/th/" + postDetail.slug} />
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
