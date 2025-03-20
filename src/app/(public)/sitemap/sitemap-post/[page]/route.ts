import { PUBLIC_DOMAIN_WEB } from "@/common/constant";
import { getCategoryAll } from "@/modules/categories/get-category";
import { getPostAll } from "@/modules/pages/get-post";
import { getLinkByLang, getS3URL, isLinkS3URL } from "@/utils/url-utils";
import { getLang } from "@/utils/vlang";
import { NextApiRequest, NextApiResponse } from "next";
import { NextResponse } from "next/server";

export async function GET(req: Request, { params }: { params: { page: string } }) {
    const reqDate = new Date(((params.page as string) || "")?.split(".xml")[0]); // Ngày bắt đầu

    const startDate = new Date(reqDate); // Ngày bắt đầu
    startDate.setHours(0, 0, 0, 0);

    const lastUpdate = new Date(reqDate);
    lastUpdate.setHours(23, 59, 59, 999);

    const currentDate = new Date();
    currentDate.setHours(0, 0, 0, 0);

    console.log(currentDate.getTime() == startDate.getTime(), currentDate.getTime(), startDate.getTime());
    const pages = await getPostAll(
        0,
        1500,
        startDate.getTime(),
        lastUpdate.getTime(),
        currentDate.getTime() == startDate.getTime() ? 120 : 3600,
        "",
        "tsUpdated",
    );
    const vlang = getLang();

    const xsl = `<?xml version="1.0" encoding="UTF-8"?><?xml-stylesheet type="text/xsl" href="/sitemap/default-sitemap.xsl"?>
        <urlset
            xmlns="http://www.sitemaps.org/schemas/sitemap/0.9"
       	    xmlns:xhtml="http://www.w3.org/1999/xhtml"
	        xmlns:image="http://www.google.com/schemas/sitemap-image/1.1"
            xmlns:video="http://www.google.com/schemas/sitemap-video/1.1"
        >
        ${pages?.listNewsPage
            ?.map(
                page => `
            <url>
                <loc>${getLinkByLang(page.slug, vlang)}</loc>
                <lastmod>${new Date(page.tsUpdated).toISOString()}</lastmod>
                <priority>1</priority>
                <changefreq>daily</changefreq>
                ${
                    isLinkS3URL(getS3URL(page.thumbUrl))
                        ? `<image:image>
                    <image:loc>${getS3URL(page.thumbUrl)}</image:loc>
                </image:image>`
                        : ``
                }
                ${
                    page.thumbType == "VIDEO" && isLinkS3URL(getS3URL(page.thumbVideo))
                        ? `<video:video>
                    ${isLinkS3URL(getS3URL(page.thumbUrl)) ? `<video:thumbnail_loc>${getS3URL(page.thumbUrl)}</video:thumbnail_loc>` : ``}
                    <video:title>![CDATA[ ${page.title} ]]</video:title>
                    <video:content_loc>${getS3URL(page.thumbVideo)}</video:content_loc>
                    <video:player_loc>${getS3URL(page.thumbVideo)}</video:player_loc>
                   ${page.author?.displayName ? `<video:uploader>![CDATA[ ${getS3URL(page.author?.displayName)} ]]</video:uploader>` : ``}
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
