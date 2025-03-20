import { MAP_WEB_DOMAIN, META_DATA, PUBLIC_DOMAIN_BASE, PUBLIC_DOMAIN_WEB } from "@/common/constant";
import { getCategoryAll } from "@/modules/categories/get-category";
import { getPostAll } from "@/modules/pages/get-post";
import { getLinkByLang } from "@/utils/url-utils";
import { getLang } from "@/utils/vlang";
import { NextApiRequest, NextApiResponse } from "next";
import { NextResponse } from "next/server";

export async function GET(req: Request) {
    const pages = await getPostAll(0, 1500, -1, -1, 60, "", "tsPublished");
    const vlang = getLang();

    const xsl = `<?xml version="1.0" encoding="UTF-8"?>
        <urlset
            xmlns="http://www.sitemaps.org/schemas/sitemap/0.9"
            xmlns:xsi="http://www.w3.org/2001/XMLSchema-instance"
            xmlns:news="http://www.google.com/schemas/sitemap-news/0.9"
            xsi:schemaLocation="http://www.sitemaps.org/schemas/sitemap/0.9 http://www.sitemaps.org/schemas/sitemap/0.9/sitemap.xsd"
        >${pages?.listNewsPage
            ?.map(
                page => `
            <url>
                <loc>${getLinkByLang(page.slug, vlang)}</loc>
                <news:news>
                    <news:publication>
                        <news:name>${META_DATA.siteName}</news:name>
                        <news:language>${vlang}</news:language>
                    </news:publication>
                    <news:publication_date>${new Date(page.tsPublished).toISOString()}</news:publication_date>
                    <news:title><![CDATA[ ${page.title} ]]></news:title>
                    <news:access>Subscription</news:access>
                </news:news>                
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
