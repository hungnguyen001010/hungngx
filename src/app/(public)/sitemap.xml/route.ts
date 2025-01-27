import { PUBLIC_DOMAIN_WEB } from "@/common/constant";
import { getPostAll } from "@/modules/pages/get-post";
import { getTagAll } from "@/modules/tags/get-tag";
import { getDateTimeDay } from "@/utils/dayutils";
import { getLinkByLang } from "@/utils/url-utils";
import { getLang } from "@/utils/vlang";
import { NextResponse } from "next/server";

const startDate = new Date("2025-01-01"); // Ngày bắt đầu

export async function GET() {
    // <?xml version="1.0" encoding="UTF-8"?>
    // <?xml-stylesheet type="text/xsl" href="/sitemap/default-sitemap.xsl?sitemap=tag"?>
    const vlang = getLang();
    const date = new Date(getDateTimeDay());
    const currentDate = new Date();

    const postTotals = await getPostAll(0, 10, date.getTime(), currentDate.getTime(), true);

    const sitemaps: { url: string; lastUpdate: Date }[] = [];
    const current = new Date(startDate);
    let lastUpdate = current;

    while (current <= currentDate) {
        // Format ngày dạng yyyy-MM-dd
        const formattedDate = current.toISOString().split("T")[0];
        // Tạo lastUpdate là 23:59:59
        const lastUpdate = new Date(current);
        lastUpdate.setHours(23, 59, 59, 999);

        sitemaps.push({
            url: getLinkByLang(`/sitemap/sitemap-post/${formattedDate}.xml`, vlang),
            lastUpdate: lastUpdate,
        });

        // Tăng 1 ngày
        current.setDate(current.getDate() + 1);
    }

    if (sitemaps.length > 1) {
        sitemaps.pop();
    }

    if (
        postTotals &&
        postTotals.listNewsPage &&
        postTotals.listNewsPage.length > 0 &&
        postTotals.listNewsPage[0]?.tsPublished >= date.getTime() &&
        postTotals.listNewsPage[0]?.tsPublished <= currentDate.getTime()
    ) {
        sitemaps.push({
            url: getLinkByLang(`/sitemap/sitemap-post/${currentDate.toISOString().split("T")[0]}.xml`, vlang),
            lastUpdate: new Date(postTotals.listNewsPage[0]?.tsPublished),
        });
        lastUpdate = new Date(postTotals.listNewsPage[0]?.tsPublished);
    }

    sitemaps.sort((a: { url: string; lastUpdate: Date }, b: { url: string; lastUpdate: Date }) => b.lastUpdate.getTime() - a.lastUpdate.getTime());

    const xsl = `<?xml version="1.0" encoding="UTF-8"?><?xml-stylesheet type="text/xsl" href="/sitemap/default-sitemap.xsl"?>
         <sitemapindex xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
            <sitemap>
                <loc>${getLinkByLang("/news-sitemap.xml", vlang)}</loc>
                <lastmod>${currentDate.toISOString()}</lastmod>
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
           
            ${sitemaps
                .map((e, idx) => {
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
