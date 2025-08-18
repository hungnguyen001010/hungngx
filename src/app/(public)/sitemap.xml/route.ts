import { PUBLIC_DOMAIN_WEB } from "@/common/constant";
import { getPostAll } from "@/modules/pages/get-post";
import { getTagAll } from "@/modules/tags/get-tag";
import { getDateTimeDay } from "@/utils/dayutils";
import { getLinkByLang } from "@/utils/url-utils";
import { getLang } from "@/utils/vlang";
import { NextResponse } from "next/server";
import moment from "moment";
import { getAllSeo } from "@/modules/seo/get-seo";
import { getListSiteMapCategory, getListSiteMapPost, getListSiteMapTag } from "@/utils/sitemap-utils";

const startDate = new Date("2023-01-01"); // Ngày bắt đầu

export async function GET() {
    // <?xml version="1.0" encoding="UTF-8"?>
    // <?xml-stylesheet type="text/xsl" href="/sitemap/default-sitemap.xsl?sitemap=tag"?>
    const vlang = getLang();
    const date = new Date(getDateTimeDay());
    const currentDate = new Date();
    const sitemapInfo = await getAllSeo();

    const sitemaps = getListSiteMapPost(startDate, currentDate, vlang);
    const lastUpdate = sitemaps.length > 0 ? sitemaps[0].lastUpdate : currentDate;

    const sitemapTags = getListSiteMapTag(sitemapInfo?.maxTagSeq, 10, 1000, currentDate, vlang);

    const xsl = `<?xml version="1.0" encoding="UTF-8"?><?xml-stylesheet type="text/xsl" href="/sitemap/default-sitemap.xsl"?>
         <sitemapindex xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
            <sitemap>
                <loc>${getLinkByLang("/news-sitemap.xml", vlang)}</loc>
                <lastmod>${lastUpdate.toISOString()}</lastmod>
            </sitemap>
            <sitemap>
                <loc>${getLinkByLang("/sitemap/sitemap-page.xml", vlang)}</loc>
                <lastmod>${currentDate.toISOString()}</lastmod>
            </sitemap>
            <sitemap>
                <loc>${getLinkByLang("/sitemap/sitemap-author.xml", vlang)}</loc>
                <lastmod>${currentDate.toISOString()}</lastmod>
            </sitemap>
            <sitemap>
                <loc>${getLinkByLang("/sitemap/sitemap-organization.xml", vlang)}</loc>
                <lastmod>${currentDate.toISOString()}</lastmod>
            </sitemap>
            <sitemap>
                <loc>${getLinkByLang("/sitemap/sitemap-category.xml", vlang)}</loc>
                <lastmod>${currentDate.toISOString()}</lastmod>
            </sitemap>
            <sitemap>
                <loc>${getLinkByLang("/sitemap/sitemap-tag.xml", vlang)}</loc>
                <lastmod>${currentDate.toISOString()}</lastmod>
            </sitemap>
            ${sitemaps
                .map((e, _) => {
                    return `
                        <sitemap>
                            <loc>${e.url}</loc>
                            <lastmod>${e.lastUpdate.toISOString()}</lastmod>
                        </sitemap>
                        `;
                })
                .join("")}
            ${sitemapTags
                .map((e, _) => {
                    return `
                        <sitemap>
                            <loc>${e.url}</loc>
                            <lastmod>${e.lastUpdate.toISOString()}</lastmod>
                        </sitemap>
                        `;
                })
                .join("")}
    </sitemapindex>
  `;

    return new NextResponse(xsl, {
        headers: {
            "Content-Type": "application/xml",
        },
    });
}
