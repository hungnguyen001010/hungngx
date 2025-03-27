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
