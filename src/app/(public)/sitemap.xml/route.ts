import { PUBLIC_DOMAIN_WEB } from "@/common/constant";
import { getPostAll } from "@/modules/pages/get-post";
import { getTagAll } from "@/modules/tags/get-tag";
import { getDateTimeDay } from "@/utils/dayutils";
import { getLinkByLang } from "@/utils/url-utils";
import { getLang } from "@/utils/vlang";
import { NextResponse } from "next/server";

const startDate = new Date("2025-01-01"); // Ngày bắt đầu

export async function GET() {
    const vlang = getLang();
    const date = new Date(getDateTimeDay());
    const currentDate = new Date();

    const postTotals = await getPostAll(0, 10, date.getTime(), currentDate.getTime(), false);

    const sitemaps: { url: string; lastUpdate: Date }[] = [];
    const current = new Date(startDate);
    let lastUpdate = current;

    if (
        postTotals &&
        postTotals.listNewsPage &&
        postTotals.listNewsPage.length > 0
    ) {
        lastUpdate = new Date(postTotals.listNewsPage[0]?.tsUpdated);
    }

    const xsl = `<?xml version="1.0" encoding="UTF-8"?><?xml-stylesheet type="text/xsl" href="/sitemap/default-sitemap.xsl"?>
         <sitemapindex xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
            <sitemap>
                <loc>${getLinkByLang("/news-sitemap.xml", vlang)}</loc>
                <lastmod>${lastUpdate.toISOString()}</lastmod>
            </sitemap>
            <sitemap>
                <loc>${getLinkByLang("/sitemap/sitemap-author.xml", vlang)}</loc>
                <lastmod>${date.toISOString()}</lastmod>
            </sitemap>
            <sitemap>
                <loc>${getLinkByLang("/sitemap/sitemap-organization.xml", vlang)}</loc>
                <lastmod>${date.toISOString()}</lastmod>
            </sitemap>
            <sitemap>
                <loc>${getLinkByLang("/sitemap/sitemap-category.xml", vlang)}</loc>
                <lastmod>${date.toISOString()}</lastmod>
            </sitemap>
            <sitemap>
                <loc>${getLinkByLang("/sitemap/sitemap-tag.xml", vlang)}</loc>
                <lastmod>${date.toISOString()}</lastmod>
            </sitemap>
            <sitemap>
                <loc>${getLinkByLang("/sitemap/sitemap-page.xml", vlang)}</loc>
                <lastmod>${date.toISOString()}</lastmod>
            </sitemap>
            <sitemap>
                <loc>${getLinkByLang("/sitemap/sitemap-post.xml", vlang)}</loc>
                <lastmod>${lastUpdate.toISOString()}</lastmod>
            </sitemap>
    </sitemapindex>
  `;

    return new NextResponse(xsl, {
        headers: {
            "Content-Type": "application/xml",
        },
    });
}
