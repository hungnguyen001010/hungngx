"use client";

import { MAP_WEB_DOMAIN, META_DATA, PUBLIC_DOMAIN_BASE, PUBLIC_DOMAIN_WEB } from "@/common/constant";
import LinkHref from "@/components/LinkHref";
import { IPostDetail } from "@/models/post";
import { useAuth } from "@/providers/auth";
import { getS3URL } from "@/utils/url-utils";
import { useServerInsertedHTML } from "next/navigation";
import React from "react";

const LDJson = () => {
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
            name: META_DATA.title,
            description: META_DATA.description,
        };

        return (
            <React.Fragment>
                <link rel="canonical" href={getLink(MAP_WEB_DOMAIN.VIETNAM, "", "_blank")} />
                <link rel="alternate" hrefLang="vi" href={PUBLIC_DOMAIN_WEB + "/"} />
                <link rel="alternate" hrefLang="en" href={PUBLIC_DOMAIN_WEB + "/en/"} />
                <link rel="alternate" hrefLang="ar" href={PUBLIC_DOMAIN_WEB + "/ar/"} />
                <link rel="alternate" hrefLang="de" href={PUBLIC_DOMAIN_WEB + "/de/"} />
                <link rel="alternate" hrefLang="es" href={PUBLIC_DOMAIN_WEB + "/es/"} />
                <link rel="alternate" hrefLang="fr" href={PUBLIC_DOMAIN_WEB + "/fr/"} />
                <link rel="alternate" hrefLang="ja" href={PUBLIC_DOMAIN_WEB + "/ja/"} />
                <link rel="alternate" hrefLang="km" href={PUBLIC_DOMAIN_WEB + "/km/"} />
                <link rel="alternate" hrefLang="ko" href={PUBLIC_DOMAIN_WEB + "/ko/"} />
                <link rel="alternate" hrefLang="ru" href={PUBLIC_DOMAIN_WEB + "/ru/"} />
                <link rel="alternate" hrefLang="th" href={PUBLIC_DOMAIN_WEB + "/th/"} />
                <link rel="alternate" hrefLang="id" href={PUBLIC_DOMAIN_WEB + "/id/"} />
                <link rel="alternate" hrefLang="pt" href={PUBLIC_DOMAIN_WEB + "/pt/"} />
                <link rel="alternate" hrefLang="hi" href={PUBLIC_DOMAIN_WEB + "/hi/"} />
                <link rel="alternate" hrefLang="ur" href={PUBLIC_DOMAIN_WEB + "/ur/"} />
                {/* <link rel="alternate" hrefLang="tr" href={PUBLIC_DOMAIN_WEB + "/tr/"} />
                <link rel="alternate" hrefLang="bn" href={PUBLIC_DOMAIN_WEB + "/bn/"} />
                <link rel="alternate" hrefLang="fa" href={PUBLIC_DOMAIN_WEB + "/fa/"} />
                <link rel="alternate" hrefLang="pl" href={PUBLIC_DOMAIN_WEB + "/pl/"} />
                <link rel="alternate" hrefLang="ms" href={PUBLIC_DOMAIN_WEB + "/ms/"} />
                <link rel="alternate" hrefLang="uk" href={PUBLIC_DOMAIN_WEB + "/uk/"} />
                <link rel="alternate" hrefLang="nl" href={PUBLIC_DOMAIN_WEB + "/nl/"} />
                <link rel="alternate" hrefLang="ro" href={PUBLIC_DOMAIN_WEB + "/ro/"} />
                <link rel="alternate" hrefLang="el" href={PUBLIC_DOMAIN_WEB + "/el/"} />
                <link rel="alternate" hrefLang="hu" href={PUBLIC_DOMAIN_WEB + "/hu/"} />
                <link rel="alternate" hrefLang="sv" href={PUBLIC_DOMAIN_WEB + "/sv/"} />
                <link rel="alternate" hrefLang="cs" href={PUBLIC_DOMAIN_WEB + "/cs/"} />
                <link rel="alternate" hrefLang="he" href={PUBLIC_DOMAIN_WEB + "/he/"} />
                <link rel="alternate" hrefLang="no" href={PUBLIC_DOMAIN_WEB + "/no/"} /> */}
                <script
                    type="application/ld+json"
                    dangerouslySetInnerHTML={{
                        __html: JSON.stringify(mainEntity),
                    }}
                />
            </React.Fragment>
        );
    });
    return <React.Fragment />;
};

export default LDJson;
