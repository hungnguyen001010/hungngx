import type { Metadata } from "next";
import { META_DATA } from "@/common/constant";
import { IMetaSEO } from "@/models/metaseo";
import { getS3URL } from "./url-utils";
import { headers } from "next/headers";
import { AlternateLinkDescriptor, Languages } from "next/dist/lib/metadata/types/alternative-urls-types";

export const getMetaSeo = (
    info?: {
        title?: string;
        description?: string;
        image?: string;
        keywords?: string;
        url?: string;
        type?: "website" | "article";
        languageUrls?: Languages<null | string | URL | AlternateLinkDescriptor[]>;
        other?: {
            [name: string]: string | number | Array<string | number>;
        };
    },
    meta?: IMetaSEO,
    props?: Partial<Metadata>,
): Metadata => {
    const title = meta?.title || info?.title || info?.description || meta?.description || META_DATA.title;
    const description = meta?.description || info?.description || title || META_DATA.description;
    const images = getS3URL(meta?.image || info?.image) || META_DATA.icon;
    const keywords = meta?.keywords || info?.keywords;

    return {
        title: title,
        description: description,
        icons: {
            icon: META_DATA?.icon,
        },
        keywords: keywords,
        alternates: info?.url
            ? {
                  canonical: info?.url,
                  languages: info?.languageUrls,
              }
            : null,
        openGraph: {
            title: title,
            description: description,
            images: images,
            type: info?.type || "website",
            siteName: META_DATA.siteName,
            url: info?.url,
        },
        other: info?.other,
        ...(props || {}),
    };
};
