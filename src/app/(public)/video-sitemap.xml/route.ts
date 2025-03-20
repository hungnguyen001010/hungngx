import { MAP_WEB_DOMAIN, PUBLIC_DOMAIN_BASE, PUBLIC_DOMAIN_WEB } from "@/common/constant";
import { getCategoryAll } from "@/modules/categories/get-category";
import { getPostAll } from "@/modules/pages/get-post";
import { decodeTitle, getLinkByLang, getS3URL, isLinkS3URL } from "@/utils/url-utils";
import { getLang } from "@/utils/vlang";
import { NextApiRequest, NextApiResponse } from "next";
import { NextResponse } from "next/server";

export async function GET(req: Request) {
    const pages = await getPostAll(0, 1500, -1, -1, 120, "VIDEO", "tsUpdated");
    const vlang = getLang();

    const xsl = `<?xml version="1.0" encoding="UTF-8"?>
        <urlset
            xmlns="http://www.sitemaps.org/schemas/sitemap/0.9"
            xmlns:xsi="http://www.w3.org/2001/XMLSchema-instance"
            xmlns:news="http://www.google.com/schemas/sitemap-news/0.9"
            xmlns:video="http://www.google.com/schemas/sitemap-video/1.1"
            xsi:schemaLocation="http://www.sitemaps.org/schemas/sitemap/0.9 http://www.sitemaps.org/schemas/sitemap/0.9/sitemap.xsd"
        >${pages?.listNewsPage
            ?.map(
                page => `
            <url>
                <loc>${getLinkByLang(page.slug, vlang)}</loc>
                <lastmod>${new Date(page.tsUpdated).toISOString()}</lastmod>
                ${
                    page.thumbType == "VIDEO" && isLinkS3URL(getS3URL(page.thumbVideo))
                        ? `<video:video>
                    ${isLinkS3URL(getS3URL(page.thumbUrl)) ? `<video:thumbnail_loc>${getS3URL(page.thumbUrl)}</video:thumbnail_loc>` : ``}
                    <video:title>![CDATA[ ${decodeTitle(page.title)} ]]</video:title>
                    <video:content_loc>${getS3URL(page.thumbVideo)}</video:content_loc>
                    <video:player_loc>${getS3URL(page.thumbVideo)}</video:player_loc>
                   ${page.author?.displayName ? `<video:uploader>${getS3URL(page.author?.displayName)}</video:uploader>` : ``}
                </video:video>`
                        : ``
                }               
            </url>`,
            )
            .join("")}
        </urlset>
  `;

    return new NextResponse(xsl, {
        headers: {
            "Content-Type": "application/xml",
        },
    });
}
